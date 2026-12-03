import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  V1CreateRefundRequestSchema,
  V1EmployeeSchema,
  V1EmployeeRoleSchema,
  V1OrderSchema,
  V1PaymentSchema,
  V1RefundSchema,
  V1SettlementSchema,
  V1UpdateOrderRequestSchema,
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

export const v1Handler = new Hono()
  .get(
    '/v1/me/employees',
    describeRoute({
      description: "Provides summary information for all of a business's employees.",
      operationId: 'ListEmployees',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(V1EmployeeSchema))),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'ListEmployees',
      tags: ['V1Employees'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(Type.String()),
          begin_updated_at: Type.Optional(Type.String()),
          end_updated_at: Type.Optional(Type.String()),
          begin_created_at: Type.Optional(Type.String()),
          end_created_at: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          external_id: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          batch_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/employees',
    describeRoute({
      description:
        " Use the CreateEmployee endpoint to add an employee to a Square\naccount. Employees created with the Connect API have an initial status\nof `INACTIVE`. Inactive employees cannot sign in to Square Point of Sale\nuntil they are activated from the Square Dashboard. Employee status\ncannot be changed with the Connect API.\n\nEmployee entities cannot be deleted. To disable employee profiles,\nset the employee's status to <code>INACTIVE</code>",
      operationId: 'CreateEmployee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1EmployeeSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'CreateEmployee',
      tags: ['V1Employees'],
    }),
    validator('json', toStandardSchemaV1(V1EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/employees/:employee_id',
    describeRoute({
      description: 'Provides the details for a single employee.',
      operationId: 'RetrieveEmployee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1EmployeeSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'RetrieveEmployee',
      tags: ['V1Employees'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ employee_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/employees/:employee_id',
    describeRoute({
      description: '',
      operationId: 'UpdateEmployee',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1EmployeeSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'UpdateEmployee',
      tags: ['V1Employees'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ employee_id: Type.String() }))),
    validator('json', toStandardSchemaV1(V1EmployeeSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles',
    describeRoute({
      description: "Provides summary information for all of a business's employee roles.",
      operationId: 'ListEmployeeRoles',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(V1EmployeeRoleSchema))),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'ListEmployeeRoles',
      tags: ['V1Employees'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          batch_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/roles',
    describeRoute({
      description:
        'Creates an employee role you can then assign to employees.\n\nSquare accounts can include any number of roles that can be assigned to\nemployees. These roles define the actions and permissions granted to an\nemployee with that role. For example, an employee with a "Shift Manager"\nrole might be able to issue refunds in Square Point of Sale, whereas an\nemployee with a "Clerk" role might not.\n\nRoles are assigned with the [V1UpdateEmployee](https://developer.squareup.com/reference/square_2021-08-18/v1-employees-api/update-employee-role)\nendpoint. An employee can have only one role at a time.\n\nIf an employee has no role, they have none of the permissions associated\nwith roles. All employees can accept payments with Square Point of Sale.',
      operationId: 'CreateEmployeeRole',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1EmployeeRoleSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'CreateEmployeeRole',
      tags: ['V1Employees'],
    }),
    validator('json', toStandardSchemaV1(V1EmployeeRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/me/roles/:role_id',
    describeRoute({
      description: 'Provides the details for a single employee role.',
      operationId: 'RetrieveEmployeeRole',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1EmployeeRoleSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
      summary: 'RetrieveEmployeeRole',
      tags: ['V1Employees'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/me/roles/:role_id',
    describeRoute({
      description: 'Modifies the details of an employee role.',
      operationId: 'UpdateEmployeeRole',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1EmployeeRoleSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
      summary: 'UpdateEmployeeRole',
      tags: ['V1Employees'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ role_id: Type.String() }))),
    validator('json', toStandardSchemaV1(V1EmployeeRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders',
    describeRoute({
      description: "Provides summary information for a merchant's online store orders.",
      operationId: 'ListOrders',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(V1OrderSchema))) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_READ'] }],
      summary: 'ListOrders',
      tags: ['V1Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          batch_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/orders/:order_id',
    describeRoute({
      description:
        "Provides comprehensive information for a single online store order, including the order's history.",
      operationId: 'RetrieveOrder',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(V1OrderSchema)) } },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_READ'] }],
      summary: 'RetrieveOrder',
      tags: ['V1Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ location_id: Type.String(), order_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/:location_id/orders/:order_id',
    describeRoute({
      description:
        'Updates the details of an online store order. Every update you perform on an order corresponds to one of three actions:',
      operationId: 'UpdateOrder',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(V1OrderSchema)) } },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['ORDERS_WRITE'] }],
      summary: 'UpdateOrder',
      tags: ['V1Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ location_id: Type.String(), order_id: Type.String() })),
    ),
    validator('json', toStandardSchemaV1(V1UpdateOrderRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments',
    describeRoute({
      description:
        'Provides summary information for all payments taken for a given\nSquare account during a date range. Date ranges cannot exceed 1 year in\nlength. See Date ranges for details of inclusive and exclusive dates.\n\n*Note**: Details for payments processed with Square Point of Sale while\nin offline mode may not be transmitted to Square for up to 72 hours.\nOffline payments have a `created_at` value that reflects the time the\npayment was originally processed, not the time it was subsequently\ntransmitted to Square. Consequently, the ListPayments endpoint might\nlist an offline payment chronologically between online payments that\nwere seen in a previous request.',
      operationId: 'ListPayments',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(V1PaymentSchema))),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListPayments',
      tags: ['V1Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(Type.String()),
          begin_time: Type.Optional(Type.String()),
          end_time: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          batch_token: Type.Optional(Type.String()),
          include_partial: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/payments/:payment_id',
    describeRoute({
      description: 'Provides comprehensive information for a single payment.',
      operationId: 'RetrievePayment',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1PaymentSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'RetrievePayment',
      tags: ['V1Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ location_id: Type.String(), payment_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/refunds',
    describeRoute({
      description:
        "Provides the details for all refunds initiated by a merchant or any of the merchant's mobile staff during a date range. Date ranges cannot exceed one year in length.",
      operationId: 'ListRefunds',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(V1RefundSchema))),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_READ'] }],
      summary: 'ListRefunds',
      tags: ['V1Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(Type.String()),
          begin_time: Type.Optional(Type.String()),
          end_time: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          batch_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/:location_id/refunds',
    describeRoute({
      description:
        'Issues a refund for a previously processed payment. You must issue\na refund within 60 days of the associated payment.\n\nYou cannot issue a partial refund for a split tender payment. You must\ninstead issue a full or partial refund for a particular tender, by\nproviding the applicable tender id to the V1CreateRefund endpoint.\nIssuing a full refund for a split tender payment refunds all tenders\nassociated with the payment.\n\nIssuing a refund for a card payment is not reversible. For development\npurposes, you can create fake cash payments in Square Point of Sale and\nrefund them.',
      operationId: 'CreateRefund',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(V1RefundSchema)) } },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
      summary: 'CreateRefund',
      tags: ['V1Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location_id: Type.String() }))),
    validator('json', toStandardSchemaV1(V1CreateRefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements',
    describeRoute({
      description:
        'Provides summary information for all deposits and withdrawals\ninitiated by Square to a linked bank account during a date range. Date\nranges cannot exceed one year in length.\n\n*Note**: the ListSettlements endpoint does not provide entry\ninformation.',
      operationId: 'ListSettlements',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(V1SettlementSchema))),
            },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['SETTLEMENTS_READ'] }],
      summary: 'ListSettlements',
      tags: ['V1Transactions'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ location_id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          order: Type.Optional(Type.String()),
          begin_time: Type.Optional(Type.String()),
          end_time: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(Type.String()),
          batch_token: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/:location_id/settlements/:settlement_id',
    describeRoute({
      description:
        'Provides comprehensive information for a single settlement.\n\nThe returned `Settlement` objects include an `entries` field that lists\nthe transactions that contribute to the settlement total. Most\nsettlement entries correspond to a payment payout, but settlement\nentries are also generated for less common events, like refunds, manual\nadjustments, or chargeback holds.\n\nSquare initiates its regular deposits as indicated in the\n[Deposit Options with Square](https://squareup.com/help/us/en/article/3807)\nhelp article. Details for a regular deposit are usually not available\nfrom Connect API endpoints before 10 p.m. PST the same day.\n\nSquare does not know when an initiated settlement **completes**, only\nwhether it has failed. A completed settlement is typically reflected in\na bank account within 3 business days, but in exceptional cases it may\ntake longer.',
      operationId: 'RetrieveSettlement',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(V1SettlementSchema)) },
          },
          description: 'Success',
        },
      },
      security: [{ oauth2: ['SETTLEMENTS_READ'] }],
      summary: 'RetrieveSettlement',
      tags: ['V1Transactions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ location_id: Type.String(), settlement_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
