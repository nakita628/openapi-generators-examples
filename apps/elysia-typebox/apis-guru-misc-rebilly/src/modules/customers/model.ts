import { t, type UnwrapSchema } from 'elysia'
import { CustomerSchema, CustomerTimelineSchema, InvoiceSchema } from '../../components/schemas'

export const CustomersModel = {
  GetCustomerCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    q: t.Optional(t.String()),
    expand: t.Optional(t.String()),
    fields: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
  }),
  GetCustomerCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerCollectionResponse200: t.Array(CustomerSchema),
  PostCustomerHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  GetCustomerQuery: t.Object({ expand: t.Optional(t.String()), fields: t.Optional(t.String()) }),
  GetCustomerHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutCustomerParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  PutCustomerHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteCustomerParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  DeleteCustomerQuery: t.Object({ targetCustomerId: t.String() }),
  DeleteCustomerHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerLeadSourceParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetCustomerLeadSourceHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutCustomerLeadSourceParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PutCustomerLeadSourceHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteCustomerLeadSourceParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  DeleteCustomerLeadSourceHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerTimelineCollectionParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetCustomerTimelineCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    q: t.Optional(t.String()),
  }),
  GetCustomerTimelineCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerTimelineCollectionResponse200: t.Array(CustomerTimelineSchema),
  PostCustomerTimelineParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostCustomerTimelineHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerTimelineParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
    messageId: t.String(),
  }),
  GetCustomerTimelineHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteCustomerTimelineParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
    messageId: t.String(),
  }),
  DeleteCustomerTimelineHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerUpcomingInvoiceCollectionParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetCustomerUpcomingInvoiceCollectionQuery: t.Object({ expand: t.Optional(t.String()) }),
  GetCustomerUpcomingInvoiceCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomerUpcomingInvoiceCollectionResponse200: t.Array(InvoiceSchema),
} as const

export type CustomersModel = {
  [k in keyof typeof CustomersModel]: UnwrapSchema<(typeof CustomersModel)[k]>
}
