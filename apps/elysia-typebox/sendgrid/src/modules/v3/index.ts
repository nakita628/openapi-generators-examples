import { Elysia, t } from 'elysia'
import {
  DispositionSchema,
  ErrorResponseSchema,
  MailBatchResponseSchema,
  MailFromSchema,
  MailToSchema,
} from '../../components/schemas'
import { V3Model } from './model'

export const v3 = new Elysia()
  .model({
    Disposition: DispositionSchema,
    ErrorResponse: ErrorResponseSchema,
    MailBatchResponse: MailBatchResponseSchema,
    MailFrom: MailFromSchema,
    MailTo: MailToSchema,
  })
  .post('/v3/mail/batch', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V3Model.CreateMailBatchHeaders,
    response: {
      201: 'MailBatchResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      405: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mail Batch'],
      summary: 'Create a batch ID.',
      description:
        "**This operation allows you to generate a new mail batch ID.**\n\n\nOnce a batch ID is created, you can associate it with a mail send by passing\nit in the request body of the [Mail Send operation](https://docs.sendgrid.com/api-reference/mail-send/mail-send).\nThis makes it possible to group multiple requests to the Mail Send operation\nby assigning them the same batch ID.\n\n\nA batch ID that's associated with a mail send can be used to access and modify the associated send. For example, you can pause or cancel a send using its batch ID. See the [Scheduled Sends API](https://www.twilio.com/docs/sendgrid/api-reference/cancel-scheduled-sends) for more information about pausing and cancelling a mail send.\n",
      operationId: 'CreateMailBatch',
    },
  })
  .get('/v3/mail/batch/:batch_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V3Model.GetMailBatchParams,
    headers: V3Model.GetMailBatchHeaders,
    response: {
      200: 'MailBatchResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      405: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mail Batch'],
      summary: 'Validate a batch ID.',
      description:
        '**This operation allows you to validate a mail batch ID.**\n\nIf you provide a valid batch ID, this operation will return a `200` status code and the batch ID itself.\nIf you provide an invalid batch ID, you will receive a `400` level status code and an error message.\nA batch ID does not need to be assigned to a send to be considered valid. A successful response means only that the batch ID has been created, but it does not indicate that the ID has been assigned to a send.',
      operationId: 'GetMailBatch',
    },
  })
  .post('/v3/mail/send', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V3Model.SendMailHeaders,
    body: V3Model.SendMailBody,
    response: {
      202: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      405: 'ErrorResponse',
      413: 'ErrorResponse',
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Mail Send'],
      summary: 'Send Email with Twilio SendGrid.',
      description:
        "*The Mail Send operation allows you to send email over SendGrid's v3 Web API*\n\nFor an overview of this API, including its features and limitations, please see the [Mail Send API overview page](https://www.twilio.com/docs/sendgrid/api-reference/mail-send)\n\nThe overview page also includes links to SendGrid's Email API quickstarts and helper libraries to get you working with this endpoint even faster.\n",
      operationId: 'SendMail',
    },
  })
