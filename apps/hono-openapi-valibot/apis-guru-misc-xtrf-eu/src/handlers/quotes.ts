import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  CommonLanguageCombinationDTOSchema,
  CustomFieldsDTOSchema,
  FinanceDTOSchema,
  InstructionsDTOSchema,
  PayableCreateDTOSchema,
  PayableDTOSchema,
  QuoteDTOv1Schema,
  QuoteDatesDTOSchema,
  ReceivableCreateDTOSchema,
  ReceivableDTOSchema,
  TaskDTOSchema,
} from '../components'

export const quotesHandler = new Hono()
  .get(
    '/quotes/ids',
    describeRoute({
      description: "Returns quotes' internal identifiers.",
      operationId: 'getAllIds_7',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/getIds.json#responseBody',
                },
              },
              schema: resolver(
                v.array(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                ),
              ),
            },
          },
          description: 'Success',
        },
      },
      summary: "Returns quotes' internal identifiers.",
      tags: ['Quotes (Classic)'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId',
    describeRoute({
      description:
        'Returns quote details. If the specified quote ID refers to Smart Quote, 400 Bad Request is returned instead.',
      operationId: 'getById_8',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/getById.json#responseBody',
                },
              },
              schema: resolver(QuoteDTOv1Schema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns quote details.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('query', v.partial(v.object({ embed: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId',
    describeRoute({
      description: 'Removes a quote.',
      operationId: 'delete_13',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/confirmation/send',
    describeRoute({
      description:
        'Sends a quote for customer confirmation. Quote status is changed to SENT and a document is sent to the customer.',
      operationId: 'send_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Sends a quote for customer confirmation.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/customFields',
    describeRoute({
      description: 'Returns custom fields of a given quote.',
      operationId: 'getCustomFields_6',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/getCustomFields.json#responseBody',
                },
              },
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/customFields',
    describeRoute({
      description: 'Updates custom fields of a given quote.',
      operationId: 'updateCustomFields_4',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/updateCustomFields.json#responseBody',
                },
              },
              schema: resolver(CustomFieldsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('json', CustomFieldsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/dates',
    describeRoute({
      description: 'Returns dates of a given quote.',
      operationId: 'getDates_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/getDates.json#responseBody',
                },
              },
              schema: resolver(QuoteDatesDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dates of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/finance',
    describeRoute({
      description: 'Returns finance of a given quote.',
      operationId: 'getFinance_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/getFinance.json#responseBody',
                },
              },
              schema: resolver(FinanceDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns finance of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/payables',
    describeRoute({
      description: 'Adds a payable.',
      operationId: 'createPayable_1',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/createCATPayable.json#responseBody',
                },
              },
              schema: resolver(PayableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a payable.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('json', PayableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/payables/:payableId',
    describeRoute({
      description: 'Updates a payable.',
      operationId: 'updatePayable_1',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/updatePayable.json#responseBody',
                },
              },
              schema: resolver(PayableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a payable.',
      tags: ['Quotes (Classic)'],
    }),
    validator(
      'param',
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', PayableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/payables/:payableId',
    describeRoute({
      description: 'Deletes a payable.',
      operationId: 'deletePayable_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a payable.',
      tags: ['Quotes (Classic)'],
    }),
    validator(
      'param',
      v.object({
        quoteId: v.string(),
        payableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/finance/receivables',
    describeRoute({
      description: 'Adds a receivable.',
      operationId: 'createReceivable_1',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/createReceivable.json#responseBody',
                },
              },
              schema: resolver(ReceivableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a receivable.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('json', ReceivableCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Updates a receivable.',
      operationId: 'updateReceivable_1',
      responses: {
        default: {
          content: {
            'application/json': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/updateReceivable.json#responseBody',
                },
              },
              schema: resolver(ReceivableDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates a receivable.',
      tags: ['Quotes (Classic)'],
    }),
    validator(
      'param',
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    validator('json', ReceivableDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quotes/:quoteId/finance/receivables/:receivableId',
    describeRoute({
      description: 'Deletes a receivable.',
      operationId: 'deleteReceivable_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Deletes a receivable.',
      tags: ['Quotes (Classic)'],
    }),
    validator(
      'param',
      v.object({
        quoteId: v.string(),
        receivableId: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quotes/:quoteId/instructions',
    describeRoute({
      description: 'Returns instructions of a given quote.',
      operationId: 'getInstructions_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/getInstructions.json#responseBody',
                },
              },
              schema: resolver(InstructionsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns instructions of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quotes/:quoteId/instructions',
    describeRoute({
      description: 'Updates instructions of a given quote.',
      operationId: 'updateInstructions_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/updateInstructions.json#responseBody',
                },
              },
              schema: resolver(InstructionsDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates instructions of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('json', InstructionsDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/languageCombinations',
    describeRoute({
      description: 'Creates a new language combination for a given quote without creating a task.',
      operationId: 'createLanguageCombination_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/v1/quotes/createLanguageCombination.json#responseBody',
                },
              },
              schema: resolver(CommonLanguageCombinationDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new language combination for a given quote without creating a task.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('json', CommonLanguageCombinationDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/start',
    describeRoute({
      description: 'Starts a quote.',
      operationId: 'start',
      responses: { '204': { description: 'Success' } },
      summary: 'Starts a quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quotes/:quoteId/tasks',
    describeRoute({
      description:
        'Creates a new task for a given quote. Required fields are presented in the example.',
      operationId: 'createTask_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value: '/home-api/assets/examples/v1/quotes/createTask.json#responseBody',
                },
              },
              schema: resolver(TaskDTOSchema),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new task for a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', v.object({ quoteId: v.string() })),
    validator('json', TaskDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
