import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  VerifiedSenderRequestSchemaSchema,
  VerifiedSenderResponseSchemaSchema,
  TraitGlobalErrors401Response,
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
} from '../components'

export const verifiedSendersHandler = new Hono()
  .get(
    '/verified_senders',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all the Sender Identities associated with an account.**\n\nThis endpoint will return both verified and unverified senders.\n\nYou can limit the number of results returned using the `limit`, `lastSeenID`, and `id` query string parameters.\n\n* `limit` allows you to specify an exact number of Sender Identities to return.\n* `lastSeenID` will return senders with an ID number occuring after the passed in ID. In other words, the `lastSeenID` provides a starting point from which SendGrid will iterate to find Sender Identities associated with your account.\n* `id` will return information about only the Sender Identity passed in the request.',
      operationId: 'GET_verified_senders',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    results: [
                      {
                        address: '1234 Fake St.',
                        address2: 'PO Box 1234',
                        city: 'San Francisco',
                        country: 'USA',
                        from_email: 'orders@example.com',
                        from_name: 'Example Orders',
                        id: 1234,
                        locked: false,
                        nickname: 'Example Orders',
                        reply_to: 'orders@example.com',
                        reply_to_name: 'Example Orders',
                        state: 'CA',
                        verified: true,
                        zip: '94105',
                      },
                      {
                        address: '1234 Fake St.',
                        address2: 'PO Box 1234',
                        city: 'San Francisco',
                        country: 'USA',
                        from_email: 'support@example.com',
                        from_name: 'Example Support',
                        id: 1235,
                        locked: false,
                        nickname: 'Example Support',
                        reply_to: 'support@example.com',
                        reply_to_name: 'Example Support',
                        state: 'CA',
                        verified: true,
                        zip: '94105',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                v.partial(v.object({ results: v.array(VerifiedSenderResponseSchemaSchema) })),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Get All Verified Senders',
      tags: ['Sender Verification'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          lastSeenID: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verified_senders',
    describeRoute({
      description:
        '**This endpoint allows you to create a new Sender Identify**.\n\nUpon successful submission of a `POST` request to this endpoint, an identity will be created, and a verification email will be sent to the address assigned to the `from_email` field. You must complete the verification process using the sent email to fully verify the sender.\n\nIf you need to resend the verification email, you can do so with the Resend Verified Sender Request, `/resend/{id}`, endpoint.\n\nIf you need to authenticate a domain rather than a Single Sender, see the [Domain Authentication API](https://sendgrid.api-docs.io/v3.0/domain-authentication/authenticate-a-domain).',
      operationId: 'POST_verified_senders',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '1234 Fake St.',
                    address2: 'PO Box 1234',
                    city: 'San Francisco',
                    country: 'USA',
                    from_email: 'orders@example.com',
                    from_name: 'Example Orders',
                    id: 1234,
                    locked: false,
                    nickname: 'Example Orders',
                    reply_to: 'orders@example.com',
                    reply_to_name: 'Example Orders',
                    state: 'CA',
                    verified: true,
                    zip: '94105',
                  },
                },
              },
              schema: resolver(VerifiedSenderResponseSchemaSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      error_id: v.string(),
                      field: v.optional(v.string()),
                      message: v.string(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Create Verified Sender Request',
      tags: ['Sender Verification'],
    }),
    validator('json', VerifiedSenderRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verified_senders/domains',
    describeRoute({
      description:
        "**This endpoint returns a list of domains known to implement DMARC and categorizes them by failure type — hard failure or soft failure**.\n\nDomains listed as hard failures will not deliver mail when used as a [Sender Identity](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/) due to the domain's DMARC policy settings.\n\nFor example, using a `yahoo.com` email address as a Sender Identity will likely result in the rejection of your mail. For more information about DMARC, see [Everything about DMARC](https://sendgrid.com/docs/ui/sending-email/dmarc/).",
      operationId: 'GET_verified_senders-domains',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    results: { hard_failures: ['yahoo.com'], soft_failures: ['gmail.com'] },
                  },
                },
              },
              schema: resolver(
                v.object({
                  results: v.object({
                    hard_failures: v.array(v.string()),
                    soft_failures: v.array(v.string()),
                  }),
                }),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Domain Warn List',
      tags: ['Sender Verification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/verified_senders/resend/:id',
    describeRoute({
      description:
        '**This endpoint allows you to resend a verification email to a specified Sender Identity**.\n\nPassing the `id` assigned to a Sender Identity to this endpoint will resend a verification email to the `from_address` associated with the Sender Identity. This can be useful if someone loses their verification email or needs to have it resent for any other reason.\n\nYou can retrieve the IDs associated with Sender Identities by passing a "Get All Verified Senders" endpoint.',
      operationId: 'POST_verified_senders-resend-id',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                }),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                }),
              ),
            },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Resend Verified Sender Request',
      tags: ['Sender Verification'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verified_senders/steps_completed',
    describeRoute({
      description:
        '**This endpoint allows you to determine which of SendGrid’s verification processes have been completed for an account**.\n\nThis endpoint returns boolean values, `true` and `false`, for [Domain Authentication](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#domain-authentication), `domain_verified`, and [Single Sender Verification](https://sendgrid.com/docs/for-developers/sending-email/sender-identity/#single-sender-verification), `sender_verified`, for the account.\n\nAn account may have one, both, or neither verification steps completed. If you need to authenticate a domain rather than a Single Sender, see the "Authenticate a domain" endpoint.',
      operationId: 'GET_verified_senders-steps_completed',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: { results: { domain_verified: true, sender_verified: true } } },
              },
              schema: resolver(
                v.partial(
                  v.object({
                    results: v.partial(
                      v.object({ domain_verified: v.boolean(), sender_verified: v.boolean() }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Completed Steps',
      tags: ['Sender Verification'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/verified_senders/verify/:token',
    describeRoute({
      description:
        "**This endpoint allows you to verify a sender requests.**\n\nThe token is generated by SendGrid and included in a verification email delivered to the address that's pending verification.",
      operationId: 'GET_verified_senders-verify-token',
      responses: {
        '204': { description: '' },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                }),
              ),
            },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Verify Sender Request',
      tags: ['Sender Verification'],
    }),
    validator('param', v.object({ token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/verified_senders/:id',
    describeRoute({
      description:
        '**This endpoint allows you to delete a Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint to delete the Sender Identity from your account.\n\nYou can retrieve the IDs associated with Sender Identities using the "Get All Verified Senders" endpoint.',
      operationId: 'DELETE_verified_senders-id',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(v.object({})) } },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                }),
              ),
            },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Delete Verified Sender',
      tags: ['Sender Verification'],
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/verified_senders/:id',
    describeRoute({
      description:
        '**This endpoint allows you to update an existing Sender Identity**.\n\nPass the `id` assigned to a Sender Identity to this endpoint as a path parameter. Include any fields you wish to update in the request body in JSON format.\n\nYou can retrieve the IDs associated with Sender Identities by passing a `GET` request to the Get All Verified Senders endpoint, `/verified_senders`.\n\n**Note:** Unlike a `PUT` request, `PATCH` allows you to update only the fields you wish to edit. Fields that are not passed as part of a request will remain unaltered.',
      operationId: 'PATCH_verified_senders-id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '1234 Fake St.',
                    address2: 'PO Box 1234',
                    city: 'San Francisco',
                    country: 'USA',
                    from_email: 'orders@example.com',
                    from_name: 'Example Orders',
                    id: 1234,
                    locked: false,
                    nickname: 'Example Orders',
                    reply_to: 'orders@example.com',
                    reply_to_name: 'Example Orders',
                    state: 'CA',
                    verified: true,
                    zip: '94105',
                  },
                },
              },
              schema: resolver(VerifiedSenderResponseSchemaSchema),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(
                    v.object({
                      error_id: v.string(),
                      field: v.optional(v.string()),
                      message: v.string(),
                    }),
                  ),
                }),
              ),
            },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                }),
              ),
            },
          },
          description: '',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  errors: v.array(v.object({ error_id: v.string(), message: v.string() })),
                }),
              ),
            },
          },
          description: '',
        },
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Edit Verified Sender',
      tags: ['Sender Verification'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', VerifiedSenderRequestSchemaSchema),
    (c) => { throw new Error('Not implemented') },
  )
