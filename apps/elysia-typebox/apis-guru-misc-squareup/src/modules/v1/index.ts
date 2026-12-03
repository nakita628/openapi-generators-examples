import { Elysia } from 'elysia'
import {
  AddressSchema,
  DeviceSchema,
  ErrorSchema,
  V1CreateRefundRequestSchema,
  V1EmployeeSchema,
  V1EmployeeRoleSchema,
  V1MoneySchema,
  V1OrderSchema,
  V1OrderHistoryEntrySchema,
  V1PaymentSchema,
  V1PaymentDiscountSchema,
  V1PaymentItemDetailSchema,
  V1PaymentItemizationSchema,
  V1PaymentModifierSchema,
  V1PaymentSurchargeSchema,
  V1PaymentTaxSchema,
  V1RefundSchema,
  V1SettlementSchema,
  V1SettlementEntrySchema,
  V1TenderSchema,
  V1UpdateOrderRequestSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    Address: AddressSchema,
    Device: DeviceSchema,
    Error: ErrorSchema,
    V1CreateRefundRequest: V1CreateRefundRequestSchema,
    V1Employee: V1EmployeeSchema,
    V1EmployeeRole: V1EmployeeRoleSchema,
    V1Money: V1MoneySchema,
    V1Order: V1OrderSchema,
    V1OrderHistoryEntry: V1OrderHistoryEntrySchema,
    V1Payment: V1PaymentSchema,
    V1PaymentDiscount: V1PaymentDiscountSchema,
    V1PaymentItemDetail: V1PaymentItemDetailSchema,
    V1PaymentItemization: V1PaymentItemizationSchema,
    V1PaymentModifier: V1PaymentModifierSchema,
    V1PaymentSurcharge: V1PaymentSurchargeSchema,
    V1PaymentTax: V1PaymentTaxSchema,
    V1Refund: V1RefundSchema,
    V1Settlement: V1SettlementSchema,
    V1SettlementEntry: V1SettlementEntrySchema,
    V1Tender: V1TenderSchema,
    V1UpdateOrderRequest: V1UpdateOrderRequestSchema,
  })
  .get('/v1/me/employees', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListEmployeesQuery,
    response: { 200: V1Model.ListEmployeesResponse200 },
    detail: {
      tags: ['V1Employees'],
      summary: 'ListEmployees',
      description: "Provides summary information for all of a business's employees.",
      operationId: 'ListEmployees',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .post('/v1/me/employees', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'V1Employee',
    response: { 200: 'V1Employee' },
    detail: {
      tags: ['V1Employees'],
      summary: 'CreateEmployee',
      description:
        " Use the CreateEmployee endpoint to add an employee to a Square\naccount. Employees created with the Connect API have an initial status\nof `INACTIVE`. Inactive employees cannot sign in to Square Point of Sale\nuntil they are activated from the Square Dashboard. Employee status\ncannot be changed with the Connect API.\n\nEmployee entities cannot be deleted. To disable employee profiles,\nset the employee's status to <code>INACTIVE</code>",
      operationId: 'CreateEmployee',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .get('/v1/me/employees/:employee_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.RetrieveEmployeeParams,
    response: { 200: 'V1Employee' },
    detail: {
      tags: ['V1Employees'],
      summary: 'RetrieveEmployee',
      description: 'Provides the details for a single employee.',
      operationId: 'RetrieveEmployee',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .put('/v1/me/employees/:employee_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.UpdateEmployeeParams,
    body: 'V1Employee',
    response: { 200: 'V1Employee' },
    detail: {
      tags: ['V1Employees'],
      summary: 'UpdateEmployee',
      operationId: 'UpdateEmployee',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .get('/v1/me/roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.ListEmployeeRolesQuery,
    response: { 200: V1Model.ListEmployeeRolesResponse200 },
    detail: {
      tags: ['V1Employees'],
      summary: 'ListEmployeeRoles',
      description: "Provides summary information for all of a business's employee roles.",
      operationId: 'ListEmployeeRoles',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .post('/v1/me/roles', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'V1EmployeeRole',
    response: { 200: 'V1EmployeeRole' },
    detail: {
      tags: ['V1Employees'],
      summary: 'CreateEmployeeRole',
      description:
        'Creates an employee role you can then assign to employees.\n\nSquare accounts can include any number of roles that can be assigned to\nemployees. These roles define the actions and permissions granted to an\nemployee with that role. For example, an employee with a "Shift Manager"\nrole might be able to issue refunds in Square Point of Sale, whereas an\nemployee with a "Clerk" role might not.\n\nRoles are assigned with the [V1UpdateEmployee](https://developer.squareup.com/reference/square_2021-08-18/v1-employees-api/update-employee-role)\nendpoint. An employee can have only one role at a time.\n\nIf an employee has no role, they have none of the permissions associated\nwith roles. All employees can accept payments with Square Point of Sale.',
      operationId: 'CreateEmployeeRole',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .get('/v1/me/roles/:role_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.RetrieveEmployeeRoleParams,
    response: { 200: 'V1EmployeeRole' },
    detail: {
      tags: ['V1Employees'],
      summary: 'RetrieveEmployeeRole',
      description: 'Provides the details for a single employee role.',
      operationId: 'RetrieveEmployeeRole',
      security: [{ oauth2: ['EMPLOYEES_READ'] }],
    },
  })
  .put('/v1/me/roles/:role_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.UpdateEmployeeRoleParams,
    body: 'V1EmployeeRole',
    response: { 200: 'V1EmployeeRole' },
    detail: {
      tags: ['V1Employees'],
      summary: 'UpdateEmployeeRole',
      description: 'Modifies the details of an employee role.',
      operationId: 'UpdateEmployeeRole',
      security: [{ oauth2: ['EMPLOYEES_WRITE'] }],
    },
  })
  .get('/v1/:location_id/orders', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ListOrdersParams,
    query: V1Model.ListOrdersQuery,
    response: { 200: V1Model.ListOrdersResponse200 },
    detail: {
      tags: ['V1Transactions'],
      summary: 'ListOrders',
      description: "Provides summary information for a merchant's online store orders.",
      operationId: 'ListOrders',
      security: [{ oauth2: ['ORDERS_READ'] }],
    },
  })
  .get('/v1/:location_id/orders/:order_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.RetrieveOrderParams,
    response: { 200: 'V1Order' },
    detail: {
      tags: ['V1Transactions'],
      summary: 'RetrieveOrder',
      description:
        "Provides comprehensive information for a single online store order, including the order's history.",
      operationId: 'RetrieveOrder',
      security: [{ oauth2: ['ORDERS_READ'] }],
    },
  })
  .put('/v1/:location_id/orders/:order_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.UpdateOrderParams,
    body: 'V1UpdateOrderRequest',
    response: { 200: 'V1Order' },
    detail: {
      tags: ['V1Transactions'],
      summary: 'UpdateOrder',
      description:
        'Updates the details of an online store order. Every update you perform on an order corresponds to one of three actions:',
      operationId: 'UpdateOrder',
      security: [{ oauth2: ['ORDERS_WRITE'] }],
    },
  })
  .get('/v1/:location_id/payments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ListPaymentsParams,
    query: V1Model.ListPaymentsQuery,
    response: { 200: V1Model.ListPaymentsResponse200 },
    detail: {
      tags: ['V1Transactions'],
      summary: 'ListPayments',
      description:
        'Provides summary information for all payments taken for a given\nSquare account during a date range. Date ranges cannot exceed 1 year in\nlength. See Date ranges for details of inclusive and exclusive dates.\n\n*Note**: Details for payments processed with Square Point of Sale while\nin offline mode may not be transmitted to Square for up to 72 hours.\nOffline payments have a `created_at` value that reflects the time the\npayment was originally processed, not the time it was subsequently\ntransmitted to Square. Consequently, the ListPayments endpoint might\nlist an offline payment chronologically between online payments that\nwere seen in a previous request.',
      operationId: 'ListPayments',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .get('/v1/:location_id/payments/:payment_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.RetrievePaymentParams,
    response: { 200: 'V1Payment' },
    detail: {
      tags: ['V1Transactions'],
      summary: 'RetrievePayment',
      description: 'Provides comprehensive information for a single payment.',
      operationId: 'RetrievePayment',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .get('/v1/:location_id/refunds', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ListRefundsParams,
    query: V1Model.ListRefundsQuery,
    response: { 200: V1Model.ListRefundsResponse200 },
    detail: {
      tags: ['V1Transactions'],
      summary: 'ListRefunds',
      description:
        "Provides the details for all refunds initiated by a merchant or any of the merchant's mobile staff during a date range. Date ranges cannot exceed one year in length.",
      operationId: 'ListRefunds',
      security: [{ oauth2: ['PAYMENTS_READ'] }],
    },
  })
  .post('/v1/:location_id/refunds', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.CreateRefundParams,
    body: 'V1CreateRefundRequest',
    response: { 200: 'V1Refund' },
    detail: {
      tags: ['V1Transactions'],
      summary: 'CreateRefund',
      description:
        'Issues a refund for a previously processed payment. You must issue\na refund within 60 days of the associated payment.\n\nYou cannot issue a partial refund for a split tender payment. You must\ninstead issue a full or partial refund for a particular tender, by\nproviding the applicable tender id to the V1CreateRefund endpoint.\nIssuing a full refund for a split tender payment refunds all tenders\nassociated with the payment.\n\nIssuing a refund for a card payment is not reversible. For development\npurposes, you can create fake cash payments in Square Point of Sale and\nrefund them.',
      operationId: 'CreateRefund',
      security: [{ oauth2: ['PAYMENTS_WRITE'] }],
    },
  })
  .get('/v1/:location_id/settlements', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.ListSettlementsParams,
    query: V1Model.ListSettlementsQuery,
    response: { 200: V1Model.ListSettlementsResponse200 },
    detail: {
      tags: ['V1Transactions'],
      summary: 'ListSettlements',
      description:
        'Provides summary information for all deposits and withdrawals\ninitiated by Square to a linked bank account during a date range. Date\nranges cannot exceed one year in length.\n\n*Note**: the ListSettlements endpoint does not provide entry\ninformation.',
      operationId: 'ListSettlements',
      security: [{ oauth2: ['SETTLEMENTS_READ'] }],
    },
  })
  .get('/v1/:location_id/settlements/:settlement_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V1Model.RetrieveSettlementParams,
    response: { 200: 'V1Settlement' },
    detail: {
      tags: ['V1Transactions'],
      summary: 'RetrieveSettlement',
      description:
        'Provides comprehensive information for a single settlement.\n\nThe returned `Settlement` objects include an `entries` field that lists\nthe transactions that contribute to the settlement total. Most\nsettlement entries correspond to a payment payout, but settlement\nentries are also generated for less common events, like refunds, manual\nadjustments, or chargeback holds.\n\nSquare initiates its regular deposits as indicated in the\n[Deposit Options with Square](https://squareup.com/help/us/en/article/3807)\nhelp article. Details for a regular deposit are usually not available\nfrom Connect API endpoints before 10 p.m. PST the same day.\n\nSquare does not know when an initiated settlement **completes**, only\nwhether it has failed. A completed settlement is typically reflected in\na bank account within 3 business days, but in exceptional cases it may\ntake longer.',
      operationId: 'RetrieveSettlement',
      security: [{ oauth2: ['SETTLEMENTS_READ'] }],
    },
  })
