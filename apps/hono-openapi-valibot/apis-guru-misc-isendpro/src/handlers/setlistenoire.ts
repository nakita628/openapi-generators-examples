import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErreurSchema, LISTENOIREReponseSchema } from '../components'

export const setlistenoireHandler = new Hono().post(
  '/setlistenoire',
  describeRoute({
    description:
      "Ajoute un numero en liste noire. Une fois ajouté, les requêtes d'envoi de SMS marketing vers ce numéro seront refusées.",
    operationId: 'setListeNoire',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(LISTENOIREReponseSchema) } },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErreurSchema) } },
        description: 'Erreur',
      },
    },
    summary: 'Ajoute un numero en liste noire',
    tags: ['setListeNoire'],
  }),
  validator(
    'query',
    v.object({ keyid: v.string(), setlisteNoire: v.literal('1'), num: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
