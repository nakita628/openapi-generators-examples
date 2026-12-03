import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/creditcontrol/accounts',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          creditLimit: v.optional(v.string(), '500'),
          description: v.optional(v.string(), 'example'),
          document: v.optional(v.string(), '99999999999'),
          documentType: v.optional(v.string(), 'CPF'),
          email: v.optional(v.string(), 'email@domain.com'),
          tolerance: v.optional(v.string(), '1'),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:accountId',
    sValidator('param', v.object({ accountId: v.optional(v.string(), 'insert identifier here') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          creditLimit: v.pipe(
            v.optional(v.pipe(v.number(), v.integer()), 100),
            v.description(
              "If the user don't set a credit limit, the system will define 100 for default",
            ),
          ),
          document: v.optional(v.string(), '00221292404'),
          email: v.optional(v.string(), 'email@email.com'),
          id: v.optional(v.string(), 'teste'),
        }),
        v.metadata({ examples: [{ creditLimit: 'number', email: 'email' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          description: v.optional(v.string(), 'example'),
          email: v.optional(v.string(), 'email@domain.com'),
        }),
        v.metadata({ examples: [{ description: 'string', email: 'email' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          document: v.optional(v.string(), '99999999999'),
          documentType: v.optional(v.string(), 'CPF'),
          email: v.optional(v.string(), 'email@domain.com'),
        }),
        v.metadata({
          examples: [{ document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ value: v.optional(v.pipe(v.number(), v.integer()), 500) }),
        v.metadata({ examples: [{ value: 10000 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/holders',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          claims: v.pipe(
            v.object({ email: v.optional(v.string(), 'email@domain.com') }),
            v.metadata({ examples: [{ email: 'USER-EMAIL' }] }),
          ),
        }),
        v.metadata({ examples: [{ claims: { email: 'USER-EMAIL' } }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        holderId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        invoiceId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        invoiceId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator('query', v.object({ friendlyId: v.optional(v.string(), 'insert identifier here') })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          observation: v.optional(v.string(), 'example'),
          paymentLink: v.optional(v.string(), 'example'),
          status: v.pipe(
            v.optional(v.string(), 'Paid'),
            v.description(
              "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
            ),
          ),
        }),
        v.metadata({
          examples: [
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
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        invoiceId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'isert indentifier here'),
        invoiceId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ value: v.optional(v.string(), 'example') }),
        v.metadata({ examples: [{ value: 'number (FULL invoice value [deprecated])' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    sValidator('param', v.object({ creditAccountId: v.string(), invoiceId: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ dueDays: v.string() }),
        v.metadata({ examples: [{ dueDays: 'number (integer)' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/statements',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert example here'),
        statementId: v.optional(v.string(), 'insert example here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ value: v.optional(v.string(), '-490.0') }),
        v.metadata({ examples: [{ value: '-number' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ value: v.optional(v.number(), 0.2) }),
        v.metadata({ examples: [{ value: 0.2 }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    sValidator(
      'param',
      v.object({ creditAccountId: v.optional(v.string(), 'insert identifier here') }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          expirationDate: v.pipe(
            v.optional(v.string(), '1'),
            v.description('date in ISO8601 (UTC) dateformat (optional default is 1(one) day)'),
          ),
          installments: v.optional(v.string(), '1'),
          settle: v.optional(v.boolean(), false),
          value: v.optional(v.string(), '490.0'),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        transactionId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          expirationDate: v.pipe(
            v.optional(v.string(), '1'),
            v.description('date in ISO8601 (UTC) dateformat (optional default is 1(one) day)'),
          ),
          installments: v.optional(v.string(), '1'),
          settle: v.optional(v.boolean(), false),
          value: v.optional(v.string(), '20.0'),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        transactionId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        transactionId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ value: v.optional(v.string(), '20') }),
        v.metadata({ examples: [{ value: 'decimal (required)' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    sValidator(
      'param',
      v.object({
        creditAccountId: v.optional(v.string(), 'insert identifier here'),
        transactionId: v.optional(v.string(), 'insert identifier here'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({ value: v.optional(v.string(), '490.0') }),
        v.metadata({ examples: [{ value: 'decimal (required)' }] }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/invoices',
    sValidator(
      'query',
      v.object({
        from: v.optional(v.string(), ''),
        to: v.optional(v.string(), ''),
        createdDateFrom: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        createdDateTo: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        value: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '101.22',
          ),
          v.metadata({ default: 101.22 }),
        ),
        status: v.optional(v.string(), 'Paid'),
        friendlyId: v.optional(v.string(), 'insert identifier here'),
        creditAccountId: v.optional(v.string(), 'B75F0'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/storeconfig',
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/storeconfig',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          automaticCheckingAccountCreationEnabled: v.optional(v.boolean(), false),
          dailyInterestRate: v.optional(v.string(), '0.6'),
          defaultCreditValue: v.optional(v.string(), '150.0'),
          invoicePostponementLimit: v.optional(v.string(), '2'),
          maxPostponementDays: v.optional(v.string(), '3'),
          maxPreAuthorizationGrowthRate: v.optional(v.string(), '0.1'),
          myCreditsEnabled: v.optional(v.boolean(), true),
          notificationsSettings: v.optional(
            v.partial(
              v.object({
                daysAfter: v.array(
                  v.object({
                    days: v.optional(v.pipe(v.number(), v.integer()), 0),
                    timeOfDay: v.optional(v.string(), '12:00:00'),
                  }),
                ),
                daysPrior: v.array(
                  v.object({
                    days: v.optional(v.pipe(v.number(), v.integer()), 1),
                    timeOfDay: v.optional(v.string(), '16:00:00'),
                  }),
                ),
              }),
            ),
          ),
          postponementEnabled: v.optional(v.boolean(), false),
          taxRate: v.optional(v.string(), '0.4'),
          toleranceEnabled: v.optional(v.boolean(), true),
        }),
        v.metadata({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
