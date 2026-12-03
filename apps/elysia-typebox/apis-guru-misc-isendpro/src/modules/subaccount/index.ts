import { Elysia } from 'elysia'
import {
  ErreurSchema,
  ErreurEtatSchema,
  ErreurEtatEtatSchema,
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../../components/schemas'
import { SubaccountModel } from './model'

export const subaccount = new Elysia()
  .model({
    Erreur: ErreurSchema,
    ErreurEtat: ErreurEtatSchema,
    ErreurEtatEtat: ErreurEtatEtatSchema,
    SubaccountAddRequest: SubaccountAddRequestSchema,
    SubaccountAddResponse: SubaccountAddResponseSchema,
    SubaccountRequest: SubaccountRequestSchema,
    SubaccountResponse: SubaccountResponseSchema,
  })
  .put('/subaccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountRequest',
    response: { 200: 'SubaccountResponse', 400: 'Erreur' },
    detail: {
      tags: ['edit subaccount'],
      summary: 'Edit a subaccount',
      description: 'Edit a subaccount',
      operationId: 'subaccountEdit',
    },
  })
  .post('/subaccount', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountAddRequest',
    response: { 200: 'SubaccountAddResponse', 400: 'Erreur' },
    detail: {
      tags: ['add subaccount'],
      summary: 'Ajoute un sous compte',
      description: 'Ajoute un sous compte',
      operationId: 'subaccountAdd',
    },
  })
