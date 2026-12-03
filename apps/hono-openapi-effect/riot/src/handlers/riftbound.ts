import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { RiftboundContentV1RiftboundContentDTOSchema } from '../components'

export const riftboundHandler = new Hono().get(
  '/riftbound/content/v1/contents',
  describeRoute({
    tags: ['riftbound-content-v1'],
    summary: 'Get riftbound content',
    externalDocs: {
      description: 'Official API Reference',
      url: 'https://developer.riotgames.com/api-methods/#riftbound-content-v1/GET_getContent',
    },
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(RiftboundContentV1RiftboundContentDTOSchema),
            ),
          },
        },
      },
      '400': { description: 'Bad request' },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '404': { description: 'Data not found' },
      '405': { description: 'Method not allowed' },
      '415': { description: 'Unsupported media type' },
      '429': { description: 'Rate limit exceeded' },
      '500': { description: 'Internal server error' },
      '502': { description: 'Bad gateway' },
      '503': { description: 'Service unavailable' },
      '504': { description: 'Gateway timeout' },
    },
    operationId: 'riftbound-content-v1.getContent',
    description: 'Get riftbound content',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ locale: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
