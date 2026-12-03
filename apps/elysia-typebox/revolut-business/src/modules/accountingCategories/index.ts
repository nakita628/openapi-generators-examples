import { Elysia, t } from 'elysia'
import {
  AccountingCategoryResponseSchema,
  CreateAccountingCategoryRequestSchema,
  ErrorWithIdSchema,
  PageTokenSchema,
  ResourceCreatedResponseSchema,
  UpdateAccountingCategoryRequestSchema,
} from '../../components/schemas'
import { AccountingCategoriesModel } from './model'

export const accountingCategories = new Elysia()
  .model({
    AccountingCategoryResponse: AccountingCategoryResponseSchema,
    CreateAccountingCategoryRequest: CreateAccountingCategoryRequestSchema,
    ErrorWithId: ErrorWithIdSchema,
    PageToken: PageTokenSchema,
    ResourceCreatedResponse: ResourceCreatedResponseSchema,
    UpdateAccountingCategoryRequest: UpdateAccountingCategoryRequestSchema,
  })
  .get('/accounting-categories', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AccountingCategoriesModel.getAccountingCategoriesQuery,
    headers: AccountingCategoriesModel.getAccountingCategoriesHeaders,
    response: {
      200: AccountingCategoriesModel.getAccountingCategoriesResponse200,
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Retrieve a list of accounting categories',
      description:
        "Get available accounting categories based on the provided query criteria.\n\n:::note\nThe API returns a maximum of 500 accounting categories per request. \nThe default page size is 100.\n:::\n\nThe accounting categories are sorted by the `created_at` date in reverse chronological order, and they're **paginated**.\nThe page size, that is, the maximum number of accounting categories returned per page is specified by the `limit` parameter. \n- If the number of results exceeds the page size, the response also returns a cursor for the next page under `next_page_token`.        \n  To get the next page of results, make a new request using that `next_page_token` value in `page_token`.\n- If the number of results is smaller than the page size, `next_page_token` is not returned.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Read | `accounting-categories:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getAccountingCategories',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/accounting-categories', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AccountingCategoriesModel.createAccountingCategoryHeaders,
    body: 'CreateAccountingCategoryRequest',
    response: {
      201: 'ResourceCreatedResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Create an accounting category',
      description:
        'Add a new accounting category to the list of accounting categories that can be assigned to your financial records, such as expenses.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createAccountingCategory',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/accounting-categories/:accounting_category_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountingCategoriesModel.getAccountingCategoryParams,
    headers: AccountingCategoriesModel.getAccountingCategoryHeaders,
    response: {
      200: 'AccountingCategoryResponse',
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Retrieve accounting category details',
      description:
        'Get the details of a specific accounting category based on its ID.\n\nThe details include the accounting category name, code, and default tax rate, as well as when the accounting category was added to your settings, and when it was last updated.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Read | `accounting-categories:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getAccountingCategory',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/accounting-categories/:accounting_category_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AccountingCategoriesModel.deleteAccountingCategoryParams,
    headers: AccountingCategoriesModel.deleteAccountingCategoryHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Delete an accounting category',
      description:
        "Delete a specific accounting category, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nOnce the accounting category is deleted, it will not be returned by the API or in the Revolut Business app, and:\n- You will not be able to assign it to new financial records (e.g. expenses). \n- Existing records assigned to this category that have not been completed will be marked as invalid, and you'll need to reassign them to another category.\n- Completed records will not be affected by the change. \n\nA successful response does not get any content in return.\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'deleteAccountingCategory',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/accounting-categories/:accounting_category_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AccountingCategoriesModel.updateAccountingCategoryParams,
    headers: AccountingCategoriesModel.updateAccountingCategoryHeaders,
    body: 'UpdateAccountingCategoryRequest',
    response: {
      204: t.Void(),
      400: 'ErrorWithId',
      401: 'ErrorWithId',
      403: 'ErrorWithId',
      404: 'ErrorWithId',
      409: 'ErrorWithId',
      422: 'ErrorWithId',
      429: 'ErrorWithId',
      500: 'ErrorWithId',
      503: 'ErrorWithId',
      default: 'ErrorWithId',
    },
    detail: {
      tags: ['Accounting', 'Accounting categories'],
      summary: 'Update accounting category settings',
      description:
        'Update settings for a specific accounting category, based on its ID.\n\n:::note\nThis operation is not supported for [externally managed accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories#externally-managed-settings).\n:::\n\nFor more details, see the guides: [Manage accounting settings](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-settings) and [Manage accounting categories](https://developer.revolut.com/docs/guides/manage-accounts/accounting/manage-accounting-categories).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Accounting** | Accounting categories | Write | `accounting-categories:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'updateAccountingCategory',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
