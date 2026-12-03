import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErreurSchema } from '../components'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  describeRoute({
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    operationId: 'getListeNoire',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('File')) } },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErreurSchema) } },
        description: 'Erreur',
      },
    },
    summary: 'Retourne le liste noire',
    tags: ['getListeNoire'],
  }),
  validator('query', type({ keyid: 'string', getListeNoire: "'1'" })),
  (c) => { throw new Error('Not implemented') },
)
