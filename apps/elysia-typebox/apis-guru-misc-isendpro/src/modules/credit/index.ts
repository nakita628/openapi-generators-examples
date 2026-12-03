import { Elysia } from 'elysia'
import {
  CreditResponseSchema,
  CreditResponseEtatSchema,
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
} from '../../components/schemas'
import { CreditModel } from './model'

export const credit = new Elysia()
  .model({
    CreditResponse: CreditResponseSchema,
    CreditResponseEtat: CreditResponseEtatSchema,
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
  })
  .get('/credit', ({ query }) => { throw new Error('Not implemented') }, {
    query: CreditModel.getCreditQuery,
    response: { 200: 'CreditResponse', 400: 'Erreur' },
    detail: {
      tags: ['credit'],
      summary: 'Interrogation credit',
      description: 'Retourne le credit existant associe au compte.\n',
      operationId: 'getCredit',
    },
  })
