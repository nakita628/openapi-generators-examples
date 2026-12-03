import { Elysia, t } from 'elysia'
import { KeysModel } from './model'

export const keys = new Elysia()
  .get('/keys', ({ query }) => { throw new Error('Not implemented') }, {
    query: KeysModel.getKeysQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Key Management'],
      summary: 'Get keys',
      description: 'Get keys',
      operationId: 'getKeys',
    },
  })
  .post('/keys', ({ body }) => { throw new Error('Not implemented') }, {
    body: KeysModel.createAKeyBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Key Management'],
      summary: 'Create a key',
      description: 'Create a key',
      operationId: 'createAKey',
    },
  })
  .get('/keys/L8l05tFb188aab693735bbaf1f898b9902fb39f865160d39dddba2b47b940115a0430705', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['Key Management'],
      summary: 'Get one key',
      description: 'Get one key',
      operationId: 'getOneKey',
    },
  })
  .delete(
    '/keys/kN2aK9EO8a7b627e425717d9196c8081552ca004e513545ed178f8a56981dbd3080d4a5b',
    () => { throw new Error('Not implemented') },
    {
      response: { 200: t.Void() },
      detail: {
        tags: ['Key Management'],
        summary: 'Delete a key',
        description: 'Delete a key',
        operationId: 'deleteAKey',
      },
    },
  )
  .patch(
    '/keys/wYZjGJyBcdb0621b97999c233246a8ec0a35d0fcd9a6417ef8ccee0c8978b64b123af2dd',
    ({ body }) => { throw new Error('Not implemented') },
    {
      body: KeysModel.updateAKeyBody,
      response: { 200: t.Void() },
      detail: {
        tags: ['Key Management'],
        summary: 'Update a key',
        description: 'Update a key',
        operationId: 'updateAKey',
      },
    },
  )
