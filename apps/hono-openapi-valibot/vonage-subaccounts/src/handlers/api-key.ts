import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidNumberTransferErrorResponseSchema,
  ListBalanceTransfersResponseSchema,
  ListCreditTransfersResponseSchema,
  ModifySubaccountRequestSchema,
  NewSubaccountRequestSchema,
  ShortcodeNotFoundSchema,
  SubaccountCreateResponseSchema,
  SubaccountResponseSchema,
  SubaccountsAllResponseSchema,
  TransferBalanceOrCreditRequestSchema,
  TransferBalanceResponseSchema,
  TransferCreditResponseSchema,
  TransferNumberRequestSchema,
  TransferNumberResponseSchema,
  UnprovisionedErrorResponseSchema,
  AccountIdNotFoundErrorResponse,
  ForbiddenErrorResponse,
  NumberTransferConflictResponseResponse,
  UnauthorizedErrorResponse,
  UnprocessableEntityErrorResponse,
} from '../components'

export const apiKeyHandler = new Hono()
  .get(
    '/:api_key/balance-transfers',
    describeRoute({
      description:
        'Retrieve a list of balance transfers that have taken place for a primary account within a specified time period.\n',
      operationId: 'retrieveBalanceTransfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListBalanceTransfersResponseSchema) } },
          description: 'List balance transfers response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve list of balance transfers',
      tags: ['Transfers'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    validator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        subaccount: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/balance-transfers',
    describeRoute({
      description:
        'Transfer balance between a primary account and one of its subaccounts. Note that balance_available_for_transfer = |account_balance - credit_limit| of the source account.\n',
      operationId: 'transferBalance',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransferBalanceResponseSchema) } },
          description: 'Balance transfer response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
        '422': UnprocessableEntityErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Transfer balance',
      tags: ['Transfers'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    validator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/credit-transfers',
    describeRoute({
      description:
        'Retrieve a list of credit transfers that have taken place for a primary account within a specified time period.\n',
      operationId: 'retrieveCreditTransfers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListCreditTransfersResponseSchema) } },
          description: 'List credit transfers response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve list of credit transfers',
      tags: ['Transfers'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    validator(
      'query',
      v.object({
        start_date: v.string(),
        end_date: v.optional(v.string()),
        subaccount: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/credit-transfers',
    describeRoute({
      description: 'Transfer credit limit between a primary account and one of its subaccounts.\n',
      operationId: 'transferCredit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransferCreditResponseSchema) } },
          description: 'Credit transfer response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
        '422': UnprocessableEntityErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Transfer credit',
      tags: ['Transfers'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    validator('json', TransferBalanceOrCreditRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts',
    describeRoute({
      description: 'Get the information of all the subaccounts owned by the primary account.\n',
      operationId: 'retrieveSubaccountsList',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountsAllResponseSchema) } },
          description: 'Subaccounts response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve list of subaccounts',
      tags: ['Subaccount Management'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/subaccounts',
    describeRoute({
      description: 'Create a subaccount for a given primary account.\n',
      operationId: 'createSubAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountCreateResponseSchema) } },
          description: 'Subaccount response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
        '422': UnprocessableEntityErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Create subaccount',
      tags: ['Subaccount Management'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    validator('json', NewSubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    describeRoute({
      description: 'Get the information of a subaccount specified with its API key.\n',
      operationId: 'retrieveSubaccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountResponseSchema) } },
          description: 'Subaccount response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Retrieve a subaccount',
      tags: ['Subaccount Management'],
    }),
    validator('param', v.object({ api_key: v.string(), subaccount_key: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    describeRoute({
      description: 'Change one or more properties of a subaccount.\n',
      operationId: 'modifySubaccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountResponseSchema) } },
          description: 'Subaccount response',
        },
        '401': UnauthorizedErrorResponse,
        '403': ForbiddenErrorResponse,
        '404': AccountIdNotFoundErrorResponse,
        '422': UnprocessableEntityErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Modify a subaccount',
      tags: ['Subaccount Management'],
    }),
    validator('param', v.object({ api_key: v.string(), subaccount_key: v.string() })),
    validator('json', ModifySubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    describeRoute({
      description: 'Transfer number from one account to another.\n',
      operationId: 'transferNumber',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(TransferNumberResponseSchema) } },
          description: 'Number transfer response',
        },
        '401': UnauthorizedErrorResponse,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  UnprovisionedErrorResponseSchema,
                  InvalidNumberTransferErrorResponseSchema,
                ]),
              ),
            },
          },
          description: 'Action is forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.lazy(() => AccountIdNotFoundErrorContentApplication1jsonSchemaResponse),
                  ShortcodeNotFoundSchema,
                ]),
              ),
            },
          },
          description: 'Action is forbidden',
        },
        '409': NumberTransferConflictResponseResponse,
        '422': UnprocessableEntityErrorResponse,
      },
      security: [{ basicAuth: [] }],
      summary: 'Transfer number',
      tags: ['Transfers'],
    }),
    validator('param', v.object({ api_key: v.string() })),
    validator('json', TransferNumberRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
