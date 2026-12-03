import { Elysia, t } from 'elysia'
import { ResellerModel } from './model'

export const reseller = new Elysia()
  .get('/reseller', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller'],
      summary: 'Get Reseller Setting',
      description: 'Get reseller setting.',
      operationId: 'Get Reseller Setting',
    },
  })
  .put('/reseller', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResellerModel.UpdateResellerSettingBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller'],
      summary: 'Update Reseller Setting',
      description: 'Update a specific reseller setting.',
      operationId: 'Update Reseller Setting',
    },
  })
  .get('/reseller/accounts', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller Accounts'],
      summary: 'List of Reseller Accounts',
      description: 'Get list of Reseller Accounts',
      operationId: 'List of Reseller Accounts',
    },
  })
  .post('/reseller/accounts', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResellerModel.CreateResellerAccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller Accounts'],
      summary: 'Create Reseller Account',
      operationId: 'Create Reseller Account',
    },
  })
  .post('/reseller/accounts-public', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResellerModel.CreateResellerAccountPublicBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller Accounts'],
      summary: 'Create Reseller Account - Public',
      operationId: 'Create Reseller Account - Public',
    },
  })
  .get('/reseller/accounts/:client_user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResellerModel.GetResellerAccountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller Accounts'],
      summary: 'Get Reseller Account',
      description: 'Get a specific reseller account.',
      operationId: 'Get Reseller Account',
    },
  })
  .put('/reseller/accounts/:client_user_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ResellerModel.UpdateResellerAccountParams,
    body: ResellerModel.UpdateResellerAccountBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller Accounts'],
      summary: 'Update Reseller Account',
      operationId: 'Update Reseller Account',
    },
  })
  .put('/reseller/transfer-credit', ({ body }) => { throw new Error('Not implemented') }, {
    body: ResellerModel.TransferCreditBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller Accounts'],
      summary: 'Transfer Credit',
      operationId: 'Transfer Credit',
      security: [{ basic: [] }],
    },
  })
  .get('/reseller/:subdomain', ({ params }) => { throw new Error('Not implemented') }, {
    params: ResellerModel.ResellerBySubdomainParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Reseller'],
      summary: 'Reseller By Subdomain',
      description: 'Get reseller setting by subdomin.',
      operationId: 'Reseller By Subdomain',
    },
  })
