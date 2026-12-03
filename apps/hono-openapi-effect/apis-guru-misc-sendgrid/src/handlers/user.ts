import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  EnforcedTlsRequestResponseSchema,
  EventWebhookResponseSchema,
  EventWebhookUpdateOauthRequestSchema,
  GlobalErrorResponseSchemaSchema,
  ParseSettingSchema,
  UserProfileSchema,
  UserScheduledSendStatusSchema,
  TraitCancelScheduledSendsErrors400Response,
  TraitGlobalErrors401Response,
  TraitGlobalErrors403Response,
  TraitGlobalErrors404Response,
  TraitGlobalErrors500Response,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/account',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve your user account details.**\n\nYour user's account information includes the user's account type and reputation.",
      operationId: 'GET_user-account',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { reputation: 100, type: 'paid' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    reputation: Schema.Number.annotate({
                      description: 'The sender reputation for this user.',
                    }),
                    type: Schema.Literals(['free', 'paid']).annotate({
                      description: 'The type of account for this user.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: "Get a user's account information.",
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/credits',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the current credit balance for your account.**\n\nEach account has a credit balance, which is a base number of emails it can send before receiving per-email charges. For more information about credits and billing, see [Billing and Plan details information](https://sendgrid.com/docs/ui/account-and-settings/billing/).',
      operationId: 'GET_user-credits',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    last_reset: '2013-01-01',
                    next_reset: '2013-02-01',
                    overage: 0,
                    remain: 200,
                    reset_frequency: 'monthly',
                    total: 200,
                    used: 0,
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    last_reset: Schema.String.annotate({
                      description: 'The date that your credit balance was last reset.',
                    }),
                    next_reset: Schema.String.annotate({
                      description: 'The next date that your credit balance will be reset.',
                    }),
                    overage: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of overdrawn credits for your account.',
                    }),
                    remain: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The remaining number of credits available on your account.',
                    }),
                    reset_frequency: Schema.String.annotate({
                      description: 'The frequency at which your credit balance will be reset.',
                    }),
                    total: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The total number of credits assigned to your account.',
                    }),
                    used: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of credits that you have used.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve your credit balance',
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/email',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the email address currently on file for your account.**',
      operationId: 'GET_user-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'test@example.com' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'The email address currently on file for your account.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve your account email address',
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/email',
    describeRoute({
      description:
        '**This endpoint allows you to update the email address currently on file for your account.**',
      operationId: 'PUT_user-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { email: 'example@example.com' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'The current email address on file for your account.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update your account email address',
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new email address that you would like to use for your account.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ email: 'example@example.com' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/password',
    describeRoute({
      description: '**This endpoint allows you to update your password.**',
      operationId: 'PUT_user-password',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update your password',
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          new_password: Schema.String.annotate({
            description: 'The new password you would like to use for your account.',
          }),
          old_password: Schema.String.annotate({
            description: 'The old password for your account.',
          }),
        }).annotate({
          jsonSchemaExamples: [{ new_password: 'new_password', old_password: 'old_password' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/profile',
    describeRoute({
      operationId: 'GET_user-profile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '814 West Chapman Avenue',
                    address2: '',
                    city: 'Orange',
                    company: 'SendGrid',
                    country: 'US',
                    first_name: 'Test',
                    last_name: 'User',
                    phone: '555-555-5555',
                    state: 'CA',
                    website: 'http://www.sendgrid.com',
                    zip: '92868',
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    address: Schema.String.annotate({ description: "The user's address." }),
                    address2: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The second line of the user's address.",
                      }),
                    ),
                    city: Schema.String.annotate({ description: "The user's city." }),
                    company: Schema.String.annotate({
                      description: "The name of the user's company.",
                    }),
                    country: Schema.String.annotate({ description: "The user's country." }),
                    first_name: Schema.String.annotate({ description: "The user's first name." }),
                    last_name: Schema.String.annotate({ description: "The user's last name." }),
                    phone: Schema.String.annotate({ description: "The user's phone number." }),
                    state: Schema.String.annotate({ description: "The user's state." }),
                    website: Schema.String.annotate({ description: "The user's website URL." }),
                    zip: Schema.String.annotate({ description: "The user's zip code." }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: "Get a user's profile",
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/profile',
    describeRoute({
      description:
        '**This endpoint allows you to update your current profile details.**\n\nAny one or more of the parameters can be updated via the PATCH `/user/profile` endpoint. You must include at least one when you PATCH.',
      operationId: 'PATCH_user-profile',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    address: '814 West Chapman Avenue',
                    address2: '',
                    city: 'Orange',
                    company: 'SendGrid',
                    country: 'US',
                    first_name: 'Example',
                    last_name: 'User',
                    phone: '555-555-5555',
                    state: 'CA',
                    website: 'http://www.sendgrid.com',
                    zip: '92868',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(UserProfileSchema)),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(GlobalErrorResponseSchemaSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: "Update a user's profile",
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UserProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/scheduled_sends',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all cancelled and paused scheduled send information.**\n\nThis endpoint will return only the scheduled sends that are associated with a `batch_id`. If you have scheduled a send using the `/mail/send` endpoint and the `send_at` field but no `batch_id`, the send will be scheduled for delivery; however, it will not be returned by this endpoint. For this reason, you should assign a `batch_id` to any scheduled send you may need to pause or cancel in the future.',
      operationId: 'GET_user-scheduled_sends',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { batch_id: 'QzZmYzLTVWIwYgYzJlM2NhNWI', status: 'cancel' },
                    { batch_id: 'mQzZmYzLTVlM2NhNWIwYgYzJl', status: 'cancel' },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UserScheduledSendStatusSchema)),
              ),
            },
          },
          description: '',
        },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all scheduled sends',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/scheduled_sends',
    describeRoute({
      description:
        '**This endpoint allows you to cancel or pause a scheduled send associated with a `batch_id`.**\n\nPassing this endpoint a `batch_id` and status will cancel or pause the scheduled send.\n\nOnce a scheduled send is set to `pause` or `cancel` you must use the "Update a scheduled send" endpoint to change its status or the "Delete a cancellation or pause from a scheduled send" endpoint to remove the status. Passing a status change to a scheduled send that has already been paused or cancelled will result in a `400` level status code.\n\nIf the maximum number of cancellations/pauses are added to a send, a `400` level status code will be returned.',
      operationId: 'POST_user-scheduled_sends',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UserScheduledSendStatusSchema)),
            },
          },
          description: '',
        },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Cancel or pause a scheduled send',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          batch_id: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]/)).annotate({
            description: 'The batch ID is the identifier that your scheduled mail sends share.',
          }),
          status: Schema.Literals(['pause', 'cancel'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('pause')))
            .annotate({
              description:
                'The status of the send you would like to implement. This can be pause or cancel. To delete a pause or cancel status see DELETE /v3/user/scheduled_sends/{batch_id}',
            }),
        }).annotate({ jsonSchemaExamples: [{ batch_id: 'YOUR_BATCH_ID', status: 'pause' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/scheduled_sends/:batch_id',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the cancel/paused scheduled send information for a specific `batch_id`.**',
      operationId: 'GET_user-scheduled_sends-batch_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { batch_id: 'HkJ5yLYULb7Rj8GKSx7u025ouWVlMgAi', status: 'cancel' },
                    { batch_id: 'IbLdyLYULb7Rj8GKSx7u025ouWVlAiMg', status: 'pause' },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(UserScheduledSendStatusSchema)),
              ),
            },
          },
          description: '',
        },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve scheduled send',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/scheduled_sends/:batch_id',
    describeRoute({
      description:
        '**This endpoint allows you to delete the cancellation/pause of a scheduled send.**\n\nScheduled sends cancelled less than 10 minutes before the scheduled time are not guaranteed to be cancelled.',
      operationId: 'DELETE_user-scheduled_sends-batch_id',
      responses: {
        '204': { description: '' },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a cancellation or pause from a scheduled send',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/scheduled_sends/:batch_id',
    describeRoute({
      description:
        '**This endpoint allows you to update the status of a scheduled send for the given `batch_id`.**\n\nIf you have already set a `cancel` or `pause` status on a scheduled send using the "Cancel or pause a scheduled send" endpoint, you can update it\'s status using this endpoint. Attempting to update a status once it has been set with the "Cancel or pause a scheduled send" endpoint will result in a `400` error.',
      operationId: 'PATCH_user-scheduled_sends-batch_id',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '400': TraitCancelScheduledSendsErrors400Response,
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Update a scheduled send',
      tags: ['Cancel Scheduled Sends'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ batch_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['cancel', 'pause']).annotate({
            description: 'The status you would like the scheduled send to have.',
          }),
        }).annotate({ jsonSchemaExamples: [{ status: 'pause' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/settings/enforced_tls',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current Enforced TLS settings.**\n\nThe Enforced TLS settings specify whether or not the recipient is required to support TLS or have a valid certificate.\n\nIf either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.',
      operationId: 'GET_user-settings-enforced_tls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { require_tls: false, require_valid_cert: false } } },
              schema: resolver(Schema.toStandardSchemaV1(EnforcedTlsRequestResponseSchema)),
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
      summary: 'Retrieve current Enforced TLS settings.',
      tags: ['Settings - Enforced TLS'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/settings/enforced_tls',
    describeRoute({
      description:
        '**This endpoint allows you to update your Enforced TLS settings.**\n\nTo require TLS from recipients, set `require_tls` to `true`. If either `require_tls` or `require_valid_cert` is set to `true`, the recipient must support TLS 1.1 or higher or have a valid certificate. If these conditions are not met, Twilio SendGrid will drop the message and send a block event with “TLS required but not supported” as the description.\n\n> Twilio SendGrid supports TLS 1.1 and higher and does not support older versions of TLS due to security vulnerabilities.',
      operationId: 'PATCH_user-settings-enforced_tls',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { require_tls: true, require_valid_cert: false } } },
              schema: resolver(Schema.toStandardSchemaV1(EnforcedTlsRequestResponseSchema)),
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
      summary: 'Update Enforced TLS settings',
      tags: ['Settings - Enforced TLS'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EnforcedTlsRequestResponseSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/username',
    describeRoute({
      description: '**This endpoint allows you to retrieve your current account username.**',
      operationId: 'GET_user-username',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { user_id: 1, username: 'test_username' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    user_id: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The user ID for your account.',
                    }),
                    username: Schema.String.annotate({ description: 'Your account username.' }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve your username',
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/username',
    describeRoute({
      description: '**This endpoint allows you to update the username for your account.**',
      operationId: 'PUT_user-username',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { username: 'test_username' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    username: Schema.String.annotate({
                      description: 'The current username on file for your account.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update your username',
      tags: ['Users API'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new username you would like to use for your account.',
            }),
          ),
        }).annotate({ jsonSchemaExamples: [{ username: 'test_username' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/event/settings',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
      operationId: 'GET_user-webhooks-event-settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bounce: false,
                    click: true,
                    deferred: false,
                    delivered: false,
                    dropped: true,
                    enabled: false,
                    group_resubscribe: false,
                    group_unsubscribe: false,
                    oauth_client_id: 'est fugiat',
                    oauth_token_url: 'Duis in laborum sunt',
                    open: true,
                    processed: false,
                    spam_report: false,
                    unsubscribe: true,
                    url: 'incididunt reprehenderit',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(EventWebhookResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Event Webhook settings',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/event/settings',
    describeRoute({
      description:
        '**This endpoint allows you to update your current event webhook settings.**\n\nIf an event type is marked as `true`, then the event webhook will include information about that event.\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.',
      operationId: 'PATCH_user-webhooks-event-settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    bounce: true,
                    click: false,
                    deferred: true,
                    delivered: true,
                    dropped: true,
                    enabled: true,
                    group_resubscribe: false,
                    group_unsubscribe: true,
                    oauth_client_id: 'anim sunt',
                    oauth_token_url: 'ex',
                    open: true,
                    processed: true,
                    spam_report: true,
                    unsubscribe: true,
                    url: 'mollit laborum',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(EventWebhookResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Update Event Notification Settings',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventWebhookUpdateOauthRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/event/settings/signed',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve your signed webhook's public key.**\n\nOnce you have enabled signing of the Event Webhook, you will need the public key provided to verify the signatures on requests coming from Twilio SendGrid. You can retrieve the public key from this endpoint at any time.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).",
      operationId: 'GET_user-webhooks-event-settings-signed',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { public_key: 'anim quis in sint' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    public_key: Schema.String.annotate({
                      description:
                        'The public key you can use to verify the Twilio SendGrid signature.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Signed Webhook Public Key',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/event/settings/signed',
    describeRoute({
      description:
        '**This endpoint allows you to enable or disable signing of the Event Webhook.**\n\nThis endpoint takes a single boolean request parameter, `enabled`. You may either enable or disable signing of the Event Webhook using this endpoint. Once enabled, you can retrieve your public key using the `/webhooks/event/settings/signed` endpoint.\n\nFor more information about cryptographically signing the Event Webhook, see [Getting Started with the Event Webhook Security Features](https://sendgrid.com/docs/for-developers/tracking-events/getting-started-event-webhook-security-features).',
      operationId: 'PATCH_user-webhooks-event-settings-signed',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: { response: { value: { public_key: 'voluptate id Excepteur proident' } } },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    public_key: Schema.String.annotate({
                      description:
                        'The public key you can use to verify the Twilio SendGrid signature.',
                    }),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'anim Ut', message: 'mollit consequat dolore commodo' },
                      { message: 'qui' },
                      { message: 'commodo dolor ipsum' },
                      {
                        field: 'quis consectetur eiusmod ullamco laboris',
                        message: 'minim fugiat amet',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          message: Schema.String,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { field: 'in proident', message: 'fugiat' },
                      { field: 'ut', message: 'adipisicing veniam laboris sunt ullamco' },
                      { message: 'id sunt consequat Duis irure' },
                      { field: 'in qui', message: 'nisi' },
                      { message: 'tempor in eiusmod elit' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          message: Schema.String,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    errors: [
                      { message: 'Excepteur culpa esse ea ut' },
                      { message: 'enim Excepteur dolore dolore' },
                      { message: 'dolor occaecat' },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.optionalKey(Schema.NullOr(Schema.String)),
                          message: Schema.String,
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Enable/Disable Signed Webhook',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ enabled: Schema.Boolean }).annotate({
          jsonSchemaExamples: [{ enabled: true }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/webhooks/event/test',
    describeRoute({
      description:
        '**This endpoint allows you to test your event webhook by sending a fake event notification post to the provided URL.**\n\nSendGrid’s Event Webhook will notify a URL of your choice via HTTP POST with information about events that occur as SendGrid processes your email.\n\nCommon uses of this data are to remove unsubscribes, react to spam reports, determine unengaged recipients, identify bounced email addresses, or create advanced analytics of your email program.\n\n>**Tip**: Retry logic for this endpoint differs from other endpoints, which use a rolling 24-hour retry.\n\nIf your web server does not return a 2xx response type, we will retry a POST request until we receive a 2xx response or the maximum time of 10 minutes has expired.',
      operationId: 'POST_user-webhooks-event-test',
      responses: { '204': { description: '' } },
      security: [{ Authorization: [] }],
      summary: 'Test Event Notification Settings',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          oauth_client_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The client ID Twilio SendGrid sends to your OAuth server or service provider to generate an OAuth access token. When passing data in this field, you must also include the oauth_client_secret and oauth_token_url fields.',
            }),
          ),
          oauth_client_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This secret is needed only once to create an access token. SendGrid will store this secret, allowing you to update your Client ID and Token URL without passing the secret to SendGrid again.  When passing data in this field, you must also include the oauth_client_id and oauth_token_url fields.',
            }),
          ),
          oauth_token_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL where Twilio SendGrid sends the Client ID and Client Secret to generate an access token. This should be your OAuth server or service provider.  When passing data in this field, you must also include the oauth_client_id and oauth_client_secret fields.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL where you would like the test notification to be sent.',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              oauth_client_id: 'nisi',
              oauth_client_secret: 'veniam commodo ex sunt',
              oauth_token_url: 'dolor Duis',
              url: 'mollit non ipsum magna',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/settings',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of your current inbound parse settings.**',
      operationId: 'GET_user-webhooks-parse-settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        hostname: 'mail.mydomain.com',
                        send_raw: true,
                        spam_check: true,
                        url: 'http://mydomain.com/parse',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Array(ParseSettingSchema).annotate({
                        description: 'The list of your current inbound parse settings.',
                      }),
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
      summary: 'Retrieve all parse settings',
      tags: ['Webhooks'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/webhooks/parse/settings',
    describeRoute({
      description:
        '**This endpoint allows you to create a new inbound parse setting.**\n\nCreating an Inbound Parse setting requires two pieces of information: a `url` and a `hostname`.\n\nThe `hostname` must correspond to a domain authenticated by Twilio SendGrid on your account. If you need to complete domain authentication, you can use the [Twilio SendGrid App](https://app.sendgrid.com/settings/sender_auth) or the "Authenticate a domain" endpoint. See "[How to Set Up Domain Authentication](https://sendgrid.com/docs/ui/account-and-settings/how-to-set-up-domain-authentication/)" for instructions.\n\nAny email received by the `hostname` will be parsed when you complete this setup. You must also add a Twilio SendGrid MX record to this domain\'s DNS records. See "[Setting up the Inbound Parse Webhook](https://sendgrid.com/docs/for-developers/parsing-email/setting-up-the-inbound-parse-webhook/)" for full instructions.\n\nThe `url` represents a location where the parsed message data will be delivered. Twilio SendGrid will make an HTTP POST request to this `url` with the message data. The `url` must be publicly reachable, and your application must return a `200` status code to signal that the message data has been received.',
      operationId: 'POST_user-webhooks-parse-settings',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    hostname: 'myhostname.com',
                    send_raw: true,
                    spam_check: false,
                    url: 'http://email.myhostname.com',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ParseSettingSchema)),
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
      summary: 'Create a parse setting',
      tags: ['Settings - Inbound Parse'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ParseSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/settings/:hostname',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      operationId: 'GET_user-webhooks-parse-settings-hostname',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    hostname: 'mail.mydomain.com',
                    send_raw: true,
                    spam_check: true,
                    url: 'http://mydomain.com/parse',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ParseSettingSchema)),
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
      summary: 'Retrieve a specific parse setting',
      tags: ['Settings - Inbound Parse'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/webhooks/parse/settings/:hostname',
    describeRoute({
      description:
        '**This endpoint allows you to delete a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      operationId: 'DELETE_user-webhooks-parse-settings-hostname',
      responses: {
        '204': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          },
          description: '',
        },
        '401': TraitGlobalErrors401Response,
        '403': TraitGlobalErrors403Response,
        '404': TraitGlobalErrors404Response,
        '500': TraitGlobalErrors500Response,
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a parse setting',
      tags: ['Settings - Inbound Parse'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/webhooks/parse/settings/:hostname',
    describeRoute({
      description:
        '**This endpoint allows you to update a specific inbound parse setting by hostname.**\n\nYou can retrieve all your Inbound Parse settings and their associated host names with the "Retrieve all parse settings" endpoint.',
      operationId: 'PATCH_user-webhooks-parse-settings-hostname',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    hostname: 'mail.mydomain.com',
                    send_raw: true,
                    spam_check: true,
                    url: 'http://mydomain.com/parse',
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ParseSettingSchema)),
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
      summary: 'Update a parse setting',
      tags: ['Settings - Inbound Parse'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ hostname: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ParseSettingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/webhooks/parse/stats',
    describeRoute({
      description:
        "**This endpoint allows you to retrieve the statistics for your Parse Webhook useage.**\n\nSendGrid's Inbound Parse Webhook allows you to parse the contents and attachments of incomming emails. The Parse API can then POST the parsed emails to a URL that you specify. The Inbound Parse Webhook cannot parse messages greater than 30MB in size, including all attachments.\n\nThere are a number of pre-made integrations for the SendGrid Parse Webhook which make processing events easy. You can find these integrations in the [Library Index](https://sendgrid.com/docs/Integrate/libraries.html#-Webhook-Libraries).",
      operationId: 'GET_user-webhooks-parse-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { date: '2015-10-11', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-12', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-13', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-14', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-15', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-16', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-17', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-18', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-19', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-20', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-21', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-22', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-23', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-24', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-25', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-26', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-27', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-28', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-29', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-30', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-10-31', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-01', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-02', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-03', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-04', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-05', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-06', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-07', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-08', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-09', stats: [{ metrics: { received: 0 } }] },
                    { date: '2015-11-10', stats: [{ metrics: { received: 0 } }] },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      date: Schema.String.annotate({
                        description: 'The date that the stats were collected.',
                      }),
                      stats: Schema.Array(
                        Schema.Struct({
                          metrics: Schema.optionalKey(
                            Schema.Struct({
                              received: Schema.Number.annotate({
                                description:
                                  'The number of emails received and parsed by the Parse Webhook.',
                              }),
                            }),
                          ),
                        }),
                      ).annotate({ description: 'The Parse Webhook usage statistics.' }),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieves Inbound Parse Webhook statistics.',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(Schema.String),
          offset: Schema.optionalKey(Schema.String),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
          start_date: Schema.String,
          end_date: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('The day the request is made.')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
