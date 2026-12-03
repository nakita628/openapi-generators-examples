import { Elysia } from 'elysia'
import { InlineResponse201Schema, InlineResponse202Schema } from '../../components/schemas'
import { AppkeyModel } from './model'

export const appkey = new Elysia()
  .model({ InlineResponse201: InlineResponse201Schema, InlineResponse202: InlineResponse202Schema })
  .put('/appkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppkeyModel.appkey_putQuery,
    response: { 202: 'InlineResponse202' },
    detail: {
      tags: ['authentication'],
      summary: 'Deactivate app key',
      description: 'Pass your app key to deactivate the key',
      operationId: 'appkey_put',
      security: [{ app_key: [] }],
    },
  })
  .post('/appkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppkeyModel.appkey_postQuery,
    response: { 201: 'InlineResponse201' },
    detail: {
      tags: ['authentication'],
      summary: 'Request app key',
      description: 'Request a new app key by passing username and password for app account',
      operationId: 'appkey_post',
    },
  })
  .patch('/appkey', ({ query }) => { throw new Error('Not implemented') }, {
    query: AppkeyModel.appkey_patchQuery,
    response: { 202: 'InlineResponse202' },
    detail: {
      tags: ['authentication'],
      summary: 'Compromise app key',
      description:
        'Pass an app key to mark it as compromised. This may be submitted by the app owner or a concerned party that has optained the compromised app key.',
      operationId: 'appkey_patch',
    },
  })
