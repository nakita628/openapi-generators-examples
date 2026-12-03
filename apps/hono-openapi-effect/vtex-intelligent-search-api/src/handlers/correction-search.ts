import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CorrectionSchema } from '../components'

export const correctionSearchHandler = new Hono().get(
  '/correction_search',
  describeRoute({
    description: 'Tries to correct a misspelled term from the search.',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CorrectionSchema)) },
        },
        description: 'OK',
      },
    },
    summary: 'Get attempt of correction of a misspelled term',
    tags: ['Product List Page'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.optionalKey(Schema.String),
        locale: Schema.optionalKey(Schema.NullOr(Schema.String)),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
