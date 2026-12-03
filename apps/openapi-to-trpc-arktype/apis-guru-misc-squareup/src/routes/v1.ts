import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  V1EmployeeRoleSchema,
  V1EmployeeSchema,
  V1MoneySchema,
  V1OrderSchema,
  V1PaymentSchema,
  V1RefundSchema,
  V1SettlementSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1MeEmployees: t.procedure
    .input(
      type({
        'order?': 'string',
        'begin_updated_at?': 'string',
        'end_updated_at?': 'string',
        'begin_created_at?': 'string',
        'end_created_at?': 'string',
        'status?': 'string',
        'external_id?': 'string',
        'limit?': 'number.integer',
        'batch_token?': 'string',
      }),
    )
    .output(type(V1EmployeeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeEmployees: t.procedure
    .input(V1EmployeeSchema)
    .output(V1EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeEmployeesEmployeeId: t.procedure
    .input(type({ employee_id: 'string' }))
    .output(V1EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeEmployeesEmployeeId: t.procedure
    .input(
      type({
        employee_id: 'string',
        'authorized_location_ids?': type('string[]').describe(
          'The IDs of the locations the employee is allowed to clock in at.',
        ),
        'created_at?': type('string').describe(
          'The time when the employee entity was created, in ISO 8601 format.',
        ),
        'email?': type('string').describe("The employee's email address."),
        'external_id?': type('string').describe(
          'An ID the merchant can set to associate the employee with an entity in another system.',
        ),
        first_name: type('string').describe("The employee's first name."),
        'id?': type('string').describe("The employee's unique ID."),
        last_name: type('string').describe("The employee's last name."),
        'role_ids?': type('string[]').describe(
          "The ids of the employee's associated roles. Currently, you can specify only one or zero roles per employee.",
        ),
        'status?': type('string').describe(
          'Whether the employee is ACTIVE or INACTIVE. Inactive employees cannot sign in to Square Register.Merchants update this field from the Square Dashboard.',
        ),
        'updated_at?': type('string').describe(
          'The time when the employee entity was most recently updated, in ISO 8601 format.',
        ),
      }),
    )
    .output(V1EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRoles: t.procedure
    .input(type({ 'order?': 'string', 'limit?': 'number.integer', 'batch_token?': 'string' }))
    .output(type(V1EmployeeRoleSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeRoles: t.procedure
    .input(V1EmployeeRoleSchema)
    .output(V1EmployeeRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRolesRoleId: t.procedure
    .input(type({ role_id: 'string' }))
    .output(V1EmployeeRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeRolesRoleId: t.procedure
    .input(
      type({
        role_id: 'string',
        'created_at?': type('string').describe(
          'The time when the employee entity was created, in ISO 8601 format. Is set by Square when the Role is created.',
        ),
        'id?': type('string').describe("The role's unique ID, Can only be set by Square."),
        'is_owner?': type('boolean').describe(
          'If true, employees with this role have all permissions, regardless of the values indicated in permissions.',
        ),
        name: type('string').describe("The role's merchant-defined name."),
        permissions: type('string[]').describe("The role's permissions."),
        'updated_at?': type('string').describe(
          'The time when the employee entity was most recently updated, in ISO 8601 format. Is set by Square when the Role updated.',
        ),
      }),
    )
    .output(V1EmployeeRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrders: t.procedure
    .input(
      type({
        location_id: 'string',
        'order?': 'string',
        'limit?': 'number.integer',
        'batch_token?': 'string',
      }),
    )
    .output(type(V1OrderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrdersOrderId: t.procedure
    .input(type({ location_id: 'string', order_id: 'string' }))
    .output(V1OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LocationIdOrdersOrderId: t.procedure
    .input(
      type({
        location_id: 'string',
        order_id: 'string',
        action: type('string').describe(
          'The action to perform on the order (COMPLETE, CANCEL, or REFUND).',
        ),
        'canceled_note?': type('string').describe(
          'A merchant-specified note about the canceling of the order. Only valid if action is CANCEL.',
        ),
        'completed_note?': type('string').describe(
          'A merchant-specified note about the completion of the order. Only valid if action is COMPLETE.',
        ),
        'refunded_note?': type('string').describe(
          'A merchant-specified note about the refunding of the order. Only valid if action is REFUND.',
        ),
        'shipped_tracking_number?': type('string').describe(
          'The tracking number of the shipment associated with the order. Only valid if action is COMPLETE.',
        ),
      }),
    )
    .output(V1OrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPayments: t.procedure
    .input(
      type({
        location_id: 'string',
        'order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': 'number.integer',
        'batch_token?': 'string',
        'include_partial?': 'boolean',
      }),
    )
    .output(type(V1PaymentSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPaymentsPaymentId: t.procedure
    .input(type({ location_id: 'string', payment_id: 'string' }))
    .output(V1PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdRefunds: t.procedure
    .input(
      type({
        location_id: 'string',
        'order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': 'number.integer',
        'batch_token?': 'string',
      }),
    )
    .output(type(V1RefundSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LocationIdRefunds: t.procedure
    .input(
      type({
        location_id: 'string',
        payment_id: type('string').describe(
          'The ID of the payment to refund. If you are creating a `PARTIAL`\nrefund for a split tender payment, instead provide the id of the\nparticular tender you want to refund.',
        ),
        reason: type('string').describe('The reason for the refund.'),
        'refunded_money?': V1MoneySchema,
        'request_idempotence_key?': type('string').describe(
          'An optional key to ensure idempotence if you issue the same PARTIAL refund request more than once.',
        ),
        type: type('string').describe('The type of refund (FULL or PARTIAL).'),
      }),
    )
    .output(V1RefundSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlements: t.procedure
    .input(
      type({
        location_id: 'string',
        'order?': 'string',
        'begin_time?': 'string',
        'end_time?': 'string',
        'limit?': 'number.integer',
        'status?': 'string',
        'batch_token?': 'string',
      }),
    )
    .output(type(V1SettlementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlementsSettlementId: t.procedure
    .input(type({ location_id: 'string', settlement_id: 'string' }))
    .output(V1SettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
