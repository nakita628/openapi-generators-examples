import { Elysia, t } from 'elysia'
import { ActionDeletekeypairModel } from './model'

export const actionDeletekeypair = new Elysia()
  .get('/#Action=DeleteKeyPair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletekeypairModel.GET_DeleteKeyPairQuery,
    headers: ActionDeletekeypairModel.GET_DeleteKeyPairHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
      operationId: 'GET_DeleteKeyPair',
    },
  })
  .post('/#Action=DeleteKeyPair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletekeypairModel.POST_DeleteKeyPairQuery,
    headers: ActionDeletekeypairModel.POST_DeleteKeyPairHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified key pair, by removing the public key from Amazon EC2.',
      operationId: 'POST_DeleteKeyPair',
    },
  })
