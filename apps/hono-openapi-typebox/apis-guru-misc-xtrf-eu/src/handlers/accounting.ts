import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CustomerInvoiceCreateResultDTOSchema,
  CustomerInvoiceDTOSchema,
  CustomerInvoiceDatesDTOSchema,
  PaymentDTOSchema,
  PaymentTermsDTOSchema,
  ProviderInvoiceCreateDTOSchema,
  ProviderInvoiceCreateResultDTOSchema,
  ProviderInvoiceDTOSchema,
  SendRemindersResponseDTOSchema,
  StatusRequestDTOSchema,
  UrlResultDTOSchema,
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

export const accountingHandler = new Hono()
  .get(
    '/accounting/customers/invoices',
    describeRoute({
      description:
        'Lists all client invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      operationId: 'getAll',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getAll.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(CustomerInvoiceDTOSchema))),
            },
          },
          description: 'client invoices',
        },
      },
      summary:
        'Lists all client invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      tags: ['Client Invoices'],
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
  .post(
    '/accounting/customers/invoices',
    describeRoute({
      description:
        'Creates a new invoice from tasks. Tasks are grouped by client and currency, therefore multiple invoices can be created.If any of the tasks cannot be invoiced (ie. it is already invoiced, not invoiceable, not associated with a project) then an error is reported.',
      operationId: 'create_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/createMultipleFromTasks.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerInvoiceCreateResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new invoice.',
      tags: ['Client Invoices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounting/customers/invoices/documents',
    describeRoute({
      description: "Generates client invoices' documents.",
      operationId: 'downloadDocuments',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/downloadDocuments.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(UrlResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: "Generates client invoices' documents.",
      tags: ['Client Invoices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/ids',
    describeRoute({
      description: "Returns client invoices' internal identifiers.",
      operationId: 'getAllIds',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
            },
          },
          description: "client invoices' internal identifiers",
        },
      },
      summary: "Returns client invoices' internal identifiers.",
      tags: ['Client Invoices'],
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
  .post(
    '/accounting/customers/invoices/sendReminders',
    describeRoute({
      description: 'Sends reminders. Returns number of sent e-mails.',
      operationId: 'sendReminders',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/sendReminders.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(SendRemindersResponseDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Sends reminders. Returns number of sent e-mails.',
      tags: ['Client Invoices'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/customers/invoices/:invoiceId',
    describeRoute({
      description: 'Returns client invoice details.',
      operationId: 'getById',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerInvoiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns client invoice details.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    validator('query', toStandardSchemaV1(Type.Object({ embed: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/customers/invoices/:invoiceId',
    describeRoute({
      description: 'Removes a client invoice.',
      operationId: 'delete_1',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a client invoice.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/dates',
    describeRoute({
      description: 'Returns dates of a given client invoice.',
      operationId: 'getDates',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getDates.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerInvoiceDatesDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns dates of a given client invoice.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/document',
    describeRoute({
      description: 'Generates client invoice document (PDF).',
      operationId: 'getDocument',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getDocument.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(UrlResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Generates client invoice document (PDF).',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/duplicate',
    describeRoute({
      description: 'Duplicate client invoice.',
      operationId: 'duplicate',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/duplicate.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerInvoiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Duplicate client invoice.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/duplicate/proForma',
    describeRoute({
      description: 'Duplicate client invoice as pro forma.',
      operationId: 'duplicateAsProForma',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/duplicateAsProForma.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(CustomerInvoiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Duplicate client invoice as pro forma.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/paymentTerms',
    describeRoute({
      description: 'Returns payment terms of a given client invoice.',
      operationId: 'getPaymentTerms',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getPaymentTerms.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(PaymentTermsDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns payment terms of a given client invoice.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/payments',
    describeRoute({
      description: 'Returns all payments for the client invoice.',
      operationId: 'getPayments',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/customers/invoices/getPayments.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentDTOSchema))),
            },
          },
          description: "client invoice's payments",
        },
      },
      summary: 'Returns all payments for the client invoice.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/payments',
    describeRoute({
      description:
        'Adds a new payment to the client invoice. The invoice payment status (Not Paid, Partially Paid, Fully Paid) is automatically recalculated.',
      operationId: 'createPayment',
      responses: { '204': { description: 'Success' } },
      summary:
        'Adds a new payment to the client invoice. The invoice payment status (Not Paid, Partially Paid, Fully Paid) is automatically recalculated.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/customers/invoices/:invoiceId/sendReminder',
    describeRoute({
      description: 'Sends reminder.',
      operationId: 'sendReminder',
      responses: { '204': { description: 'Success' } },
      summary: 'Sends reminder.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
  .delete(
    '/accounting/customers/payments/:paymentId',
    describeRoute({
      description: 'Removes a customer payment.',
      operationId: 'delete_2',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a customer payment.',
      tags: ['Client Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentId: Codec(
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
    '/accounting/providers/invoices',
    describeRoute({
      description:
        'Lists all vendor invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      operationId: 'getAll_2',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/providers/invoices/getAll.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(ProviderInvoiceDTOSchema))),
            },
          },
          description: 'vendor invoices',
        },
      },
      summary:
        'Lists all vendor invoices in all statuses (including not ready and drafts) that have been updated since a specific date.',
      tags: ['Vendor Invoices'],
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
  .post(
    '/accounting/providers/invoices',
    describeRoute({
      description:
        'Creates a new invoice from jobs. Jobs are grouped by provider and currency, therefore multiple invoices can be created.If any of the jobs cannot be invoiced (ie. it is already invoiced) then an error is reported.',
      operationId: 'create_4',
      responses: {
        '200': {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/providers/invoices/createSingleFromJobs.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProviderInvoiceCreateResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Creates a new invoice.',
      tags: ['Vendor Invoices'],
    }),
    validator('json', toStandardSchemaV1(ProviderInvoiceCreateDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounting/providers/invoices/ids',
    describeRoute({
      description: "Returns vendor invoices' internal identifiers.",
      operationId: 'getAllIds_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/providers/invoices/getIds.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(Type.Integer()))),
            },
          },
          description: "vendor invoices' internal identifiers",
        },
      },
      summary: "Returns vendor invoices' internal identifiers.",
      tags: ['Vendor Invoices'],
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
    '/accounting/providers/invoices/:invoiceId',
    describeRoute({
      description: 'Returns provider invoice details.',
      operationId: 'getById_3',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/providers/invoices/getById.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(ProviderInvoiceDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns provider invoice details.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
  .delete(
    '/accounting/providers/invoices/:invoiceId',
    describeRoute({
      description: 'Removes a provider invoice.',
      operationId: 'delete_6',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a provider invoice.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/providers/invoices/:invoiceId/document',
    describeRoute({
      description: 'Generates provider invoice document (PDF).',
      operationId: 'getDocument_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/providers/invoices/getDocument.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(UrlResultDTOSchema)),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Generates provider invoice document (PDF).',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/providers/invoices/:invoiceId/payments',
    describeRoute({
      description: 'Returns all payments for the vendor invoice.',
      operationId: 'getPayments_1',
      responses: {
        default: {
          content: {
            'application/vnd.xtrf-v1+json;charset=UTF-8': {
              examples: {
                ref: {
                  description: 'ref',
                  value:
                    '/home-api/assets/examples/accounting/providers/invoices/getPayments.json#responseBody',
                },
              },
              schema: resolver(toStandardSchemaV1(Type.Array(PaymentDTOSchema))),
            },
          },
          description: "vendor invoice's payments",
        },
      },
      summary: 'Returns all payments for the vendor invoice.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/providers/invoices/:invoiceId/payments',
    describeRoute({
      description:
        'Creates a new payment on the vendor account and assigns the payment to the invoice.',
      operationId: 'createPayment_1',
      responses: { '204': { description: 'Success' } },
      summary:
        'Creates a new payment on the vendor account and assigns the payment to the invoice.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/providers/invoices/:invoiceId/send',
    describeRoute({
      description: 'Sends a provider invoice.',
      operationId: 'send',
      responses: { '204': { description: 'Success' } },
      summary: 'Sends a provider invoice.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    '/accounting/providers/invoices/:invoiceId/status',
    describeRoute({
      description: 'Changes invoice status to given status.',
      operationId: 'setStatus',
      responses: { '204': { description: 'Success' } },
      summary: 'Changes invoice status to given status.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          invoiceId: Codec(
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
    validator('json', toStandardSchemaV1(StatusRequestDTOSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounting/providers/payments/:paymentId',
    describeRoute({
      description: 'Removes a provider payment.',
      operationId: 'delete_7',
      responses: { '204': { description: 'Success' } },
      summary: 'Removes a provider payment.',
      tags: ['Vendor Invoices'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          paymentId: Codec(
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
