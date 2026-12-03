import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { StoredValueRequestSchema, StoredValueResponseSchema } from '../components'

export const storedvalueHandler = new Hono().post(
  '/storedvalue',
  describeRoute({
    description:
      'It conveys Information related to the Stored Value transaction to process.\nContent of the Stored Value Request message.',
    summary: 'StoredValue Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(StoredValueResponseSchema) } },
        description:
          'It conveys Information related to the Stored Value transaction processed by the POI System.\nContent of the Stored Value Response message.',
      },
    },
  }),
  validator('json', StoredValueRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
