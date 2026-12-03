import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccountsSchema,
  AccountSchema,
  AttachmentsSchema,
  ErrorSchema,
  _400ErrorResponse,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/Accounts',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getAccounts',
      summary: 'Retrieves the full chart of accounts',
      responses: {
        '200': {
          description: 'Success - return response of type Accounts array with 0 to n Account',
          content: {
            'application/json': {
              schema: resolver(AccountsSchema),
              example: {
                Accounts: [
                  {
                    AccountID: 'ebd06280-af70-4bed-97c6-7451a454ad85',
                    Code: '091',
                    Name: 'Business Savings Account',
                    Type: 'BANK',
                    TaxType: 'NONE',
                    EnablePaymentsToAccount: false,
                    BankAccountNumber: '0209087654321050',
                    BankAccountType: 'BANK',
                    CurrencyCode: 'NZD',
                  },
                  {
                    AccountID: '7d05a53d-613d-4eb2-a2fc-dcb6adb80b80',
                    Code: '200',
                    Name: 'Sales',
                    Type: 'REVENUE',
                    TaxType: 'OUTPUT2',
                    Description: 'Income from any normal business activity',
                    EnablePaymentsToAccount: false,
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ where: v.string(), order: v.string() }))),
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
    '/Accounts',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'createAccount',
      summary: 'Creates a new chart of accounts',
      responses: {
        '200': {
          description:
            'Success - created new Account and return response of type Accounts array with new Account',
          content: {
            'application/json': {
              schema: resolver(AccountsSchema),
              example: {
                Id: '11814c9d-3b5e-492e-93b0-fad16bf3244f',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550793549392)/',
                Accounts: [
                  {
                    AccountID: '66b262e2-561e-423e-8937-47d558f13442',
                    Code: '123456',
                    Name: 'Foobar',
                    Status: 'ACTIVE',
                    Type: 'EXPENSE',
                    TaxType: 'INPUT',
                    Description: 'Hello World',
                    Class: 'EXPENSE',
                    EnablePaymentsToAccount: false,
                    ShowInExpenseClaims: false,
                    ReportingCode: 'EXP',
                    ReportingCodeName: 'Expense',
                    UpdatedDateUTC: '/Date(1550793549320+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    AccountID: '00000000-0000-0000-0000-000000000000',
                    Code: '123456',
                    Name: 'Foobar',
                    Type: 'EXPENSE',
                    Description: 'Hello World',
                    ValidationErrors: [{ Message: 'Please enter a unique Name.' }],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({ 'xero-tenant-id': v.string(), 'idempotency-key': v.optional(v.string()) }),
    ),
    validator('json', AccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Accounts/:AccountID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings', 'accounting.settings.read'] }],
      tags: ['Accounting'],
      operationId: 'getAccount',
      summary: 'Retrieves a single chart of accounts by using a unique account Id',
      responses: {
        '200': {
          description: 'Success - return response of type Accounts array with one Account',
          content: {
            'application/json': {
              schema: resolver(AccountsSchema),
              example: {
                Id: '323455cc-9511-4451-a873-248d2983f38e',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550797359081)/',
                Accounts: [
                  {
                    AccountID: '99ce6032-0678-4aa0-8148-240c75fee33a',
                    Code: '123456',
                    Name: 'FooBar',
                    Status: 'ACTIVE',
                    Type: 'EXPENSE',
                    TaxType: 'INPUT',
                    Description: 'Hello World',
                    Class: 'EXPENSE',
                    EnablePaymentsToAccount: false,
                    ShowInExpenseClaims: false,
                    ReportingCode: 'EXP',
                    ReportingCodeName: 'Expense',
                    UpdatedDateUTC: '/Date(1550797359120+0000)/',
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
        AccountID: v.pipe(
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
  .post(
    '/Accounts/:AccountID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'updateAccount',
      summary: 'Updates a chart of accounts',
      responses: {
        '200': {
          description:
            'Success - update existing Account and return response of type Accounts array with updated Account',
          content: {
            'application/json': {
              schema: resolver(AccountsSchema),
              example: {
                Id: '9012e75c-ec08-40a9-ae15-153fc1f35c4d',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550795389340)/',
                Accounts: [
                  {
                    AccountID: '99ce6032-0678-4aa0-8148-240c75fee33a',
                    Code: '654321',
                    Name: 'BarFoo',
                    Status: 'ACTIVE',
                    Type: 'EXPENSE',
                    TaxType: 'INPUT',
                    Description: 'Good Bye World',
                    Class: 'EXPENSE',
                    EnablePaymentsToAccount: false,
                    ShowInExpenseClaims: false,
                    ReportingCode: 'EXP',
                    ReportingCodeName: 'Expense',
                    UpdatedDateUTC: '/Date(1550795389333+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    AccountID: '00000000-0000-0000-0000-000000000000',
                    Code: '123456',
                    Name: 'Foobar',
                    Type: 'EXPENSE',
                    Description: 'Hello World',
                    ValidationErrors: [{ Message: 'Please enter a unique Name.' }],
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
        AccountID: v.pipe(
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
    validator('json', AccountsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Accounts/:AccountID',
    describeRoute({
      security: [{ OAuth2: ['accounting.settings'] }],
      tags: ['Accounting'],
      operationId: 'deleteAccount',
      summary: 'Deletes a chart of accounts',
      responses: {
        '200': {
          description:
            'Success - delete existing Account and return response of type Accounts array with deleted Account',
          content: {
            'application/json': {
              schema: resolver(AccountsSchema),
              example: {
                Id: '76bb0543-8efe-4acc-b7f6-67dfcdec37b4',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550798217216)/',
                Accounts: [
                  {
                    AccountID: '7f3c0bec-f3e7-4073-b4d6-cc56dd027ef1',
                    Code: '123456',
                    Name: 'FooBar',
                    Status: 'DELETED',
                    Type: 'EXPENSE',
                    TaxType: 'INPUT',
                    Description: 'Hello World',
                    Class: 'EXPENSE',
                    EnablePaymentsToAccount: false,
                    ShowInExpenseClaims: false,
                    ReportingCode: 'EXP',
                    ReportingCodeName: 'Expense',
                    UpdatedDateUTC: '/Date(1550798217210+0000)/',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: {
            'application/json': {
              schema: resolver(ErrorSchema),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    AccountID: '00000000-0000-0000-0000-000000000000',
                    Code: '123456',
                    Name: 'Foobar',
                    Type: 'EXPENSE',
                    Description: 'Hello World',
                    ValidationErrors: [{ Message: 'Please enter a unique Name.' }],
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
        AccountID: v.pipe(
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
    '/Accounts/:AccountID/Attachments',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getAccountAttachments',
      summary: 'Retrieves attachments for a specific accounts by using a unique account Id',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(AttachmentsSchema),
              example: {
                Id: '439c1573-3cd8-4697-a9f6-81fa651ee8f3',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550852630329)/',
                Attachments: [
                  {
                    AttachmentID: '52a643be-cd5c-489f-9778-53a9fd337756',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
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
        AccountID: v.pipe(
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
    '/Accounts/:AccountID/Attachments/:AttachmentID',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getAccountAttachmentById',
      summary:
        'Retrieves a specific attachment from a specific account using a unique attachment Id',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Account as binary data',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        AccountID: v.pipe(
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
    '/Accounts/:AccountID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments', 'accounting.attachments.read'] }],
      tags: ['Accounting'],
      operationId: 'getAccountAttachmentByFileName',
      summary: 'Retrieves an attachment for a specific account by filename',
      responses: {
        '200': {
          description: 'Success - return response of attachment for Account as binary data',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        AccountID: v.pipe(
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
    '/Accounts/:AccountID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'createAccountAttachmentByFileName',
      summary: 'Creates an attachment on a specific account',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(AttachmentsSchema),
              example: {
                Id: '724cdff5-bcd1-4c5c-977e-e864c24258e0',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550856817769)/',
                Attachments: [
                  {
                    AttachmentID: 'ab95b276-9dce-4925-9077-439818ba270f',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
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
        AccountID: v.pipe(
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
    '/Accounts/:AccountID/Attachments/:FileName',
    describeRoute({
      security: [{ OAuth2: ['accounting.attachments'] }],
      tags: ['Accounting'],
      operationId: 'updateAccountAttachmentByFileName',
      summary: 'Updates attachment on a specific account by filename',
      responses: {
        '200': {
          description: 'Success - return response of type Attachments array of Attachment',
          'x-isAttachment': true,
          content: {
            'application/json': {
              schema: resolver(AttachmentsSchema),
              example: {
                Id: 'c8d6413a-1da2-4faa-9848-21f60443e906',
                Status: 'OK',
                ProviderName: 'Xero API Partner',
                DateTimeUTC: '/Date(1550859714477)/',
                Attachments: [
                  {
                    AttachmentID: '3fa85f64-5717-4562-b3fc-2c963f66afa6',
                    FileName: 'sample5.jpg',
                    Url: 'https://api.xero.com/api.xro/2.0/Accounts/da962997-a8bd-4dff-9616-01cdc199283f/Attachments/sample5.jpg',
                    MimeType: 'image/jpg',
                    ContentLength: 2878711,
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Validation Error - some data was incorrect returns response of type Error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        AccountID: v.pipe(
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
