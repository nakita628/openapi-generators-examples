import { Elysia } from 'elysia'
import {
  ClerkErrorSchema,
  ClerkErrorsSchema,
  DeletedObjectSchema,
  IdentificationLinkSchema,
  PhoneNumberSchema,
  VerificationAdminSchema,
  VerificationOtpSchema,
} from '../../components/schemas'
import { PhoneNumbersModel } from './model'

export const phoneNumbers = new Elysia()
  .model({
    ClerkError: ClerkErrorSchema,
    ClerkErrors: ClerkErrorsSchema,
    DeletedObject: DeletedObjectSchema,
    IdentificationLink: IdentificationLinkSchema,
    PhoneNumber: PhoneNumberSchema,
    VerificationAdmin: VerificationAdminSchema,
    VerificationOtp: VerificationOtpSchema,
  })
  .post('/phone_numbers', ({ body }) => { throw new Error('Not implemented') }, {
    body: PhoneNumbersModel.CreatePhoneNumberBody,
    response: {
      200: 'PhoneNumber',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Create a phone number',
      description: 'Create a new phone number',
      operationId: 'CreatePhoneNumber',
    },
  })
  .get('/phone_numbers/:phone_number_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.GetPhoneNumberParams,
    response: {
      200: 'PhoneNumber',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Retrieve a phone number',
      description: 'Returns the details of a phone number',
      operationId: 'GetPhoneNumber',
    },
  })
  .delete('/phone_numbers/:phone_number_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.DeletePhoneNumberParams,
    response: {
      200: 'DeletedObject',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Delete a phone number',
      description: 'Delete the phone number with the given ID',
      operationId: 'DeletePhoneNumber',
    },
  })
  .patch('/phone_numbers/:phone_number_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.UpdatePhoneNumberParams,
    body: PhoneNumbersModel.UpdatePhoneNumberBody,
    response: {
      200: 'PhoneNumber',
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Update a phone number',
      description: 'Updates a phone number',
      operationId: 'UpdatePhoneNumber',
    },
  })
  .post('/phone_numbers/:phone_number_id/prepare_verification', ({ params }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.PreparePhoneNumberVerificationParams,
    response: {
      200: PhoneNumbersModel.PreparePhoneNumberVerificationResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      429: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Send a verification code to a phone number',
      description:
        'Sends a one-time code to the given phone number so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
      operationId: 'PreparePhoneNumberVerification',
    },
  })
  .post('/phone_numbers/:phone_number_id/attempt_verification', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PhoneNumbersModel.AttemptPhoneNumberVerificationParams,
    body: PhoneNumbersModel.AttemptPhoneNumberVerificationBody,
    response: {
      200: PhoneNumbersModel.AttemptPhoneNumberVerificationResponse200,
      400: 'ClerkErrors',
      401: 'ClerkErrors',
      403: 'ClerkErrors',
      404: 'ClerkErrors',
      422: 'ClerkErrors',
      429: 'ClerkErrors',
      500: 'ClerkErrors',
    },
    detail: {
      tags: ['Phone Numbers'],
      summary: 'Verify a code sent to a phone number',
      description:
        'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code for this verification\ncould not be sent (the SMS provider refused or failed the send after\nprepare_verification had returned), the attempt is rejected with a\n`verification_code_not_sent` error and no attempt is counted; call\nprepare_verification again to send a new code. If too many codes have been\nchecked for this phone number recently, the attempt is rejected with a\n`verification_code_too_many_attempts` error and no attempt is counted; the\nlimit is per phone number, so wait for the `Retry-After` period rather than\nsending a new code. If the code\nis correct and the phone number is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified phone number is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
      operationId: 'AttemptPhoneNumberVerification',
    },
  })
