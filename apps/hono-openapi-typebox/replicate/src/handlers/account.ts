import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    description:
      'Returns information about the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/account\n```\n\nThe response will be a JSON object describing the account:\n\n```json\n{\n  "type": "organization",\n  "username": "acme",\n  "name": "Acme Corp, Inc.",\n  "github_url": "https://github.com/acme",\n}\n```\n',
    operationId: 'account.get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  avatar_url: Type.Optional(
                    Type.String({ format: 'uri', description: 'The avatar URL for the account.' }),
                  ),
                  github_url: Type.Optional(
                    Type.String({ format: 'uri', description: 'The GitHub URL of the account.' }),
                  ),
                  name: Type.Optional(Type.String({ description: 'The name of the account.' })),
                  type: Type.Union([Type.Literal('organization'), Type.Literal('user')], {
                    description: 'The account type. Can be a user or an organization.',
                  }),
                  username: Type.String({ description: 'The username of the account.' }),
                }),
              ),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Get the authenticated account',
  }),
  (c) => { throw new Error('Not implemented') },
)
