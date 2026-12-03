import { Elysia, t } from 'elysia'
import { SubaccountsModel } from './model'

export const subaccounts = new Elysia()
  .get('/subaccounts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Get all Subaccounts',
      operationId: 'Get all Subaccounts',
    },
  })
  .post('/subaccounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: SubaccountsModel.CreateANewSubaccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Create a new subaccount',
      operationId: 'Create a new subaccount',
      security: [{ basic: [] }],
    },
  })
  .get('/subaccounts/:subaccount_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.GetASpecificSubaccountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Get a specific subaccount',
      operationId: 'Get a specific subaccount',
    },
  })
  .put('/subaccounts/:subaccount_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.UpdateASpecificSubaccountParams,
    body: SubaccountsModel.UpdateASpecificSubaccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Update a specific subaccount',
      operationId: 'Update a specific subaccount',
      security: [{ basic: [] }],
    },
  })
  .delete('/subaccounts/:subaccount_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.DeleteASpecificSubaccountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Delete a specific subaccount',
      operationId: 'Delete a specific subaccount',
    },
  })
  .put('/subaccounts/:subaccount_id/regen-api-key', ({ params }) => { throw new Error('Not implemented') }, {
    params: SubaccountsModel.RegenerateAPIKeyParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Regenerate API Key',
      operationId: 'Regenerate API Key',
    },
  })
