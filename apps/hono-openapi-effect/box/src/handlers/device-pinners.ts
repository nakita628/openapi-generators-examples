import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, DevicePinnerSchema } from '../components'

export const devicePinnersHandler = new Hono()
  .get(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      operationId: 'get_device_pinners_id',
      summary: 'Get device pin',
      description: 'Retrieves information about an individual device pin.',
      responses: {
        '200': {
          description: 'Returns information about a single device pin.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DevicePinnerSchema)) },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Device pinners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ device_pinner_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/device_pinners/:device_pinner_id',
    describeRoute({
      operationId: 'delete_device_pinners_id',
      summary: 'Remove device pin',
      description: 'Deletes an individual device pin.',
      responses: {
        '204': { description: 'Returns an empty response when the pin has been deleted.' },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['Device pinners'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ device_pinner_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
