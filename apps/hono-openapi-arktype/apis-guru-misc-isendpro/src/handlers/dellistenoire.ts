import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('query', type({ keyid: 'string', delListeNoire: "'1'", num: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
