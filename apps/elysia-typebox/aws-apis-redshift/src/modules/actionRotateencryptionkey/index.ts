import { Elysia, t } from 'elysia'
import { ActionRotateencryptionkeyModel } from './model'

export const actionRotateencryptionkey = new Elysia()
  .get('/#Action=RotateEncryptionKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRotateencryptionkeyModel.GET_RotateEncryptionKeyQuery,
    headers: ActionRotateencryptionkeyModel.GET_RotateEncryptionKeyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Rotates the encryption keys for a cluster.',
      operationId: 'GET_RotateEncryptionKey',
    },
  })
  .post('/#Action=RotateEncryptionKey', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRotateencryptionkeyModel.POST_RotateEncryptionKeyQuery,
    headers: ActionRotateencryptionkeyModel.POST_RotateEncryptionKeyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Rotates the encryption keys for a cluster.',
      operationId: 'POST_RotateEncryptionKey',
    },
  })
