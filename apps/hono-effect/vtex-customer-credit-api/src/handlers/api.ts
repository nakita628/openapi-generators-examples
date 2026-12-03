import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/creditcontrol/accounts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditLimit: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('500'))),
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
          document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('99999999999'))),
          documentType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPF'))),
          email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
          tolerance: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
        }).annotate({
          jsonSchemaExamples: [
            {
              creditLimit: 'number',
              description: 'description',
              document: 'number',
              documentType: 'CPF ou CNPJ ou Other',
              email: 'email',
              tolerance: '1 is 100%',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:accountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditLimit: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
            .annotate({
              description:
                "If the user don't set a credit limit, the system will define 100 for default",
            }),
          document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('00221292404'))),
          email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@email.com'))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('teste'))),
        }).annotate({ jsonSchemaExamples: [{ creditLimit: 'number', email: 'email' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
          email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
        }).annotate({ jsonSchemaExamples: [{ description: 'string', email: 'email' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          document: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('99999999999'))),
          documentType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('CPF'))),
          email: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('email@domain.com'))),
        }).annotate({
          jsonSchemaExamples: [
            { document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(500)),
          ),
        }).annotate({ jsonSchemaExamples: [{ value: 10000 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/holders',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          claims: Schema.Struct({
            email: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('email@domain.com')),
            ),
          }).annotate({ jsonSchemaExamples: [{ email: 'USER-EMAIL' }] }),
        }).annotate({ jsonSchemaExamples: [{ claims: { email: 'USER-EMAIL' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          holderId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          invoiceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          invoiceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendlyId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          observation: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
          paymentLink: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
          status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Paid'))).annotate({
            description:
              "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
          }),
        }).annotate({
          jsonSchemaExamples: [
            {
              observation: 'string (optional)',
              paymentLink: 'string (URL) (optional)',
              status: 'string',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          invoiceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('isert indentifier here')),
          ),
          invoiceId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('example'))),
        }).annotate({
          jsonSchemaExamples: [{ value: 'number (FULL invoice value [deprecated])' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ creditAccountId: Schema.String, invoiceId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ dueDays: Schema.String }).annotate({
          jsonSchemaExamples: [{ dueDays: 'number (integer)' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/statements',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
          ),
          statementId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert example here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-490.0'))),
        }).annotate({ jsonSchemaExamples: [{ value: '-number' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0.2))),
        }).annotate({ jsonSchemaExamples: [{ value: 0.2 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expirationDate: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({
            description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
          }),
          installments: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          settle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('490.0'))),
        }).annotate({
          jsonSchemaExamples: [
            {
              expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              installments: 'integer (optional default is 1)',
              settle: false,
              value: 'decimal (required)',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          transactionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expirationDate: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('1')),
          ).annotate({
            description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
          }),
          installments: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('1'))),
          settle: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20.0'))),
        }).annotate({
          jsonSchemaExamples: [
            {
              expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              installments: 'integer (optional default is 1)',
              settle: false,
              value: 'decimal (required)',
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          transactionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          transactionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
        }).annotate({ jsonSchemaExamples: [{ value: 'decimal (required)' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          transactionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('490.0'))),
        }).annotate({ jsonSchemaExamples: [{ value: 'decimal (required)' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/invoices',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          to: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          createdDateFrom: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          createdDateTo: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
          value: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(101.22))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Paid'))),
          friendlyId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('insert identifier here')),
          ),
          creditAccountId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('B75F0')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/storeconfig',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/storeconfig',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          automaticCheckingAccountCreationEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          dailyInterestRate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0.6'))),
          defaultCreditValue: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('150.0')),
          ),
          invoicePostponementLimit: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('2')),
          ),
          maxPostponementDays: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('3'))),
          maxPreAuthorizationGrowthRate: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('0.1')),
          ),
          myCreditsEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          notificationsSettings: Schema.Struct({
            daysAfter: Schema.Array(
              Schema.Struct({
                days: Schema.Number.check(Schema.isInt()).pipe(
                  Schema.withDecodingDefault(Effect.succeed(0)),
                ),
                timeOfDay: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('12:00:00')),
                ),
              }),
            ),
            daysPrior: Schema.Array(
              Schema.Struct({
                days: Schema.Number.check(Schema.isInt()).pipe(
                  Schema.withDecodingDefault(Effect.succeed(1)),
                ),
                timeOfDay: Schema.String.pipe(
                  Schema.withDecodingDefault(Effect.succeed('16:00:00')),
                ),
              }),
            ),
          }),
          postponementEnabled: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          taxRate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0.4'))),
          toleranceEnabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }).annotate({
          jsonSchemaExamples: [
            {
              automaticCheckingAccountCreationEnabled: false,
              dailyInterestRate: 'number(percent 0.1=10%) (float)',
              defaultCreditValue: 'number (decimal)',
              invoicePostponementLimit: 'number (int)',
              maxPostponementDays: 'number (int',
              maxPreAuthorizationGrowthRate: 'number (percent 0.1=10%) (float)',
              myCreditsEnabled: false,
              postponementEnabled: false,
              taxRate: 'number(percent 0.1=10%) (float)',
              toleranceEnabled: false,
            },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
