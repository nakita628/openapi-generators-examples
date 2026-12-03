import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  EmailAddressSchema,
  IdentificationLinkSchema,
  VerificationAdminSchema,
  VerificationEmailLinkSchema,
  VerificationFromOauthSchema,
  VerificationOtpSchema,
  VerificationSamlSchema,
  VerificationScimSchema,
  VerificationTicketSchema,
} from '../../components/schemas'
import { EmailAddressesModel } from './model'

export const emailAddresses = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    EmailAddress: EmailAddressSchema,
    IdentificationLink: IdentificationLinkSchema,
    VerificationAdmin: VerificationAdminSchema,
    VerificationEmailLink: VerificationEmailLinkSchema,
    VerificationFromOauth: VerificationFromOauthSchema,
    VerificationOtp: VerificationOtpSchema,
    VerificationSaml: VerificationSamlSchema,
    VerificationScim: VerificationScimSchema,
    VerificationTicket: VerificationTicketSchema,
  })
  .post('/email_addresses', ({ body }) => { throw new Error('Not implemented') }, {
    body: EmailAddressesModel.CreateEmailAddressBody,
    response: {
      200: 'EmailAddress',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: 'Create an email address',
      description: 'Create a new email address',
      operationId: 'CreateEmailAddress',
    },
  })
  .get('/email_addresses/:email_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailAddressesModel.GetEmailAddressParams,
    response: {
      200: 'EmailAddress',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: 'Retrieve an email address',
      description: 'Returns the details of an email address.',
      operationId: 'GetEmailAddress',
    },
  })
  .delete('/email_addresses/:email_address_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailAddressesModel.DeleteEmailAddressParams,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: 'Delete an email address',
      description: 'Delete the email address with the given ID',
      operationId: 'DeleteEmailAddress',
    },
  })
  .patch('/email_addresses/:email_address_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailAddressesModel.UpdateEmailAddressParams,
    body: EmailAddressesModel.UpdateEmailAddressBody,
    response: {
      200: 'EmailAddress',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      409: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: 'Update an email address',
      description: 'Updates an email address.',
      operationId: 'UpdateEmailAddress',
    },
  })
  .post('/email_addresses/:email_address_id/prepare_verification', ({ params }) => { throw new Error('Not implemented') }, {
    params: EmailAddressesModel.PrepareEmailAddressVerificationParams,
    response: {
      200: EmailAddressesModel.PrepareEmailAddressVerificationResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      429: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: 'Send a verification code to an email address',
      description:
        'Sends a one-time code to the given email address so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
      operationId: 'PrepareEmailAddressVerification',
    },
  })
  .post('/email_addresses/:email_address_id/attempt_verification', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: EmailAddressesModel.AttemptEmailAddressVerificationParams,
    body: EmailAddressesModel.AttemptEmailAddressVerificationBody,
    response: {
      200: EmailAddressesModel.AttemptEmailAddressVerificationResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Email Addresses'],
      summary: 'Verify a code sent to an email address',
      description:
        'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code\nis correct and the email address is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified email address is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
      operationId: 'AttemptEmailAddressVerification',
    },
  })
