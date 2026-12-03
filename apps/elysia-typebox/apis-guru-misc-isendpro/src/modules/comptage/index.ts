import { Elysia } from 'elysia'
import {
  ComptageReponseSchema,
  ComptageReponseEtatSchema,
  ComptageReponseEtatEtatSchema,
  ComptageRequestSchema,
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
} from '../../components/schemas'
import { ComptageModel } from './model'

export const comptage = new Elysia()
  .model({
    ComptageReponse: ComptageReponseSchema,
    ComptageReponseEtat: ComptageReponseEtatSchema,
    ComptageReponseEtatEtat: ComptageReponseEtatEtatSchema,
    ComptageRequest: ComptageRequestSchema,
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
  })
  .post('/comptage', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ComptageRequest',
    response: { 200: 'ComptageReponse', 400: 'Erreur' },
    detail: {
      tags: ['comptage'],
      summary: 'Compter le nombre de caractère ',
      description: 'Compte le nombre de SMS necessaire à un envoi',
      operationId: 'comptage',
    },
  })
