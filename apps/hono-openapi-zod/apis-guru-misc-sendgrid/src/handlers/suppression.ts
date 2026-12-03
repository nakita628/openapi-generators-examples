import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BlocksResponseSchema,
  BounceResponseSchema,
  GlobalErrorResponseSchemaSchema,
  InvalidEmailSchema,
  SpamReportsResponseSchema,
} from '../components'

export const suppressionHandler = new Hono()
  .get(
    '/suppression/blocks',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all email addresses that are currently on your blocks list.**',
      operationId: 'GET_suppression-blocks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created: 1443651154,
                      email: 'example@example.com',
                      reason:
                        'error dialing remote address: dial tcp 10.57.152.165:25: no route to host',
                      status: '4.0.0',
                    },
                    {
                      created: 1443651155,
                      email: 'example1@example.com',
                      reason: 'unable to resolve MX record for example.com: servfail',
                      status: '4.0.0',
                    },
                  ],
                },
              },
              schema: resolver(BlocksResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all blocks',
      tags: ['Blocks API'],
    }),
    validator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/blocks',
    describeRoute({
      description:
        '**This endpoint allows you to delete all email addresses on your blocks list.**\n\nThere are two options for deleting blocked emails: \n\n1. You can delete all blocked emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of blocked emails by specifying the email addresses in the `emails` array of the request body.',
      operationId: 'DELETE_suppression-blocks',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete blocks',
      tags: ['Blocks API'],
    }),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          delete_all: z
            .boolean()
            .meta({ description: 'Indicates if you want to delete all blocked email addresses.' })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({ description: 'The specific blocked email addresses that you want to delete.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/blocks/:email',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a specific email address from your blocks list.**',
      operationId: 'GET_suppression-blocks-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created: 1443651154,
                      email: 'example@example.com',
                      reason:
                        'error dialing remote address: dial tcp 10.57.152.165:25: no route to host',
                      status: '4.0.0',
                    },
                  ],
                },
              },
              schema: resolver(BlocksResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific block',
      tags: ['Blocks API'],
    }),
    validator('param', z.object({ email: z.email() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/blocks/:email',
    describeRoute({
      description:
        '**This endpoint allows you to delete a specific email address from your blocks list.**',
      operationId: 'DELETE_suppression-blocks-email',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a specific block',
      tags: ['Blocks API'],
    }),
    validator('param', z.object({ email: z.email() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/bounces',
    describeRoute({
      description: '**This endpoint allows you to retrieve all of your bounces.**',
      operationId: 'GET_suppression-bounces',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created: 1250337600,
                      email: 'example@example.com',
                      reason:
                        "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
                      status: '5.1.1',
                    },
                    {
                      created: 1250337600,
                      email: 'example@example.com',
                      reason:
                        '550 5.1.1 <testemail2@testing.com>: Recipient address rejected: User unknown in virtual alias table ',
                      status: '5.1.1',
                    },
                  ],
                },
              },
              schema: resolver(z.array(BounceResponseSchema)),
            },
          },
          description: '',
        },
        '401': {
          content: { 'application/json': { schema: resolver(GlobalErrorResponseSchemaSchema) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all bounces',
      tags: ['Bounces API'],
    }),
    validator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/bounces',
    describeRoute({
      description:
        '**This endpoint allows you to delete all emails on your bounces list.**\n\nThere are two options for deleting bounced emails: \n\n1. You can delete all bounced emails by setting `delete_all` to `true` in the request body. \n2. You can delete a selection of bounced emails by specifying the email addresses in the `emails` array of the request body.',
      operationId: 'DELETE_suppression-bounces',
      responses: {
        '204': { content: { 'application/json': { schema: { nullable: true } } }, description: '' },
        '401': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: null, message: 'authorization required' }] },
                },
              },
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete bounces',
      tags: ['Bounces API'],
    }),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example@example.com', 'example2@example.com'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/bounces/:email',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific bounce by email address.**',
      operationId: 'GET_suppression-bounces-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created: 1443651125,
                      email: 'bounce1@test.com',
                      reason:
                        "550 5.1.1 The email account that you tried to reach does not exist. Please try double-checking the recipient's email address for typos or unnecessary spaces. Learn more at  https://support.google.com/mail/answer/6596 o186si2389584ioe.63 - gsmtp ",
                      status: '5.1.1',
                    },
                  ],
                },
              },
              schema: resolver(z.array(BounceResponseSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a Bounce',
      tags: ['Bounces API'],
    }),
    validator('param', z.object({ email: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/bounces/:email',
    describeRoute({
      description: '**This endpoint allows you to remove an email address from your bounce list.**',
      operationId: 'DELETE_suppression-bounces-email',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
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
              schema: resolver(GlobalErrorResponseSchemaSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a bounce',
      tags: ['Bounces API'],
    }),
    validator('param', z.object({ email: z.string() })),
    validator('query', z.object({ email_address: z.email() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator('json', z.any().nullable()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/invalid_emails',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all invalid email addresses.**',
      operationId: 'GET_suppression-invalid_emails',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created: 1449953655,
                      email: 'user1@example.com',
                      reason: 'Mail domain mentioned in email address is unknown',
                    },
                    {
                      created: 1449939373,
                      email: 'user2@example.com',
                      reason: 'Mail domain mentioned in email address is unknown',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(InvalidEmailSchema)
                  .meta({ description: 'The list of invalid email addresses.' }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all invalid emails',
      tags: ['Invalid Emails API'],
    }),
    validator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/invalid_emails',
    describeRoute({
      description:
        '**This endpoint allows you to remove email addresses from your invalid email address list.**\n\nThere are two options for deleting invalid email addresses: \n\n1) You can delete all invalid email addresses by setting `delete_all` to true in the request body.\n2) You can delete some invalid email addresses by specifying certain addresses in an array in the request body.',
      operationId: 'DELETE_suppression-invalid_emails',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete invalid emails',
      tags: ['Invalid Emails API'],
    }),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to remove all email address from the invalid emails list.',
            })
            .exactOptional(),
          emails: z
            .array(z.email())
            .meta({ description: 'The list of specific email addresses that you want to remove.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/invalid_emails/:email',
    describeRoute({
      description: '**This endpoint allows you to retrieve a specific invalid email addresses.**',
      operationId: 'GET_suppression-invalid_emails-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      created: 1454433146,
                      email: 'test1@example.com',
                      reason: 'Mail domain mentioned in email address is unknown',
                    },
                  ],
                },
              },
              schema: resolver(
                z
                  .array(InvalidEmailSchema)
                  .min(0)
                  .max(1)
                  .meta({ description: 'A specific invalid email.' }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific invalid email',
      tags: ['Invalid Emails API'],
    }),
    validator('param', z.object({ email: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/invalid_emails/:email',
    describeRoute({
      description:
        '**This endpoint allows you to remove a specific email address from the invalid email address list.**',
      operationId: 'DELETE_suppression-invalid_emails-email',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a specific invalid email',
      tags: ['Invalid Emails API'],
    }),
    validator('param', z.object({ email: z.string() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/spam_reports',
    describeRoute({
      description: '**This endpoint allows you to retrieve all spam reports.**',
      operationId: 'GET_suppression-spam_reports',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { created: 1443651141, email: 'user1@example.com', ip: '10.63.202.100' },
                    { created: 1443651154, email: 'user2@example.com', ip: '10.63.202.100' },
                  ],
                },
              },
              schema: resolver(SpamReportsResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all spam reports',
      tags: ['Spam Reports API'],
    }),
    validator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/spam_reports',
    describeRoute({
      description:
        '**This endpoint allows you to delete your spam reports.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.\n\nThere are two options for deleting spam reports: \n\n1. You can delete all spam reports by setting the `delete_all` field to `true` in the request body.\n2. You can delete a list of select spam reports by specifying the email addresses in the `emails` array of the request body.',
      operationId: 'DELETE_suppression-spam_reports',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete spam reports',
      tags: ['Spam Reports API'],
    }),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to delete all email addresses on the spam report list.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'A list of specific email addresses that you want to remove from the spam report list.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/spam_reports/:email',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a specific spam report by email address.**',
      operationId: 'GET_suppression-spam_reports-email',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [{ created: 1454433146, email: 'test1@example.com', ip: '10.89.32.5' }],
                },
              },
              schema: resolver(SpamReportsResponseSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve a specific spam report',
      tags: ['Spam Reports API'],
    }),
    validator('param', z.object({ email: z.email() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/suppression/spam_reports/:email',
    describeRoute({
      description:
        '**This endpoint allows you to delete a specific spam report by email address.**\n\nDeleting a spam report will remove the suppression, meaning email will once again be sent to the previously suppressed address. This should be avoided unless a recipient indicates they wish to receive email from you again. You can use our [bypass filters](https://sendgrid.com/docs/ui/sending-email/index-suppressions/#bypass-suppressions) to deliver messages to otherwise suppressed addresses when exceptions are required.',
      operationId: 'DELETE_suppression-spam_reports-email',
      responses: {
        '204': {
          content: { 'application/json': { schema: resolver(z.object({})) } },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Delete a specific spam report',
      tags: ['Spam Reports API'],
    }),
    validator('param', z.object({ email: z.email() })),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/suppression/unsubscribes',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all email address that are globally suppressed.**',
      operationId: 'GET_suppression-unsubscribes',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    { created: 1443651141, email: 'user1@example.com' },
                    { created: 1443651154, email: 'user2@example.com' },
                  ],
                },
              },
              schema: resolver(
                z.array(
                  z.object({
                    created: z
                      .int()
                      .meta({
                        description:
                          'A Unix timestamp indicating when the recipient was added to the global suppression list.',
                      }),
                    email: z
                      .email()
                      .meta({
                        description:
                          'The email address of the recipient who is globally suppressed.',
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
      summary: 'Retrieve all global suppressions',
      tags: ['Suppressions - Global Suppressions'],
    }),
    validator(
      'query',
      z.object({
        start_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        end_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
