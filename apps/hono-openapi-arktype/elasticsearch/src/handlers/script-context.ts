import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { GlobalGetScriptContextContextSchema } from '../components'

export const scriptContextHandler = new Hono().get(
  '/_script_context',
  describeRoute({
    tags: ['script'],
    summary: 'Get script contexts',
    description:
      'Get a list of supported script contexts and their methods.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
    operationId: 'get-script-context',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(type({ contexts: type(GlobalGetScriptContextContextSchema).array() })),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
