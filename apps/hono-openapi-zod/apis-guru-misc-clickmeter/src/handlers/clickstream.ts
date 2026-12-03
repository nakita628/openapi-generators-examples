import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

export const clickstreamHandler = new Hono().get(
  '/clickstream',
  describeRoute({
    deprecated: false,
    operationId: 'ClickStream_Get',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
          },
          'text/json': {
            schema: resolver(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema),
          },
        },
        description: '',
      },
      '401': { description: 'Unauthorized' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
    tags: ['ClickStream'],
  }),
  validator(
    'query',
    z.object({
      group: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      datapoint: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      conversion: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(50)
        .exactOptional(),
      filter: z.enum(['', 'spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
