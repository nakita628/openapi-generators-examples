import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreditResponseSchema, ErreurSchema } from '../components'

export const creditHandler = new Hono().get(
  '/credit',
  describeRoute({
    description: 'Retourne le credit existant associe au compte.\n',
    operationId: 'getCredit',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { etat: { credit: '10.0' } } } },
            schema: resolver(Schema.toStandardSchemaV1(CreditResponseSchema)),
          },
        },
        description: 'Successful response',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErreurSchema)) },
        },
        description: 'Erreur',
      },
    },
    summary: 'Interrogation credit',
    tags: ['credit'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ keyid: Schema.String, credit: Schema.Literals(['1', '2']) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
