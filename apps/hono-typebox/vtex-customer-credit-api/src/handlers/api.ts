import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get(
    '/api/creditcontrol/accounts',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          creditLimit: Type.Optional(Type.String({ default: '500' })),
          description: Type.Optional(Type.String({ default: 'example' })),
          document: Type.Optional(Type.String({ default: '99999999999' })),
          documentType: Type.Optional(Type.String({ default: 'CPF' })),
          email: Type.Optional(Type.String({ default: 'email@domain.com' })),
          tolerance: Type.Optional(Type.String({ default: '1' })),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:accountId',
    tbValidator(
      'param',
      Type.Object({ accountId: Type.Optional(Type.String({ default: 'insert identifier here' })) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          creditLimit: Type.Optional(
            Type.Integer({
              description:
                "If the user don't set a credit limit, the system will define 100 for default",
              default: 100,
            }),
          ),
          document: Type.Optional(Type.String({ default: '00221292404' })),
          email: Type.Optional(Type.String({ default: 'email@email.com' })),
          id: Type.Optional(Type.String({ default: 'teste' })),
        },
        { examples: [{ creditLimit: 'number', email: 'email' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          description: Type.Optional(Type.String({ default: 'example' })),
          email: Type.Optional(Type.String({ default: 'email@domain.com' })),
        },
        { examples: [{ description: 'string', email: 'email' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          document: Type.Optional(Type.String({ default: '99999999999' })),
          documentType: Type.Optional(Type.String({ default: 'CPF' })),
          email: Type.Optional(Type.String({ default: 'email@domain.com' })),
        },
        {
          examples: [{ document: 'number', documentType: 'CPF ou CNPJ ou Other', email: 'email' }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/creditlimit',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { value: Type.Optional(Type.Integer({ default: 500 })) },
        { examples: [{ value: 10000 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/holders',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          claims: Type.Object(
            { email: Type.Optional(Type.String({ default: 'email@domain.com' })) },
            { examples: [{ email: 'USER-EMAIL' }] },
          ),
        },
        { examples: [{ claims: { email: 'USER-EMAIL' } }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/holders/:holderId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        holderId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        invoiceId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        invoiceId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        friendlyId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          observation: Type.Optional(Type.String({ default: 'example' })),
          paymentLink: Type.Optional(Type.String({ default: 'example' })),
          status: Type.Optional(
            Type.String({
              description:
                "Invoice's status. It must be completed with &quot;Paid&quot;, &quot;Cancelled&quot; or &quot;Open&quot; value.",
              default: 'Paid',
            }),
          ),
        },
        {
          examples: [
            {
              observation: 'string (optional)',
              paymentLink: 'string (URL) (optional)',
              status: 'string',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        invoiceId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/payments',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'isert indentifier here' })),
        invoiceId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { value: Type.Optional(Type.String({ default: 'example' })) },
        { examples: [{ value: 'number (FULL invoice value [deprecated])' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/invoices/:invoiceId/postponement',
    tbValidator('param', Type.Object({ creditAccountId: Type.String(), invoiceId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({ dueDays: Type.String() }, { examples: [{ dueDays: 'number (integer)' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/accounts/:creditAccountId/statements',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/statements/:statementId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert example here' })),
        statementId: Type.Optional(Type.String({ default: 'insert example here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { value: Type.Optional(Type.String({ default: '-490.0' })) },
        { examples: [{ value: '-number' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/tolerance',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { value: Type.Optional(Type.Number({ default: 0.2 })) },
        { examples: [{ value: 0.2 }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transaction',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          expirationDate: Type.Optional(
            Type.String({
              description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              default: '1',
            }),
          ),
          installments: Type.Optional(Type.String({ default: '1' })),
          settle: Type.Optional(Type.Boolean({ default: false })),
          value: Type.Optional(Type.String({ default: '490.0' })),
        },
        {
          examples: [
            {
              expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              installments: 'integer (optional default is 1)',
              settle: false,
              value: 'decimal (required)',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        transactionId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          expirationDate: Type.Optional(
            Type.String({
              description: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              default: '1',
            }),
          ),
          installments: Type.Optional(Type.String({ default: '1' })),
          settle: Type.Optional(Type.Boolean({ default: false })),
          value: Type.Optional(Type.String({ default: '20.0' })),
        },
        {
          examples: [
            {
              expirationDate: 'date in ISO8601 (UTC) dateformat (optional default is 1(one) day)',
              installments: 'integer (optional default is 1)',
              settle: false,
              value: 'decimal (required)',
            },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        transactionId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/refunds',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        transactionId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { value: Type.Optional(Type.String({ default: '20' })) },
        { examples: [{ value: 'decimal (required)' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/accounts/:creditAccountId/transactions/:transactionId/settlement',
    tbValidator(
      'param',
      Type.Object({
        creditAccountId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        transactionId: Type.Optional(Type.String({ default: 'insert identifier here' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        { value: Type.Optional(Type.String({ default: '490.0' })) },
        { examples: [{ value: 'decimal (required)' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/invoices',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.String({ default: '' })),
        to: Type.Optional(Type.String({ default: '' })),
        createdDateFrom: Type.Optional(Type.String({ examples: [''] })),
        createdDateTo: Type.Optional(Type.String({ examples: [''] })),
        value: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({
                pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                default: '101.22',
              }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.String({ default: 'Paid' })),
        friendlyId: Type.Optional(Type.String({ default: 'insert identifier here' })),
        creditAccountId: Type.Optional(Type.String({ default: 'B75F0' })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/creditcontrol/storeconfig',
    tbValidator(
      'header',
      Type.Object({
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
        accept: Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/creditcontrol/storeconfig',
    tbValidator(
      'header',
      Type.Object({
        accept: Type.Optional(Type.String({ default: 'application/json' })),
        'content-type': Type.Optional(Type.String({ default: 'application/json' })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          automaticCheckingAccountCreationEnabled: Type.Optional(Type.Boolean({ default: false })),
          dailyInterestRate: Type.Optional(Type.String({ default: '0.6' })),
          defaultCreditValue: Type.Optional(Type.String({ default: '150.0' })),
          invoicePostponementLimit: Type.Optional(Type.String({ default: '2' })),
          maxPostponementDays: Type.Optional(Type.String({ default: '3' })),
          maxPreAuthorizationGrowthRate: Type.Optional(Type.String({ default: '0.1' })),
          myCreditsEnabled: Type.Optional(Type.Boolean({ default: true })),
          notificationsSettings: Type.Optional(
            Type.Object({
              daysAfter: Type.Optional(
                Type.Array(
                  Type.Object({
                    days: Type.Optional(Type.Integer({ default: 0 })),
                    timeOfDay: Type.Optional(Type.String({ default: '12:00:00' })),
                  }),
                ),
              ),
              daysPrior: Type.Optional(
                Type.Array(
                  Type.Object({
                    days: Type.Optional(Type.Integer({ default: 1 })),
                    timeOfDay: Type.Optional(Type.String({ default: '16:00:00' })),
                  }),
                ),
              ),
            }),
          ),
          postponementEnabled: Type.Optional(Type.Boolean({ default: false })),
          taxRate: Type.Optional(Type.String({ default: '0.4' })),
          toleranceEnabled: Type.Optional(Type.Boolean({ default: true })),
        },
        {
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
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
