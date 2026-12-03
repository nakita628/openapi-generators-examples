import { Elysia, t } from 'elysia'
import { PushRevocationModel } from './model'

export const pushRevocation = new Elysia().post('/:realm/push-revocation', ({ params }) => { throw new Error('Not implemented') }, {
  params: PushRevocationModel.postByRealmPushRevocationParams,
  response: { '2XX': t.Void() },
  detail: {
    tags: ['Realms Admin'],
    summary:
      'Push the realm’s revocation policy to any client that has an admin url associated with it.',
    operationId: 'postByRealmPushRevocation',
  },
})
