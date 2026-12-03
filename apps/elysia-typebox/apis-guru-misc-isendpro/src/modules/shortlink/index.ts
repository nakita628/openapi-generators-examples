import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  ShortlinkRequestSchema,
  ShortlinkResponseSchema,
} from '../../components/schemas'
import { ShortlinkModel } from './model'

export const shortlink = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    ShortlinkRequest: ShortlinkRequestSchema,
    ShortlinkResponse: ShortlinkResponseSchema,
  })
  .post('/shortlink', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ShortlinkRequest',
    response: { 200: 'ShortlinkResponse', 400: 'Erreur' },
    detail: {
      tags: ['add shortlink'],
      summary: 'add a shortlink',
      description: 'add a shortlink',
      operationId: 'addShortlink',
    },
  })
