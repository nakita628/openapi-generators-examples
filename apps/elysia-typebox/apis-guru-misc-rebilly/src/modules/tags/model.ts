import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagsModel = {
  GetTagCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    q: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
  }),
  GetTagCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetTagCollectionResponse200: t.Array(TagSchema),
  PostTagHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetTagParams: t.Object({ tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) }),
  GetTagHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteTagParams: t.Object({ tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) }),
  DeleteTagHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PatchTagParams: t.Object({ tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) }),
  PatchTagHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostTagCustomerCollectionParams: t.Object({ tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }) }),
  PostTagCustomerCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostTagCustomerCollectionBody: t.Object({
    customerIds: t.Array(t.String(), {
      minItems: 1,
      maxItems: 1000,
      description: 'The list of customer IDs.',
    }),
  }),
  DeleteTagCustomerCollectionParams: t.Object({
    tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
  }),
  DeleteTagCustomerCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteTagCustomerCollectionBody: t.Object({
    customerIds: t.Array(t.String(), {
      minItems: 1,
      maxItems: 1000,
      description: 'The list of customer IDs.',
    }),
  }),
  PostTagCustomerParams: t.Object({
    tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
    customerId: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostTagCustomerHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteTagCustomerParams: t.Object({
    tag: t.String({ pattern: '^[@~\\-\\.\\w\\s]+$' }),
    customerId: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  DeleteTagCustomerHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type TagsModel = { [k in keyof typeof TagsModel]: UnwrapSchema<(typeof TagsModel)[k]> }
