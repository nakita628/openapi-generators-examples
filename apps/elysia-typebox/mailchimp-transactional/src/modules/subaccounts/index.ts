import { Elysia } from 'elysia'
import {
  ApiKeySchema,
  ErrorSchema,
  InvalidKeyErrorSchema,
  ServerErrorSchema,
  StatsWindowSchema,
  SubaccountNotFoundErrorSchema,
  SubaccountsAddRequestSchema,
  SubaccountsDeleteRequestSchema,
  SubaccountsInfoRequestSchema,
  SubaccountsInfoResponseSchema,
  SubaccountsListRequestSchema,
  SubaccountsListResponseSchema,
  SubaccountsPauseRequestSchema,
  SubaccountsResumeRequestSchema,
  SubaccountsSubaccountSchema,
  SubaccountsUpdateRequestSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { SubaccountsModel } from './model'

export const subaccounts = new Elysia()
  .model({
    ApiKey: ApiKeySchema,
    Error: ErrorSchema,
    InvalidKeyError: InvalidKeyErrorSchema,
    ServerError: ServerErrorSchema,
    StatsWindow: StatsWindowSchema,
    SubaccountNotFoundError: SubaccountNotFoundErrorSchema,
    SubaccountsAddRequest: SubaccountsAddRequestSchema,
    SubaccountsDeleteRequest: SubaccountsDeleteRequestSchema,
    SubaccountsInfoRequest: SubaccountsInfoRequestSchema,
    SubaccountsInfoResponse: SubaccountsInfoResponseSchema,
    SubaccountsListRequest: SubaccountsListRequestSchema,
    SubaccountsListResponse: SubaccountsListResponseSchema,
    SubaccountsPauseRequest: SubaccountsPauseRequestSchema,
    SubaccountsResumeRequest: SubaccountsResumeRequestSchema,
    SubaccountsSubaccount: SubaccountsSubaccountSchema,
    SubaccountsUpdateRequest: SubaccountsUpdateRequestSchema,
    ValidationError: ValidationErrorSchema,
  })
  .post('/subaccounts/list', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsListRequest',
    response: { 200: 'SubaccountsListResponse', 401: 'InvalidKeyError', 500: 'ServerError' },
    detail: {
      tags: ['Subaccounts'],
      summary: 'List subaccounts',
      description:
        'Get the list of subaccounts defined for the account, optionally filtered by a prefix. Returns up to a maximum of 1,000 subaccounts.',
      operationId: 'subaccounts/list',
    },
  })
  .post('/subaccounts/add', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsAddRequest',
    response: {
      200: 'SubaccountsSubaccount',
      401: 'InvalidKeyError',
      422: 'ValidationError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Add a new subaccount',
      description:
        'Create a new subaccount with the specified configuration. The subaccount can be used to organize and track sending for different customers or purposes.',
      operationId: 'subaccounts/add',
    },
  })
  .post('/subaccounts/info', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsInfoRequest',
    response: {
      200: 'SubaccountsInfoResponse',
      401: 'InvalidKeyError',
      404: 'SubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Get subaccount information',
      description:
        'Retrieve detailed information about a specific subaccount including sending statistics and configuration.',
      operationId: 'subaccounts/info',
    },
  })
  .post('/subaccounts/update', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsUpdateRequest',
    response: {
      200: 'SubaccountsSubaccount',
      401: 'InvalidKeyError',
      404: 'SubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Update an existing subaccount',
      description:
        'Update the configuration of an existing subaccount including name, notes, and custom quota settings.',
      operationId: 'subaccounts/update',
    },
  })
  .post('/subaccounts/delete', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsDeleteRequest',
    response: {
      200: 'SubaccountsSubaccount',
      401: 'InvalidKeyError',
      404: 'SubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Delete a subaccount',
      description:
        'Delete an existing subaccount. Any email related to the subaccount will be saved, but stats will be removed and any future sending calls to this subaccount will fail.',
      operationId: 'subaccounts/delete',
    },
  })
  .post('/subaccounts/pause', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsPauseRequest',
    response: {
      200: 'SubaccountsSubaccount',
      401: 'InvalidKeyError',
      404: 'SubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Pause a subaccount',
      description:
        "Pause a subaccount's sending. Any future emails delivered to this subaccount will be queued for a maximum of 3 days until the subaccount is resumed.",
      operationId: 'subaccounts/pause',
    },
  })
  .post('/subaccounts/resume', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SubaccountsResumeRequest',
    response: {
      200: 'SubaccountsSubaccount',
      401: 'InvalidKeyError',
      404: 'SubaccountNotFoundError',
      500: 'ServerError',
    },
    detail: {
      tags: ['Subaccounts'],
      summary: 'Resume a paused subaccount',
      description:
        "Resume a paused subaccount's sending. The subaccount will return to active status and queued emails will be processed.",
      operationId: 'subaccounts/resume',
    },
  })
