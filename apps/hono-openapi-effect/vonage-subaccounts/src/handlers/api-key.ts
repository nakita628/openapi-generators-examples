import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListBalanceTransfersResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          subaccount: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferBalanceResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransferBalanceOrCreditRequestSchema)),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListCreditTransfersResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          subaccount: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferCreditResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransferBalanceOrCreditRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts',
    describeRoute({
      description: 'Get the information of all the subaccounts owned by the primary account.\n',
      operationId: 'retrieveSubaccountsList',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubaccountsAllResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/subaccounts',
    describeRoute({
      description: 'Create a subaccount for a given primary account.\n',
      operationId: 'createSubAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubaccountCreateResponseSchema)),
            },
          },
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(NewSubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:api_key/subaccounts/:subaccount_key',
    describeRoute({
      description: 'Get the information of a subaccount specified with its API key.\n',
      operationId: 'retrieveSubaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubaccountResponseSchema)),
            },
          },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/:api_key/subaccounts/:subaccount_key',
    describeRoute({
      description: 'Change one or more properties of a subaccount.\n',
      operationId: 'modifySubaccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubaccountResponseSchema)),
            },
          },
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
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ api_key: Schema.String, subaccount_key: Schema.String }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ModifySubaccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:api_key/transfer-number',
    describeRoute({
      description: 'Transfer number from one account to another.\n',
      operationId: 'transferNumber',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TransferNumberResponseSchema)),
            },
          },
          description: 'Number transfer response',
        },
        '401': UnauthorizedErrorResponse,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    UnprovisionedErrorResponseSchema,
                    InvalidNumberTransferErrorResponseSchema,
                  ]),
                ),
              ),
            },
          },
          description: 'Action is forbidden',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.suspend(
                      () => AccountIdNotFoundErrorContentApplication1jsonSchemaResponse,
                    ),
                    ShortcodeNotFoundSchema,
                  ]),
                ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TransferNumberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
