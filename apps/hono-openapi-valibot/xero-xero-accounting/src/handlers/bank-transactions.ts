import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AttachmentsSchema,
  BankTransactionsSchema,
  HistoryRecordsSchema,
  _400ErrorResponse,
  HistoryRecordCreatedResponse,
  HistoryRetrievedResponse,
} from '../components'

export const bankTransactionsHandler = new Hono()
  .get(
    '/BankTransactions',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransactions',
      summary: 'Retrieves any spent or received money transactions',
      responses: {
        '200': {
          description:
            'Success - return response of type BankTransactions array with 0 to n BankTransaction',
          content: {
            'application/json': {
              schema: resolver(BankTransactionsSchema),
              example: {
                Id: '18e7e80c-5dca-4a57-974e-8b572cc5efe8',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551212901659)/',
                pagination: { page: 1, pageSize: 100, pageCount: 1, itemCount: 3 },
                BankTransactions: [
                  {
                    BankTransactionID: 'db54aab0-ad40-4ced-bcff-0940ba20db2c',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    BatchPayment: {
                      Account: { AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9' },
                      BatchPaymentID: 'b54aa50c-794c-461b-89d1-846e1b84d9c0',
                      Date: '/Date(1476316800000+0000)/',
                      Type: 'RECBATCH',
                      Status: 'AUTHORISED',
                      TotalAmount: '12.00',
                      UpdatedDateUTC: '/Date(1476392487037+0000)/',
                      IsReconciled: 'false',
                    },
                    Type: 'RECEIVE',
                    IsReconciled: false,
                    PrepaymentID: 'cb62750f-b49c-464b-a45b-e2e2c514c8a9',
                    HasAttachments: true,
                    Contact: {
                      ContactID: '9c2c64de-12c9-4167-b503-e2c0e1aa1f49',
                      Name: 'sam',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2016-10-13T00:00:00',
                    Date: '/Date(1476316800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [],
                    SubTotal: 10,
                    TotalTax: 0,
                    Total: 10,
                    UpdatedDateUTC: '/Date(1476389616437+0000)/',
                    CurrencyCode: 'USD',
                  },
                  {
                    BankTransactionID: '29a69c45-64ca-4805-a1cc-34990de837b3',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    Type: 'SPEND-OVERPAYMENT',
                    IsReconciled: false,
                    OverpaymentID: '7d457db3-3b0a-47e9-8b79-81252a7bcdcb',
                    HasAttachments: false,
                    Contact: {
                      ContactID: '9c2c64de-12c9-4167-b503-e2c0e1aa1f49',
                      Name: 'sam',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2016-10-13T00:00:00',
                    Date: '/Date(1476316800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 9,
                    TotalTax: 0,
                    Total: 9,
                    UpdatedDateUTC: '/Date(1476389930500+0000)/',
                    CurrencyCode: 'USD',
                  },
                  {
                    BankTransactionID: '0b89bf5c-d40b-4514-96be-36a739fb0188',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    Type: 'SPEND-OVERPAYMENT',
                    IsReconciled: false,
                    OverpaymentID: 'bf9b5f33-c0d6-4182-84a2-40848023e5a1',
                    HasAttachments: false,
                    Contact: {
                      ContactID: '9c2c64de-12c9-4167-b503-e2c0e1aa1f49',
                      Name: 'sam',
                      Addresses: [],
                      Phones: [],
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2016-10-13T00:00:00',
                    Date: '/Date(1476316800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'NoTax',
                    LineItems: [],
                    SubTotal: 8,
                    TotalTax: 0,
                    Total: 8,
                    UpdatedDateUTC: '/Date(1476392487037+0000)/',
                    CurrencyCode: 'USD',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          where: v.string(),
          order: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          unitdp: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          References: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'xero-tenant-id': v.string(),
        'if-modified-since': v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransactions',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createBankTransactions',
      summary: 'Creates one or more spent or received money transaction',
      responses: {
        '200': {
          description:
            'Success - return response of type BankTransactions array with new BankTransaction',
          content: {
            'application/json': {
              schema: resolver(BankTransactionsSchema),
              example: {
                Id: '5bc1d776-3c7f-4fe8-9b2d-09e747077a88',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551213568047)/',
                BankTransactions: [
                  {
                    BankTransactionID: '1289c190-e46d-434b-9628-463ffdb52f00',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    Type: 'SPEND',
                    Reference: '',
                    IsReconciled: false,
                    CurrencyRate: 1,
                    Contact: {
                      ContactID: '5cc8cf28-567e-4d43-b287-687cfcaec47c',
                      ContactStatus: 'ACTIVE',
                      Name: 'Katherine Warren',
                      FirstName: 'Katherine',
                      LastName: 'Warren',
                      EmailAddress: 'kat.warren@clampett.com',
                      BankAccountDetails: '',
                      Addresses: [
                        {
                          AddressType: 'STREET',
                          City: '',
                          Region: '',
                          PostalCode: '',
                          Country: '',
                        },
                        {
                          AddressType: 'POBOX',
                          AddressLine1: '',
                          AddressLine2: '',
                          AddressLine3: '',
                          AddressLine4: '',
                          City: 'Palo Alto',
                          Region: 'CA',
                          PostalCode: '94020',
                          Country: 'United States',
                        },
                      ],
                      Phones: [
                        {
                          PhoneType: 'DEFAULT',
                          PhoneNumber: '847-1294',
                          PhoneAreaCode: '(626)',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'DDI',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'FAX',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'MOBILE',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                      ],
                      UpdatedDateUTC: '/Date(1503348544227+0000)/',
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-02-26T00:00:00',
                    Date: '/Date(1551139200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Inclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'TAX001',
                        TaxAmount: 1.74,
                        LineAmount: 20,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: 'd2a06879-da49-4d6c-83b5-72a93a523ec6',
                        AccountID: 'ebd06280-af70-4bed-97c6-7451a454ad85',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 18.26,
                    TotalTax: 1.74,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1551213567813+0000)/',
                    CurrencyCode: 'USD',
                    StatusAttributeString: 'ERROR',
                    ValidationErrors: [
                      {
                        Message:
                          'The Contact must contain at least 1 of the following elements to identify the contact: Name, ContactID, ContactNumber',
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        summarizeErrors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        unitdp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', BankTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransactions',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateOrCreateBankTransactions',
      summary: 'Updates or creates one or more spent or received money transaction',
      responses: {
        '200': {
          description:
            'Success - return response of type BankTransactions array with new BankTransaction',
          content: {
            'application/json': {
              schema: resolver(BankTransactionsSchema),
              example: {
                Id: '5bc1d776-3c7f-4fe8-9b2d-09e747077a88',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551213568047)/',
                BankTransactions: [
                  {
                    BankTransactionID: '1289c190-e46d-434b-9628-463ffdb52f00',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    Type: 'SPEND',
                    Reference: '',
                    IsReconciled: false,
                    CurrencyRate: 1,
                    Contact: {
                      ContactID: '5cc8cf28-567e-4d43-b287-687cfcaec47c',
                      ContactStatus: 'ACTIVE',
                      Name: 'Katherine Warren',
                      FirstName: 'Katherine',
                      LastName: 'Warren',
                      EmailAddress: 'kat.warren@clampett.com',
                      BankAccountDetails: '',
                      Addresses: [
                        {
                          AddressType: 'STREET',
                          City: '',
                          Region: '',
                          PostalCode: '',
                          Country: '',
                        },
                        {
                          AddressType: 'POBOX',
                          AddressLine1: '',
                          AddressLine2: '',
                          AddressLine3: '',
                          AddressLine4: '',
                          City: 'Palo Alto',
                          Region: 'CA',
                          PostalCode: '94020',
                          Country: 'United States',
                        },
                      ],
                      Phones: [
                        {
                          PhoneType: 'DEFAULT',
                          PhoneNumber: '847-1294',
                          PhoneAreaCode: '(626)',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'DDI',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'FAX',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'MOBILE',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                      ],
                      UpdatedDateUTC: '/Date(1503348544227+0000)/',
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-02-26T00:00:00',
                    Date: '/Date(1551139200000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Inclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'TAX001',
                        TaxAmount: 1.74,
                        LineAmount: 20,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: 'd2a06879-da49-4d6c-83b5-72a93a523ec6',
                        AccountID: 'ebd06280-af70-4bed-97c6-7451a454ad85',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 18.26,
                    TotalTax: 1.74,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1551213567813+0000)/',
                    CurrencyCode: 'USD',
                    StatusAttributeString: 'ERROR',
                    ValidationErrors: [
                      {
                        Message:
                          'The Contact must contain at least 1 of the following elements to identify the contact: Name, ContactID, ContactNumber',
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'query',
      v.object({
        summarizeErrors: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        unitdp: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', BankTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransaction',
      summary:
        'Retrieves a single spent or received money transaction by using a unique bank transaction Id',
      responses: {
        '200': {
          description:
            'Success - return response of type BankTransactions array with a specific BankTransaction',
          content: {
            'application/json': {
              schema: resolver(BankTransactionsSchema),
              example: {
                Id: '612e204d-21ab-469b-ac84-afe0697b4461',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551212902962)/',
                BankTransactions: [
                  {
                    BankTransactionID: 'db54aab0-ad40-4ced-bcff-0940ba20db2c',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    BatchPayment: {
                      Account: { AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9' },
                      BatchPaymentID: 'b54aa50c-794c-461b-89d1-846e1b84d9c0',
                      Date: '/Date(1476316800000+0000)/',
                      Type: 'RECBATCH',
                      Status: 'AUTHORISED',
                      TotalAmount: '12.00',
                      UpdatedDateUTC: '/Date(1476392487037+0000)/',
                      IsReconciled: 'false',
                    },
                    Type: 'RECEIVE',
                    IsReconciled: false,
                    CurrencyRate: 1,
                    PrepaymentID: 'cb62750f-b49c-464b-a45b-e2e2c514c8a9',
                    HasAttachments: true,
                    Attachments: [
                      {
                        AttachmentID: '45dd3143-9856-42d2-9a6c-53814f67a33e',
                        FileName: 'sample2.jpg',
                        Url: 'https://api.xero.com/api.xro/2.0/banktransaction/db54aab0-ad40-4ced-bcff-0940ba20db2c/Attachments/sample2.jpg',
                        MimeType: 'image/jpg',
                        ContentLength: 2878711,
                      },
                    ],
                    Contact: {
                      ContactID: '9c2c64de-12c9-4167-b503-e2c0e1aa1f49',
                      ContactStatus: 'ACTIVE',
                      Name: 'sam',
                      EmailAddress: '',
                      BankAccountDetails: '',
                      Addresses: [
                        {
                          AddressType: 'STREET',
                          City: '',
                          Region: '',
                          PostalCode: '',
                          Country: '',
                        },
                        { AddressType: 'POBOX', City: '', Region: '', PostalCode: '', Country: '' },
                      ],
                      Phones: [
                        {
                          PhoneType: 'DEFAULT',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'DDI',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'FAX',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'MOBILE',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                      ],
                      UpdatedDateUTC: '/Date(1518821703467+0000)/',
                      ContactGroups: [],
                      DefaultCurrency: 'USD',
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2016-10-13T00:00:00',
                    Date: '/Date(1476316800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Exclusive',
                    LineItems: [
                      {
                        Description: 'hello',
                        UnitAmount: 10,
                        TaxType: 'OUTPUT',
                        TaxAmount: 0,
                        LineAmount: 10,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: '40bec527-a744-4149-96c5-0ab643b51158',
                        AccountID: 'ebd06280-af70-4bed-97c6-7451a454ad85',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 10,
                    TotalTax: 0,
                    Total: 10,
                    UpdatedDateUTC: '/Date(1476389616437+0000)/',
                    CurrencyCode: 'USD',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          unitdp: v.pipe(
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
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransactions/:BankTransactionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateBankTransaction',
      summary: 'Updates a single spent or received money transaction',
      responses: {
        '200': {
          description:
            'Success - return response of type BankTransactions array with updated BankTransaction',
          content: {
            'application/json': {
              schema: resolver(BankTransactionsSchema),
              example: {
                Id: 'f2c7f037-96fc-49bd-8f59-d3c7bfdd4746',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551213568875)/',
                BankTransactions: [
                  {
                    BankTransactionID: '1289c190-e46d-434b-9628-463ffdb52f00',
                    BankAccount: {
                      AccountID: '6f7594f2-f059-4d56-9e67-47ac9733bfe9',
                      Code: '088',
                      Name: 'Business Wells Fargo',
                    },
                    Type: 'SPEND',
                    Reference: 'You just updated',
                    IsReconciled: false,
                    CurrencyRate: 1,
                    HasAttachments: false,
                    Attachments: [],
                    Contact: {
                      ContactID: '5cc8cf28-567e-4d43-b287-687cfcaec47c',
                      ContactStatus: 'ACTIVE',
                      Name: 'Katherine Warren',
                      FirstName: 'Katherine',
                      LastName: 'Warren',
                      EmailAddress: 'kat.warren@clampett.com',
                      BankAccountDetails: '',
                      Addresses: [
                        {
                          AddressType: 'STREET',
                          City: '',
                          Region: '',
                          PostalCode: '',
                          Country: '',
                        },
                        {
                          AddressType: 'POBOX',
                          AddressLine1: '',
                          AddressLine2: '',
                          AddressLine3: '',
                          AddressLine4: '',
                          City: 'Palo Alto',
                          Region: 'CA',
                          PostalCode: '94020',
                          Country: 'United States',
                        },
                      ],
                      Phones: [
                        {
                          PhoneType: 'DEFAULT',
                          PhoneNumber: '847-1294',
                          PhoneAreaCode: '(626)',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'DDI',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'FAX',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                        {
                          PhoneType: 'MOBILE',
                          PhoneNumber: '',
                          PhoneAreaCode: '',
                          PhoneCountryCode: '',
                        },
                      ],
                      UpdatedDateUTC: '/Date(1503348544227+0000)/',
                      ContactGroups: [],
                      ContactPersons: [],
                      HasValidationErrors: false,
                    },
                    DateString: '2019-02-25T00:00:00',
                    Date: '/Date(1551052800000+0000)/',
                    Status: 'AUTHORISED',
                    LineAmountTypes: 'Inclusive',
                    LineItems: [
                      {
                        Description: 'Foobar',
                        UnitAmount: 20,
                        TaxType: 'TAX001',
                        TaxAmount: 1.74,
                        LineAmount: 20,
                        AccountCode: '400',
                        Tracking: [],
                        Quantity: 1,
                        LineItemID: 'd2a06879-da49-4d6c-83b5-72a93a523ec6',
                        AccountID: 'ebd06280-af70-4bed-97c6-7451a454ad85',
                        ValidationErrors: [],
                      },
                    ],
                    SubTotal: 18.26,
                    TotalTax: 1.74,
                    Total: 20,
                    UpdatedDateUTC: '/Date(1551213568733+0000)/',
                    CurrencyCode: 'USD',
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          unitdp: v.pipe(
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
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', BankTransactionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransactionAttachments',
      summary: 'Retrieves any attachments from a specific bank transactions',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array with 0 to n Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(AttachmentsSchema),
              example: {
                Id: 'c50798e1-29e9-4a30-a452-bb6e42e400c8',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551303999577)/',
                Attachments: [
                  {
                    AttachmentID: '4508a692-e52c-4ad8-a138-2f13e22bf57b',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransactions/db54aab0-ad40-4ced-bcff-0940ba20db2c/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                  {
                    AttachmentID: '45dd3143-9856-42d2-9a6c-53814f67a33e',
                    FileName: 'sample2.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransactions/db54aab0-ad40-4ced-bcff-0940ba20db2c/Attachments/sample2.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransactionAttachmentById',
      summary:
        'Retrieves specific attachments from a specific BankTransaction using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for BankTransaction as binary data',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        AttachmentID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransactionAttachmentByFileName',
      summary: 'Retrieves a specific attachment from a specific bank transaction by filename',
      responses: {
        '200': {
          description: 'Success - return response of attachment for BankTransaction as binary data',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FileName: v.string(),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string(), contenttype: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createBankTransactionAttachmentByFileName',
      summary: 'Creates an attachment for a specific bank transaction by filename',
      responses: {
        '200': {
          description: 'Success - return response of Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(AttachmentsSchema),
              example: {
                Id: '572ad2fe-8c23-45aa-82f9-864485327685',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551286166630)/',
                Attachments: [
                  {
                    AttachmentID: '4508a692-e52c-4ad8-a138-2f13e22bf57b',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransactions/db54aab0-ad40-4ced-bcff-0940ba20db2c/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FileName: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/BankTransactions/:BankTransactionID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateBankTransactionAttachmentByFileName',
      summary: 'Updates a specific attachment from a specific bank transaction by filename',
      responses: {
        '200': {
          description: 'Success - return response of Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(AttachmentsSchema),
              example: {
                Id: '572ad2fe-8c23-45aa-82f9-864485327685',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1551286166630)/',
                Attachments: [
                  {
                    AttachmentID: '4508a692-e52c-4ad8-a138-2f13e22bf57b',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/BankTransactions/db54aab0-ad40-4ced-bcff-0940ba20db2c/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        FileName: v.string(),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/BankTransactions/:BankTransactionID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getBankTransactionsHistory',
      summary:
        'Retrieves history from a specific bank transaction using a unique bank transaction Id',
      responses: { '200': HistoryRetrievedResponse },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.object({ 'xero-tenant-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/BankTransactions/:BankTransactionID/History',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createBankTransactionHistoryRecord',
      summary: 'Creates a history record for a specific bank transactions',
      responses: { '200': HistoryRecordCreatedResponse, '400': _400ErrorResponse },
    }),
    validator(
      'param',
      v.object({
        BankTransactionID: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', HistoryRecordsSchema),
    (c) => { throw new Error('Not implemented') },
  )
