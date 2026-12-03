import { t, type UnwrapSchema } from 'elysia'
import { CustomFieldSchema } from '../../components/schemas'

export const CustomFieldsModel = {
  GetCustomFieldCollectionParams: t.Object({
    resource: t.UnionEnum(
      [
        'customers',
        'payment-instruments',
        'subscriptions',
        'transactions',
        'websites',
        'products',
        'plans',
        'bump-offers',
      ],
      { default: undefined },
    ),
  }),
  GetCustomFieldCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  GetCustomFieldCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCustomFieldCollectionResponse200: t.Array(CustomFieldSchema, {
    description: 'The list of custom fields.',
  }),
  GetCustomFieldParams: t.Object({
    resource: t.UnionEnum(
      [
        'customers',
        'payment-instruments',
        'subscriptions',
        'transactions',
        'websites',
        'products',
        'plans',
        'bump-offers',
      ],
      { default: undefined },
    ),
    name: t.String({ pattern: '^[\\w-]+$', maxLength: 60 }),
  }),
  GetCustomFieldHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutCustomFieldParams: t.Object({
    resource: t.UnionEnum(
      [
        'customers',
        'payment-instruments',
        'subscriptions',
        'transactions',
        'websites',
        'products',
        'plans',
        'bump-offers',
      ],
      { default: undefined },
    ),
    name: t.String({ pattern: '^[\\w-]+$', maxLength: 60 }),
  }),
  PutCustomFieldHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type CustomFieldsModel = {
  [k in keyof typeof CustomFieldsModel]: UnwrapSchema<(typeof CustomFieldsModel)[k]>
}
