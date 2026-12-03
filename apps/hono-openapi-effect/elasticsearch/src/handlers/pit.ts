import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TypesIdSchema } from '../components'

export const pitHandler = new Hono().delete(
  '/_pit',
  describeRoute({
    tags: ['search'],
    summary: 'Close a point in time',
    description:
      'A point in time must be opened explicitly before being used in search requests.\nThe `keep_alive` parameter tells Elasticsearch how long it should persist.\nA point in time is automatically closed when the `keep_alive` period has elapsed.\nHowever, keeping points in time has a cost; close them as soon as they are no longer required for search requests.',
    operationId: 'close-point-in-time',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  succeeded: Schema.Boolean.annotate({
                    description:
                      'If `true`, all search contexts associated with the point-in-time ID were successfully closed.',
                  }),
                  num_freed: Schema.Number.annotate({
                    description: 'The number of search contexts that were successfully closed.',
                  }),
                }),
              ),
            ),
            examples: {
              ClosePointInTimeResponseExample1: {
                description: 'A successful response from `DELETE /_pit`.',
                value: '{\n  "succeeded": true, \n  "num_freed": 3     \n}',
              },
            },
          },
        },
      },
      '404': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ succeeded: Schema.Boolean, num_freed: Schema.Number }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: TypesIdSchema.annotate({
          description:
            'The ID of the point-in-time.\n\nIMPORTANT: Each search request against a PIT returns in its response a `pit_id` field which may be different from the identifier you originally supplied.\nAlways use the most recently-received PIT identifier for the next request.\nIf you make concurrent search requests against the same PIT, Elasticsearch can return several different `pit_id` values in its responses.\nIn that case, use any of these values for later requests, preferring more recently-received values whenever possible.',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
