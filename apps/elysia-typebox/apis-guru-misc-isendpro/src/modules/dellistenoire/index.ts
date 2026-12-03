import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  LISTENOIREReponseSchema,
  LISTENOIREReponseEtatSchema,
  LISTENOIREReponseEtatEtatSchema,
} from '../../components/schemas'
import { DellistenoireModel } from './model'

export const dellistenoire = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    LISTENOIREReponse: LISTENOIREReponseSchema,
    LISTENOIREReponseEtat: LISTENOIREReponseEtatSchema,
    LISTENOIREReponseEtatEtat: LISTENOIREReponseEtatEtatSchema,
  })
  .post('/dellistenoire', ({ query }) => { throw new Error('Not implemented') }, {
    query: DellistenoireModel.delListeNoireQuery,
    response: { 200: 'LISTENOIREReponse', 400: 'Erreur' },
    detail: {
      tags: ['delListeNoire'],
      summary: 'Ajoute un numero en liste noire',
      description: 'Supprime un numero en liste noire',
      operationId: 'delListeNoire',
    },
  })
