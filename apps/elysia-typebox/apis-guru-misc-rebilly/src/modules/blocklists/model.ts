import { t, type UnwrapSchema } from 'elysia'
import { BlocklistSchema } from '../../components/schemas'

export const BlocklistsModel = {
  GetBlocklistCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    sort: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.String()),
    q: t.Optional(t.String()),
  }),
  GetBlocklistCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetBlocklistCollectionResponse200: t.Array(BlocklistSchema),
  PostBlocklistHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetBlocklistParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  GetBlocklistHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PutBlocklistParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  PutBlocklistHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteBlocklistParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  DeleteBlocklistHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type BlocklistsModel = {
  [k in keyof typeof BlocklistsModel]: UnwrapSchema<(typeof BlocklistsModel)[k]>
}
