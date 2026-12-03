import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErreurSchema, LISTENOIREReponseSchema } from '../components'

export const dellistenoireHandler = new Hono().post(
  '/dellistenoire',
  describeRoute({
    description: 'Supprime un numero en liste noire',
    operationId: 'delListeNoire',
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
    tags: ['delListeNoire'],
  }),
  validator(
    'query',
    v.object({ keyid: v.string(), delListeNoire: v.literal('1'), num: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
