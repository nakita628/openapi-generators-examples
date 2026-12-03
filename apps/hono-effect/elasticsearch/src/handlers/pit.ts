import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TypesIdSchema } from '../components'

export const pitHandler = new Hono().delete(
  '/_pit',
  sValidator(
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
