import { Elysia } from 'elysia'
import {
  BlocksResponseSchema,
  BounceResponseSchema,
  GlobalErrorResponseSchemaSchema,
  InvalidEmailSchema,
  SpamReportsResponseSchema,
} from '../../components/schemas'
import { SuppressionModel } from './model'

export const suppression = new Elysia()
  .model({
    BlocksResponse: BlocksResponseSchema,
    BounceResponse: BounceResponseSchema,
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    InvalidEmail: InvalidEmailSchema,
    SpamReportsResponse: SpamReportsResponseSchema,
  })
  .get('/suppression/blocks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuppressionModel.GETSuppressionBlocksQuery,
    headers: SuppressionModel.GETSuppressionBlocksHeaders,
    response: { 200: 'BlocksResponse' },
    detail: {
      tags: ['Blocks API'],
      summary: 'Retrieve all blocks',
      description:
        '**This endpoint allows you to retrieve all email addresses that are currently on your blocks list.**',
      operationId: 'GET_suppression-blocks',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/blocks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuppressionModel.DELETESuppressionBlocksHeaders,
    body: SuppressionModel.DELETESuppressionBlocksBody,
    response: { 204: SuppressionModel.DELETESuppressionBlocksResponse204 },
    detail: {
      tags: ['Blocks API'],
      summary: 'Delete blocks',
      description:
        '**This endpoint allows you to delete all email addresses on your blocks list.**\n\nThere are two options for deleting blocked emails: \n\n1. You can delete all blocked emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of blocked emails by specifying the email addresses in the `emails` array of the request body.',
      operationId: 'DELETE_suppression-blocks',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/blocks/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.GETSuppressionBlocksEmailParams,
    headers: SuppressionModel.GETSuppressionBlocksEmailHeaders,
    response: { 200: 'BlocksResponse' },
    detail: {
      tags: ['Blocks API'],
      summary: 'Retrieve a specific block',
      description:
        '**This endpoint allows you to retrieve a specific email address from your blocks list.**',
      operationId: 'GET_suppression-blocks-email',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/blocks/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.DELETESuppressionBlocksEmailParams,
    headers: SuppressionModel.DELETESuppressionBlocksEmailHeaders,
    response: { 204: SuppressionModel.DELETESuppressionBlocksEmailResponse204 },
    detail: {
      tags: ['Blocks API'],
      summary: 'Delete a specific block',
      description:
        '**This endpoint allows you to delete a specific email address from your blocks list.**',
      operationId: 'DELETE_suppression-blocks-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/bounces', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuppressionModel.GETSuppressionBouncesQuery,
    headers: SuppressionModel.GETSuppressionBouncesHeaders,
    response: {
      200: SuppressionModel.GETSuppressionBouncesResponse200,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Bounces API'],
      summary: 'Retrieve all bounces',
      description: '**This endpoint allows you to retrieve all of your bounces.**',
      operationId: 'GET_suppression-bounces',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/bounces', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuppressionModel.DELETESuppressionBouncesHeaders,
    body: SuppressionModel.DELETESuppressionBouncesBody,
    response: {
      204: SuppressionModel.DELETESuppressionBouncesResponse204,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Bounces API'],
      summary: 'Delete bounces',
      description:
        '**This endpoint allows you to delete all emails on your bounces list.**\n\nThere are two options for deleting bounced emails: \n\n1. You can delete all bounced emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of bounced emails by specifying the email addresses in the `emails` array of the request body.',
      operationId: 'DELETE_suppression-bounces',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/bounces/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.GETSuppressionBouncesEmailParams,
    headers: SuppressionModel.GETSuppressionBouncesEmailHeaders,
    response: { 200: SuppressionModel.GETSuppressionBouncesEmailResponse200 },
    detail: {
      tags: ['Bounces API'],
      summary: 'Retrieve a Bounce',
      description: '**This endpoint allows you to retrieve a specific bounce by email address.**',
      operationId: 'GET_suppression-bounces-email',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/bounces/:email', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.DELETESuppressionBouncesEmailParams,
    query: SuppressionModel.DELETESuppressionBouncesEmailQuery,
    headers: SuppressionModel.DELETESuppressionBouncesEmailHeaders,
    body: SuppressionModel.DELETESuppressionBouncesEmailBody,
    response: {
      204: SuppressionModel.DELETESuppressionBouncesEmailResponse204,
      401: 'GlobalErrorResponseSchema',
    },
    detail: {
      tags: ['Bounces API'],
      summary: 'Delete a bounce',
      description: '**This endpoint allows you to remove an email address from your bounce list.**',
      operationId: 'DELETE_suppression-bounces-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/invalid_emails', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuppressionModel.GETSuppressionInvalidEmailsQuery,
    headers: SuppressionModel.GETSuppressionInvalidEmailsHeaders,
    response: { 200: SuppressionModel.GETSuppressionInvalidEmailsResponse200 },
    detail: {
      tags: ['Invalid Emails API'],
      summary: 'Retrieve all invalid emails',
      description:
        '**This endpoint allows you to retrieve a list of all invalid email addresses.**',
      operationId: 'GET_suppression-invalid_emails',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/invalid_emails', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuppressionModel.DELETESuppressionInvalidEmailsHeaders,
    body: SuppressionModel.DELETESuppressionInvalidEmailsBody,
    response: { 204: SuppressionModel.DELETESuppressionInvalidEmailsResponse204 },
    detail: {
      tags: ['Invalid Emails API'],
      summary: 'Delete invalid emails',
      description:
        '**This endpoint allows you to remove email addresses from your invalid email address list.**\n\nThere are two options for deleting invalid email addresses: \n\n1) You can delete all invalid email addresses by setting `delete_all` to true in the request body.\n2) You can delete some invalid email addresses by specifying certain addresses in an array in the request body.',
      operationId: 'DELETE_suppression-invalid_emails',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/invalid_emails/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.GETSuppressionInvalidEmailsEmailParams,
    headers: SuppressionModel.GETSuppressionInvalidEmailsEmailHeaders,
    response: { 200: SuppressionModel.GETSuppressionInvalidEmailsEmailResponse200 },
    detail: {
      tags: ['Invalid Emails API'],
      summary: 'Retrieve a specific invalid email',
      description: '**This endpoint allows you to retrieve a specific invalid email addresses.**',
      operationId: 'GET_suppression-invalid_emails-email',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/invalid_emails/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.DELETESuppressionInvalidEmailsEmailParams,
    headers: SuppressionModel.DELETESuppressionInvalidEmailsEmailHeaders,
    response: { 204: SuppressionModel.DELETESuppressionInvalidEmailsEmailResponse204 },
    detail: {
      tags: ['Invalid Emails API'],
      summary: 'Delete a specific invalid email',
      description:
        '**This endpoint allows you to remove a specific email address from the invalid email address list.**',
      operationId: 'DELETE_suppression-invalid_emails-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/spam_reports', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuppressionModel.GETSuppressionSpamReportsQuery,
    headers: SuppressionModel.GETSuppressionSpamReportsHeaders,
    response: { 200: 'SpamReportsResponse' },
    detail: {
      tags: ['Spam Reports API'],
      summary: 'Retrieve all spam reports',
      description: '**This endpoint allows you to retrieve all spam reports.**',
      operationId: 'GET_suppression-spam_reports',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/spam_reports', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SuppressionModel.DELETESuppressionSpamReportsHeaders,
    body: SuppressionModel.DELETESuppressionSpamReportsBody,
    response: { 204: SuppressionModel.DELETESuppressionSpamReportsResponse204 },
    detail: {
      tags: ['Spam Reports API'],
      summary: 'Delete spam reports',
      description:
        '**This endpoint allows you to delete your spam reports.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.\n\nThere are two options for deleting spam reports: \n\n1. You can delete all spam reports by setting the `delete_all` field to `true` in the request body.\n2. You can delete a list of select spam reports by specifying the email addresses in the `emails` array of the request body.',
      operationId: 'DELETE_suppression-spam_reports',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/spam_reports/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.GETSuppressionSpamReportsEmailParams,
    headers: SuppressionModel.GETSuppressionSpamReportsEmailHeaders,
    response: { 200: 'SpamReportsResponse' },
    detail: {
      tags: ['Spam Reports API'],
      summary: 'Retrieve a specific spam report',
      description:
        '**This endpoint allows you to retrieve a specific spam report by email address.**',
      operationId: 'GET_suppression-spam_reports-email',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/suppression/spam_reports/:email', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SuppressionModel.DELETESuppressionSpamReportsEmailParams,
    headers: SuppressionModel.DELETESuppressionSpamReportsEmailHeaders,
    response: { 204: SuppressionModel.DELETESuppressionSpamReportsEmailResponse204 },
    detail: {
      tags: ['Spam Reports API'],
      summary: 'Delete a specific spam report',
      description:
        '**This endpoint allows you to delete a specific spam report by email address.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_suppression-spam_reports-email',
      security: [{ Authorization: [] }],
    },
  })
  .get('/suppression/unsubscribes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: SuppressionModel.GETSuppressionUnsubscribesQuery,
    headers: SuppressionModel.GETSuppressionUnsubscribesHeaders,
    response: { 200: SuppressionModel.GETSuppressionUnsubscribesResponse200 },
    detail: {
      tags: ['Suppressions - Global Suppressions'],
      summary: 'Retrieve all global suppressions',
      description:
        '**This endpoint allows you to retrieve a list of all email address that are globally suppressed.**',
      operationId: 'GET_suppression-unsubscribes',
      security: [{ Authorization: [] }],
    },
  })
