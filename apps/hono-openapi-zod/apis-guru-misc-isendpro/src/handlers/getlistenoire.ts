import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErreurSchema } from '../components'

export const getlistenoireHandler = new Hono().post(
  '/getlistenoire',
  describeRoute({
    description: 'Retourne un fichier csv zippé contenant la liste noire',
    operationId: 'getListeNoire',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.file()) } },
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
  validator('query', z.object({ keyid: z.string(), getListeNoire: z.literal('1') })),
  (c) => { throw new Error('Not implemented') },
)
