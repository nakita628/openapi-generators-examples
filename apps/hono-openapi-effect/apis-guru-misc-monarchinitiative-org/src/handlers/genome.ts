import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SequenceFeatureSchema } from '../components'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  describeRoute({
    operationId: 'get_features_within_resource',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SequenceFeatureSchema))),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Returns list of matches',
    tags: ['genome/features'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        build: Schema.String,
        reference: Schema.String,
        begin: Schema.String,
        end: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
