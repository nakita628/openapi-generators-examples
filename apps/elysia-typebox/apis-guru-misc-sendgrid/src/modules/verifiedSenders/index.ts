import { Elysia, t } from 'elysia'
import {
  GlobalErrorResponseSchemaSchema,
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
} from '../../components/schemas'
import { VerifiedSendersModel } from './model'

export const verifiedSenders = new Elysia()
  .model({
    GlobalErrorResponseSchema: GlobalErrorResponseSchemaSchema,
    VerifiedSenderRequestSchema: VerifiedSenderRequestSchemaSchema,
    VerifiedSenderResponseSchema: VerifiedSenderResponseSchemaSchema,
  })
  .get('/verified_senders', ({ query }) => { throw new Error('Not implemented') }, {
    query: VerifiedSendersModel.GET_verified_sendersQuery,
    response: {
      200: VerifiedSendersModel.GET_verified_sendersResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: VerifiedSendersModel.GET_verified_sendersResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Get All Verified Senders',
      description:
        '**This endpoint allows you to retrieve all the Sender Identities associated with an account.**\n\nThis endpoint will return both verified and unverified senders.\n\nYou can limit the number of results returned using the `limit`, `lastSeenID`, and `id` query string parameters.\n\n* `limit` allows you to specify an exact number of Sender Identities to return.\n* `lastSeenID` will return senders with an ID number occuring after the passed in ID. In other words, the `lastSeenID` provides a starting point from which SendGrid will iterate to find Sender Identities associated with your account.\n* `id` will return information about only the Sender Identity passed in the request.',
      operationId: 'GET_verified_senders',
      security: [{ Authorization: [] }],
    },
  })
  .post('/verified_senders', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VerifiedSenderRequestSchema',
    response: {
      201: 'VerifiedSenderResponseSchema',
      400: VerifiedSendersModel.POST_verified_sendersResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: VerifiedSendersModel.POST_verified_sendersResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Create Verified Sender Request',
      description:
        '**This endpoint allows you to create a new Sender Identify**.\n\nUpon successful submission of a `POST` request to this endpoint, an identity will be created, and a verification email will be sent to the address assigned to the `from_email` field. You must complete the verification process using the sent email to fully verify the sender.\n\nIf you need to resend the verification email, you can do so with the Resend Verified Sender Request, `/resend/{id}`, endpoint.\n\nIf you need to authenticate a domain rather than a Single Sender, see the [Domain Authentication API](https://sendgrid.api-docs.io/v3.0/domain-authentication/authenticate-a-domain).',
      operationId: 'POST_verified_senders',
      security: [{ Authorization: [] }],
    },
  })
  .get('/verified_senders/domains', () => { throw new Error('Not implemented') }, {
    response: {
      200: VerifiedSendersModel.GETVerifiedSendersDomainsResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: VerifiedSendersModel.GETVerifiedSendersDomainsResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Domain Warn List',
      description:
        "**This endpoint returns a list of domains known to implement DMARC and categorizes them by failure type — hard failure or soft failure**.\n\nDomains listed as hard failures will not deliver mail when used as a [Sender Identity](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/) due to the domain's DMARC policy settings.\n\nFor example, using a `yahoo.com` email address as a Sender Identity will likely result in the rejection of your mail. For more information about DMARC, see [Everything about DMARC](https://sendgrid.com/docs/ui/sending-email/dmarc/).",
      operationId: 'GET_verified_senders-domains',
      security: [{ Authorization: [] }],
    },
  })
  .post('/verified_senders/resend/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerifiedSendersModel.POSTVerifiedSendersResendIdParams,
    response: {
      204: VerifiedSendersModel.POSTVerifiedSendersResendIdResponse204,
      400: VerifiedSendersModel.POSTVerifiedSendersResendIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: VerifiedSendersModel.POSTVerifiedSendersResendIdResponse404,
      500: VerifiedSendersModel.POSTVerifiedSendersResendIdResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Resend Verified Sender Request',
      description:
        '**This endpoint allows you to resend a verification email to a specified Sender Identity**.\n\nPassing the `id` assigned to a Sender Identity to this endpoint will resend a verification email to the `from_address` associated with the Sender Identity. This can be useful if someone loses their verification email or needs to have it resent for any other reason.\n\nYou can retrieve the IDs associated with Sender Identities by passing a "Get All Verified Senders" endpoint.',
      operationId: 'POST_verified_senders-resend-id',
      security: [{ Authorization: [] }],
    },
  })
  .get('/verified_senders/steps_completed', () => { throw new Error('Not implemented') }, {
    response: {
      200: VerifiedSendersModel.GETVerifiedSendersStepsCompletedResponse200,
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: 'GlobalErrorResponseSchema',
      500: VerifiedSendersModel.GETVerifiedSendersStepsCompletedResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Completed Steps',
      description:
        '**This endpoint allows you to determine which of SendGrid’s verification processes have been completed for an account**.\n\nThis endpoint returns boolean values, `true` and `false`, for [Domain Authentication](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#domain-authentication), `domain_verified`, and [Single Sender Verification](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#single-sender-verification), `sender_verified`, for the account.\n\nAn account may have one, both, or neither verification steps completed. If you need to authenticate a domain rather than a Single Sender, see the "Authenticate a domain" endpoint.',
      operationId: 'GET_verified_senders-steps_completed',
      security: [{ Authorization: [] }],
    },
  })
  .get('/verified_senders/verify/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerifiedSendersModel.GETVerifiedSendersVerifyTokenParams,
    response: {
      204: t.Void(),
      401: 'GlobalErrorResponseSchema',
      403: 'GlobalErrorResponseSchema',
      404: VerifiedSendersModel.GETVerifiedSendersVerifyTokenResponse404,
      500: VerifiedSendersModel.GETVerifiedSendersVerifyTokenResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Verify Sender Request',
      description:
        "**This endpoint allows you to verify a sender requests.**\n\nThe token is generated by SendGrid and included in a verification email delivered to the address that's pending verification.",
      operationId: 'GET_verified_senders-verify-token',
      security: [{ Authorization: [] }],
    },
  })
  .delete('/verified_senders/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: VerifiedSendersModel.DELETEVerifiedSendersIdParams,
    response: {
      204: VerifiedSendersModel.DELETEVerifiedSendersIdResponse204,
      401: 'GlobalErrorResponseSchema',
      403: VerifiedSendersModel.DELETEVerifiedSendersIdResponse403,
      404: VerifiedSendersModel.DELETEVerifiedSendersIdResponse404,
      500: VerifiedSendersModel.DELETEVerifiedSendersIdResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Delete Verified Sender',
      description:
        '**This endpoint allows you to delete a Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint to delete the Sender Identity from your account.\n\nYou can retrieve the IDs associated with Sender Identities using the "Get All Verified Senders" endpoint.',
      operationId: 'DELETE_verified_senders-id',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/verified_senders/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: VerifiedSendersModel.PATCHVerifiedSendersIdParams,
    body: 'VerifiedSenderRequestSchema',
    response: {
      200: 'VerifiedSenderResponseSchema',
      400: VerifiedSendersModel.PATCHVerifiedSendersIdResponse400,
      401: 'GlobalErrorResponseSchema',
      403: VerifiedSendersModel.PATCHVerifiedSendersIdResponse403,
      404: VerifiedSendersModel.PATCHVerifiedSendersIdResponse404,
      500: VerifiedSendersModel.PATCHVerifiedSendersIdResponse500,
    },
    detail: {
      tags: ['Sender Verification'],
      summary: 'Edit Verified Sender',
      description:
        '**This endpoint allows you to update an existing Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint as a path parameter. Include any fields you wish to update in the request body in JSON format.\n\nYou can retrieve the IDs associated with Sender Identities by passing a `GET` request to the Get All Verified Senders endpoint, `/verified_senders`.\n\n**Note:** Unlike a `PUT` request, `PATCH` allows you to update only the fields you wish to edit. Fields that are not passed as part of a request will remain unaltered.',
      operationId: 'PATCH_verified_senders-id',
      security: [{ Authorization: [] }],
    },
  })
