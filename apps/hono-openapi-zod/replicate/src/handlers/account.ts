import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                avatar_url: z
                  .url()
                  .meta({ description: 'The avatar URL for the account.' })
                  .exactOptional(),
                github_url: z
                  .url()
                  .meta({ description: 'The GitHub URL of the account.' })
                  .exactOptional(),
                name: z.string().meta({ description: 'The name of the account.' }).exactOptional(),
                type: z
                  .enum(['organization', 'user'])
                  .meta({ description: 'The account type. Can be a user or an organization.' }),
                username: z.string().meta({ description: 'The username of the account.' }),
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
