import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthSchema, LegacyErrorSchema } from '../components'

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

export const tokensHandler = new Hono().delete(
  '/tokens',
  describeRoute({
    summary: 'Revoke the current access token',
    description:
      'This method enables an app to notify the API that it is done with a token and that the token can be discarded.',
    operationId: 'delete_token',
    tags: ['Authentication Extras\\Essentials'],
    responses: {
      '204': {
        description: 'The token was revoked.',
        content: {
          'application/vnd.vimeo.auth+json': { schema: resolver(toStandardSchemaV1(AuthSchema)) },
        },
      },
      '400': {
        description: "You can't revoke access for an OAuth 1 token.",
        content: {
          'application/vnd.vimeo.auth+json': {
            schema: resolver(toStandardSchemaV1(LegacyErrorSchema)),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
