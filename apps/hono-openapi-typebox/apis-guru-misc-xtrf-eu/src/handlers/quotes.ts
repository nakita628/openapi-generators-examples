import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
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
      toStandardSchemaV1(
        Type.Object({
          updatedSince: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
              schema: resolver(toStandardSchemaV1(QuoteDTOv1Schema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns quote details.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.String()) }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns custom fields of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(CustomFieldsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates custom fields of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(CustomFieldsDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(QuoteDatesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dates of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(FinanceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns finance of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(PayableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a payable.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(PayableCreateDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(PayableDTOSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          payableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PayableDTOSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          payableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(ReceivableDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Adds a receivable.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(ReceivableCreateDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(ReceivableDTOSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          receivableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReceivableDTOSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          quoteId: Type.String(),
          receivableId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
              schema: resolver(toStandardSchemaV1(InstructionsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns instructions of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(InstructionsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Updates instructions of a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(InstructionsDTOSchema)),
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
              schema: resolver(toStandardSchemaV1(CommonLanguageCombinationDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new language combination for a given quote without creating a task.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(CommonLanguageCombinationDTOSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(TaskDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new task for a given quote.',
      tags: ['Quotes (Classic)'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ quoteId: Type.String() }))),
    validator('json', toStandardSchemaV1(TaskDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
