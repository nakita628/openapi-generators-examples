import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const healthHandler = new Hono().get(
  '/health/check',
  describeRoute({
    description:
      'Health check\nUse this service to determine whether the Viator API is presently online and that your API key is valid. You should receive a response identical to the example shown. If you have not yet received an API key, please request one from your business development partner. If you have not yet signed up as a Viator merchant partner and would like to, please visit our [distribution partner website](https://www.viator.com/distribution-partners?mcid=58463#api-solutions)."\n',
    operationId: 'healthCheck',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { '1': { $ref: '#/components/examples/health-check-example' } },
            schema: resolver(
              z.object({
                allGood: z
                  .boolean()
                  .nullable()
                  .meta({ description: '**indicator**: `true` signifies health' })
                  .exactOptional(),
                capiOk: z
                  .boolean()
                  .nullable()
                  .meta({ description: '**indicator**: `true` signifies health' })
                  .exactOptional(),
                dbOk: z
                  .boolean()
                  .nullable()
                  .meta({ description: '**indicator**: `true` signifies health' })
                  .exactOptional(),
                memcachedOk: z
                  .boolean()
                  .nullable()
                  .meta({ description: '**indicator**: `true` signifies health' })
                  .exactOptional(),
                message: z
                  .string()
                  .nullable()
                  .meta({
                    description:
                      '**natural-language description** of any issues regarding the health of the API',
                  })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Success',
      },
    },
    summary: '/health/check',
    tags: ['General services'],
  }),
  validator('header', z.object({ 'accept-language': z.string().meta({ examples: ['en-US'] }) })),
  (c) => { throw new Error('Not implemented') },
)
