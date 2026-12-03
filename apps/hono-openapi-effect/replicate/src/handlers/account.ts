import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  avatar_url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      { description: 'The avatar URL for the account.' },
                    ),
                  ),
                  github_url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      { description: 'The GitHub URL of the account.' },
                    ),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the account.' }),
                  ),
                  type: Schema.Literals(['organization', 'user']).annotate({
                    description: 'The account type. Can be a user or an organization.',
                  }),
                  username: Schema.String.annotate({ description: 'The username of the account.' }),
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
