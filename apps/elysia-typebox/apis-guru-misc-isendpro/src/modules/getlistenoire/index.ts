import { Elysia } from 'elysia'
import { ErreurSchema, ErreurEtatSchema, ErreurEtatEtatSchema } from '../../components/schemas'
import { GetlistenoireModel } from './model'

export const getlistenoire = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
  })
  .post('/getlistenoire', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetlistenoireModel.getListeNoireQuery,
    response: { 200: GetlistenoireModel.getListeNoireResponse200, 400: 'Erreur' },
    detail: {
      tags: ['getListeNoire'],
      summary: 'Retourne le liste noire',
      description: 'Retourne un fichier csv zippé contenant la liste noire',
      operationId: 'getListeNoire',
    },
  })
