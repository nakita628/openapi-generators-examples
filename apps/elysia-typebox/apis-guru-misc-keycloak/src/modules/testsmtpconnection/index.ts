import { Elysia, t } from 'elysia'
import { TestsmtpconnectionModel } from './model'

export const testsmtpconnection = new Elysia().post(
  '/:realm/testSMTPConnection',
  ({ params, body }) => { throw new Error('Not implemented') },
  {
    params: TestsmtpconnectionModel.postByRealmTestSMTPConnectionParams,
    body: TestsmtpconnectionModel.postByRealmTestSMTPConnectionBody,
    response: { '2XX': t.Void() },
    detail: { tags: ['Realms Admin'], operationId: 'postByRealmTestSMTPConnection' },
  },
)
