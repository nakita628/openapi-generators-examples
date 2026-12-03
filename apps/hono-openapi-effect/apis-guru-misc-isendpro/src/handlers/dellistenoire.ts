import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErreurSchema, LISTENOIREReponseSchema } from '../components'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  describeRoute({
    description: 'Supprime un numero en liste noire',
    operationId: 'delListeNoire',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(LISTENOIREReponseSchema)),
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
    summary: 'Ajoute un numero en liste noire',
    tags: ['delListeNoire'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keyid: Schema.String,
        delListeNoire: Schema.Literal('1'),
        num: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
