import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ListBalanceTransfersResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String(),
          end_date: Type.Optional(Type.String()),
          subaccount: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(TransferBalanceResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator('json', toStandardSchemaV1(TransferBalanceOrCreditRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ListCreditTransfersResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String(),
          end_date: Type.Optional(Type.String()),
          subaccount: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(TransferCreditResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator('json', toStandardSchemaV1(TransferBalanceOrCreditRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(SubaccountsAllResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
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
              schema: resolver(toStandardSchemaV1(SubaccountCreateResponseSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator('json', toStandardSchemaV1(NewSubaccountRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ api_key: Type.String(), subaccount_key: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SubaccountResponseSchema)) },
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
      toStandardSchemaV1(Type.Object({ api_key: Type.String(), subaccount_key: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(ModifySubaccountRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(TransferNumberResponseSchema)),
            },
          },
          description: 'Number transfer response',
        },
        '401': UnauthorizedErrorResponse,
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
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
                toStandardSchemaV1(
                  Type.Union([
                    AccountIdNotFoundErrorContentApplication1jsonSchemaResponse,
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
    validator('param', toStandardSchemaV1(Type.Object({ api_key: Type.String() }))),
    validator('json', toStandardSchemaV1(TransferNumberRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
