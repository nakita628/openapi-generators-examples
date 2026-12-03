import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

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
              type({
                'avatar_url?': type('string.url').describe('The avatar URL for the account.'),
                'github_url?': type('string.url').describe('The GitHub URL of the account.'),
                'name?': type('string').describe('The name of the account.'),
                type: type("'organization' | 'user'").describe(
                  'The account type. Can be a user or an organization.',
                ),
                username: type('string').describe('The username of the account.'),
              }),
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
