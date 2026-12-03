import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  LISTENOIREReponseSchema,
  LISTENOIREReponseEtatSchema,
  LISTENOIREReponseEtatEtatSchema,
} from '../../components/schemas'
import { SetlistenoireModel } from './model'

export const setlistenoire = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    LISTENOIREReponse: LISTENOIREReponseSchema,
    LISTENOIREReponseEtat: LISTENOIREReponseEtatSchema,
    LISTENOIREReponseEtatEtat: LISTENOIREReponseEtatEtatSchema,
  })
  .post('/setlistenoire', ({ query }) => { throw new Error('Not implemented') }, {
    query: SetlistenoireModel.setListeNoireQuery,
    response: { 200: 'LISTENOIREReponse', 400: 'Erreur' },
    detail: {
      tags: ['setListeNoire'],
      summary: 'Ajoute un numero en liste noire',
      description:
        "Ajoute un numero en liste noire. Une fois ajouté, les requêtes d'envoi de SMS marketing vers ce numéro seront refusées.",
      operationId: 'setListeNoire',
    },
  })
