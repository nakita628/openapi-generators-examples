import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  IdentityVerificationCreateRequestSchema,
  IdentityVerificationCreateResponseSchema,
  IdentityVerificationGetRequestSchema,
  IdentityVerificationGetResponseSchema,
  IdentityVerificationListRequestSchema,
  IdentityVerificationListResponseSchema,
  IdentityVerificationRetryRequestSchema,
  IdentityVerificationRetryResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const identityVerificationHandler = new Hono()
  .post(
    '/identity_verification/create',
    describeRoute({
      description:
        'Create a new Identity Verification for the user specified by the `client_user_id` field. The requirements and behavior of the verification are determined by the `template_id` provided.\nIf you don\'t know whether the associated user already has an active Identity Verification, you can specify `"is_idempotent": true` in the request body. With idempotency enabled, a new Identity Verification will only be created if one does not already exist for the associated `client_user_id` and `template_id`. If an Identity Verification is found, it will be returned unmodified with an `200 OK` HTTP status code.\n',
      externalDocs: { url: '/api/products/identity-verification/#identity_verificationcreate' },
      operationId: 'identityVerificationCreate',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    client_user_id: 'your-db-id-3b24110',
                    completed_at: '2020-07-24T03:26:02Z',
                    created_at: '2020-07-24T03:26:02Z',
                    documentary_verification: {
                      documents: [
                        {
                          analysis: {
                            authenticity: 'match',
                            extracted_data: {
                              date_of_birth: 'match',
                              expiration_date: 'not_expired',
                              issuing_country: 'match',
                              name: 'match',
                            },
                            image_quality: 'high',
                          },
                          attempt: 1,
                          extracted_data: {
                            category: 'drivers_license',
                            expiration_date: '1990-05-29',
                            id_number: 'AB123456',
                            issuing_country: 'US',
                            issuing_region: 'IN',
                          },
                          images: {
                            cropped_back:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
                            cropped_front:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
                            face: 'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg',
                            original_back:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
                            original_front:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
                          },
                          redacted_at: '2020-07-24T03:26:02Z',
                          status: 'success',
                        },
                      ],
                      status: 'success',
                    },
                    id: 'idv_52xR9LKo77r1Np',
                    kyc_check: {
                      address: { po_box: 'yes', summary: 'match', type: 'residential' },
                      date_of_birth: { summary: 'match' },
                      id_number: { summary: 'match' },
                      name: { summary: 'match' },
                      phone_number: { summary: 'match' },
                      status: 'success',
                    },
                    previous_attempt_id: 'idv_42cF1MNo42r9Xj',
                    redacted_at: '2020-07-24T03:26:02Z',
                    request_id: 'saKrIBuEB9qJZng',
                    shareable_url:
                      'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
                    status: 'success',
                    steps: {
                      accept_tos: 'success',
                      documentary_verification: 'success',
                      kyc_check: 'success',
                      risk_check: 'success',
                      selfie_check: 'success',
                      verify_sms: 'success',
                      watchlist_screening: 'success',
                    },
                    template: { id: 'idvtmp_4FrXJvfQU3zGUR', version: 2 },
                    user: {
                      address: {
                        city: 'Pawnee',
                        country: 'US',
                        postal_code: '46001',
                        region: 'IN',
                        street: '123 Main St.',
                        street2: 'Unit 42',
                      },
                      date_of_birth: '1990-05-29',
                      email_address: 'user@example.com',
                      id_number: { type: 'us_ssn', value: '123456789' },
                      ip_address: '192.0.2.42',
                      name: { family_name: 'Knope', given_name: 'Leslie' },
                      phone_number: '+19876543212',
                    },
                    watchlist_screening_id: 'scr_52xR9LKo77r1Np',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(IdentityVerificationCreateResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Create a new identity verification',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(IdentityVerificationCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/get',
    describeRoute({
      description: 'Retrieve a previously created identity verification.',
      externalDocs: { url: '/api/products/identity-verification/#identity_verificationget' },
      operationId: 'identityVerificationGet',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    client_user_id: 'your-db-id-3b24110',
                    completed_at: '2020-07-24T03:26:02Z',
                    created_at: '2020-07-24T03:26:02Z',
                    documentary_verification: {
                      documents: [
                        {
                          analysis: {
                            authenticity: 'match',
                            extracted_data: {
                              date_of_birth: 'match',
                              expiration_date: 'not_expired',
                              issuing_country: 'match',
                              name: 'match',
                            },
                            image_quality: 'high',
                          },
                          attempt: 1,
                          extracted_data: {
                            category: 'drivers_license',
                            expiration_date: '1990-05-29',
                            id_number: 'AB123456',
                            issuing_country: 'US',
                            issuing_region: 'IN',
                          },
                          images: {
                            cropped_back:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
                            cropped_front:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
                            face: 'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg',
                            original_back:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
                            original_front:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
                          },
                          redacted_at: '2020-07-24T03:26:02Z',
                          status: 'success',
                        },
                      ],
                      status: 'success',
                    },
                    id: 'idv_52xR9LKo77r1Np',
                    kyc_check: {
                      address: { po_box: 'yes', summary: 'match', type: 'residential' },
                      date_of_birth: { summary: 'match' },
                      id_number: { summary: 'match' },
                      name: { summary: 'match' },
                      phone_number: { summary: 'match' },
                      status: 'success',
                    },
                    previous_attempt_id: 'idv_42cF1MNo42r9Xj',
                    redacted_at: '2020-07-24T03:26:02Z',
                    request_id: 'saKrIBuEB9qJZng',
                    shareable_url:
                      'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
                    status: 'success',
                    steps: {
                      accept_tos: 'success',
                      documentary_verification: 'success',
                      kyc_check: 'success',
                      risk_check: 'success',
                      selfie_check: 'success',
                      verify_sms: 'success',
                      watchlist_screening: 'success',
                    },
                    template: { id: 'idvtmp_4FrXJvfQU3zGUR', version: 2 },
                    user: {
                      address: {
                        city: 'Pawnee',
                        country: 'US',
                        postal_code: '46001',
                        region: 'IN',
                        street: '123 Main St.',
                        street2: 'Unit 42',
                      },
                      date_of_birth: '1990-05-29',
                      email_address: 'user@example.com',
                      id_number: { type: 'us_ssn', value: '123456789' },
                      ip_address: '192.0.2.42',
                      name: { family_name: 'Knope', given_name: 'Leslie' },
                      phone_number: '+19876543212',
                    },
                    watchlist_screening_id: 'scr_52xR9LKo77r1Np',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(IdentityVerificationGetResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retrieve Identity Verification',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(IdentityVerificationGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/list',
    describeRoute({
      description: 'Filter and list Identity Verifications created by your account',
      externalDocs: { url: '/api/products/identity-verification/#identity_verificationlist' },
      operationId: 'identityVerificationList',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    identity_verifications: [
                      {
                        client_user_id: 'your-db-id-3b24110',
                        completed_at: '2020-07-24T03:26:02Z',
                        created_at: '2020-07-24T03:26:02Z',
                        documentary_verification: {
                          documents: [
                            {
                              analysis: {
                                authenticity: 'match',
                                extracted_data: {
                                  date_of_birth: 'match',
                                  expiration_date: 'not_expired',
                                  issuing_country: 'match',
                                  name: 'match',
                                },
                                image_quality: 'high',
                              },
                              attempt: 1,
                              extracted_data: {
                                category: 'drivers_license',
                                expiration_date: '1990-05-29',
                                id_number: 'AB123456',
                                issuing_country: 'US',
                                issuing_region: 'IN',
                              },
                              images: {
                                cropped_back:
                                  'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
                                cropped_front:
                                  'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
                                face: 'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg',
                                original_back:
                                  'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
                                original_front:
                                  'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
                              },
                              redacted_at: '2020-07-24T03:26:02Z',
                              status: 'success',
                            },
                          ],
                          status: 'success',
                        },
                        id: 'idv_52xR9LKo77r1Np',
                        kyc_check: {
                          address: { po_box: 'yes', summary: 'match', type: 'residential' },
                          date_of_birth: { summary: 'match' },
                          id_number: { summary: 'match' },
                          name: { summary: 'match' },
                          phone_number: { summary: 'match' },
                          status: 'success',
                        },
                        previous_attempt_id: 'idv_42cF1MNo42r9Xj',
                        redacted_at: '2020-07-24T03:26:02Z',
                        shareable_url:
                          'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
                        status: 'success',
                        steps: {
                          accept_tos: 'success',
                          documentary_verification: 'success',
                          kyc_check: 'success',
                          risk_check: 'success',
                          selfie_check: 'success',
                          verify_sms: 'success',
                          watchlist_screening: 'success',
                        },
                        template: { id: 'idvtmp_4FrXJvfQU3zGUR', version: 2 },
                        user: {
                          address: {
                            city: 'Pawnee',
                            country: 'US',
                            postal_code: '46001',
                            region: 'IN',
                            street: '123 Main St.',
                            street2: 'Unit 42',
                          },
                          date_of_birth: '1990-05-29',
                          email_address: 'user@example.com',
                          id_number: { type: 'us_ssn', value: '123456789' },
                          ip_address: '192.0.2.42',
                          name: { family_name: 'Knope', given_name: 'Leslie' },
                          phone_number: '+19876543212',
                        },
                        watchlist_screening_id: 'scr_52xR9LKo77r1Np',
                      },
                    ],
                    next_cursor: 'eyJkaXJlY3Rpb24iOiJuZXh0Iiwib2Zmc2V0IjoiMTU5NDM',
                    request_id: 'saKrIBuEB9qJZng',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(IdentityVerificationListResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List Identity Verifications',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(IdentityVerificationListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/identity_verification/retry',
    describeRoute({
      description: 'Allow a customer to retry their identity verification',
      externalDocs: { url: '/api/products/identity-verification/#identity_verificationretry' },
      operationId: 'identityVerificationRetry',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'example-1': {
                  value: {
                    client_user_id: 'your-db-id-3b24110',
                    completed_at: '2020-07-24T03:26:02Z',
                    created_at: '2020-07-24T03:26:02Z',
                    documentary_verification: {
                      documents: [
                        {
                          analysis: {
                            authenticity: 'match',
                            extracted_data: {
                              date_of_birth: 'match',
                              expiration_date: 'not_expired',
                              issuing_country: 'match',
                              name: 'match',
                            },
                            image_quality: 'high',
                          },
                          attempt: 1,
                          extracted_data: {
                            category: 'drivers_license',
                            expiration_date: '1990-05-29',
                            id_number: 'AB123456',
                            issuing_country: 'US',
                            issuing_region: 'IN',
                          },
                          images: {
                            cropped_back:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_back.jpeg',
                            cropped_front:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/cropped_front.jpeg',
                            face: 'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/face.jpeg',
                            original_back:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_back.jpeg',
                            original_front:
                              'https://example.plaid.com/verifications/idv_52xR9LKo77r1Np/documents/1/original_front.jpeg',
                          },
                          redacted_at: '2020-07-24T03:26:02Z',
                          status: 'success',
                        },
                      ],
                      status: 'success',
                    },
                    id: 'idv_52xR9LKo77r1Np',
                    kyc_check: {
                      address: { po_box: 'yes', summary: 'match', type: 'residential' },
                      date_of_birth: { summary: 'match' },
                      id_number: { summary: 'match' },
                      name: { summary: 'match' },
                      phone_number: { summary: 'match' },
                      status: 'success',
                    },
                    previous_attempt_id: 'idv_42cF1MNo42r9Xj',
                    redacted_at: '2020-07-24T03:26:02Z',
                    request_id: 'saKrIBuEB9qJZng',
                    shareable_url:
                      'https://flow.plaid.com/verify/idv_4FrXJvfQU3zGUR?key=e004115db797f7cc3083bff3167cba30644ef630fb46f5b086cde6cc3b86a36f',
                    status: 'success',
                    steps: {
                      accept_tos: 'success',
                      documentary_verification: 'success',
                      kyc_check: 'success',
                      risk_check: 'success',
                      selfie_check: 'success',
                      verify_sms: 'success',
                      watchlist_screening: 'success',
                    },
                    template: { id: 'idvtmp_4FrXJvfQU3zGUR', version: 2 },
                    user: {
                      address: {
                        city: 'Pawnee',
                        country: 'US',
                        postal_code: '46001',
                        region: 'IN',
                        street: '123 Main St.',
                        street2: 'Unit 42',
                      },
                      date_of_birth: '1990-05-29',
                      email_address: 'user@example.com',
                      id_number: { type: 'us_ssn', value: '123456789' },
                      ip_address: '192.0.2.42',
                      name: { family_name: 'Knope', given_name: 'Leslie' },
                      phone_number: '+19876543212',
                    },
                    watchlist_screening_id: 'scr_52xR9LKo77r1Np',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(IdentityVerificationRetryResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Retry an Identity Verification',
      tags: ['plaid'],
    }),
    validator('json', toStandardSchemaV1(IdentityVerificationRetryRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
