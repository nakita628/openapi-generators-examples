import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErreurSchema, LISTENOIREReponseSchema } from '../components'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  describeRoute({
    description:
      "Ajoute un numero en liste noire. Une fois ajouté, les requêtes d'envoi de SMS marketing vers ce numéro seront refusées.",
    operationId: 'setListeNoire',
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
    tags: ['setListeNoire'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keyid: Schema.String,
        setlisteNoire: Schema.Literal('1'),
        num: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
