import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/creditcontrol/accounts',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          creditLimit: z.string().default('500'),
          description: z.string().default('example'),
          document: z.string().default('99999999999'),
          documentType: z.string().default('CPF'),
          email: z.string().default('email@domain.com'),
          tolerance: z.string().default('1'),
        })
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:accountId',
    sValidator('param', z.object({ accountId: z.string().default('insert identifier here') })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          creditLimit: z
            .int()
            .default(100)
            .meta({
              description:
                "If the user don't set a credit limit, the system will define 100 for default",
            })
            .exactOptional(),
          document: z.string().default('00221292404').exactOptional(),
          email: z.string().default('email@email.com'),
          id: z.string().default('teste'),
        })
        .meta({ examples: [{ creditLimit: 'number', email: 'email' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          description: z.string().default('example'),
          email: z.string().default('email@domain.com'),
        })
        .meta({ examples: [{ description: 'string', email: 'email' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          document: z.string().default('99999999999').exactOptional(),
          documentType: z.string().default('CPF').exactOptional(),
          email: z.string().default('email@domain.com').exactOptional(),
        })
        .meta({
          examples: [{ document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' }],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ value: z.int().default(500) }).meta({ examples: [{ value: 10000 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/holders',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          claims: z
            .object({ email: z.string().default('email@domain.com') })
            .meta({ examples: [{ email: 'USER-EMAIL' }] }),
        })
        .meta({ examples: [{ claims: { email: 'USER-EMAIL' } }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        holderId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        invoiceId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        invoiceId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'query',
      z.object({ friendlyId: z.string().default('insert identifier here').exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          observation: z.string().default('example'),
          paymentLink: z.string().default('example'),
          status: z
            .string()
            .default('Paid')
            .meta({
              description:
                "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
            }),
        })
        .meta({
          examples: [
            {
              observation: 'string (optional)',
              paymentLink: 'string (URL) (optional)',
              status: 'string',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        invoiceId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('isert indentifier here'),
        invoiceId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ value: z.string().default('example') })
        .meta({ examples: [{ value: 'number (FULL invoice value [deprecated])' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    sValidator('param', z.object({ creditAccountId: z.string(), invoiceId: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ dueDays: z.string() }).meta({ examples: [{ dueDays: 'number (integer)' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/statements',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert example here'),
        statementId: z.string().default('insert example here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ value: z.string().default('-490.0') }).meta({ examples: [{ value: '-number' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z.object({ value: z.number().default(0.2) }).meta({ examples: [{ value: 0.2 }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    sValidator(
      'param',
      z.object({ creditAccountId: z.string().default('insert identifier here') }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          expirationDate: z
            .string()
            .default('1')
            .meta({
              description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
            }),
          installments: z.string().default('1'),
          settle: z.boolean().default(false),
          value: z.string().default('490.0'),
        })
        .meta({
          examples: [
            {
              expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              installments: 'integer (optional default is 1)',
              settle: false,
              value: 'decimal (required)',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          expirationDate: z
            .string()
            .default('1')
            .meta({
              description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
            }),
          installments: z.string().default('1'),
          settle: z.boolean().default(false),
          value: z.string().default('20.0'),
        })
        .meta({
          examples: [
            {
              expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              installments: 'integer (optional default is 1)',
              settle: false,
              value: 'decimal (required)',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ value: z.string().default('20') })
        .meta({ examples: [{ value: 'decimal (required)' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    sValidator(
      'param',
      z.object({
        creditAccountId: z.string().default('insert identifier here'),
        transactionId: z.string().default('insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({ value: z.string().default('490.0') })
        .meta({ examples: [{ value: 'decimal (required)' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/invoices',
    sValidator(
      'query',
      z.object({
        from: z.string().default('').exactOptional(),
        to: z.string().default('').exactOptional(),
        createdDateFrom: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        createdDateTo: z
          .string()
          .meta({ examples: [''] })
          .exactOptional(),
        value: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(101.22)
          .exactOptional(),
        status: z.string().default('Paid').exactOptional(),
        friendlyId: z.string().default('insert identifier here').exactOptional(),
        creditAccountId: z.string().default('B75F0').exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/storeconfig',
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/storeconfig',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          automaticCheckingAccountCreationEnabled: z.boolean().default(false),
          dailyInterestRate: z.string().default('0.6'),
          defaultCreditValue: z.string().default('150.0'),
          invoicePostponementLimit: z.string().default('2'),
          maxPostponementDays: z.string().default('3'),
          maxPreAuthorizationGrowthRate: z.string().default('0.1'),
          myCreditsEnabled: z.boolean().default(true),
          notificationsSettings: z
            .object({
              daysAfter: z
                .array(
                  z.object({ days: z.int().default(0), timeOfDay: z.string().default('12:00:00') }),
                )
                .exactOptional(),
              daysPrior: z
                .array(
                  z.object({ days: z.int().default(1), timeOfDay: z.string().default('16:00:00') }),
                )
                .exactOptional(),
            })
            .exactOptional(),
          postponementEnabled: z.boolean().default(false),
          taxRate: z.string().default('0.4'),
          toleranceEnabled: z.boolean().default(true),
        })
        .meta({
          examples: [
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
    (c) => { throw new Error('Not implemented') },
  )
