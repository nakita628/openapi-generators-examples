import { Elysia } from 'elysia'
import { EmailsModel } from './model'

export const emails = new Elysia()
  .post('/emails/unsubscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emailsUnsubscribeQuery,
    response: {
      202: EmailsModel.emailsUnsubscribeResponse202,
      400: EmailsModel.emailsUnsubscribeResponse400,
      401: EmailsModel.emailsUnsubscribeResponse401,
      403: EmailsModel.emailsUnsubscribeResponse403,
      404: EmailsModel.emailsUnsubscribeResponse404,
      500: EmailsModel.emailsUnsubscribeResponse500,
    },
    detail: { tags: ['Email'], summary: 'Unsubscribe email', operationId: 'emails.unsubscribe' },
  })
  .post('/emails/unsubscribe/resubscribe', ({ query }) => { throw new Error('Not implemented') }, {
    query: EmailsModel.emailsResubscribeQuery,
    response: {
      200: EmailsModel.emailsResubscribeResponse200,
      400: EmailsModel.emailsResubscribeResponse400,
      401: EmailsModel.emailsResubscribeResponse401,
      403: EmailsModel.emailsResubscribeResponse403,
      404: EmailsModel.emailsResubscribeResponse404,
      500: EmailsModel.emailsResubscribeResponse500,
    },
    detail: { tags: ['Email'], summary: 'Resubscribe email', operationId: 'emails.resubscribe' },
  })
