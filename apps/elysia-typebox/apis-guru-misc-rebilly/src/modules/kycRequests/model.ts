import { t, type UnwrapSchema } from 'elysia'
import { KycRequestSchema } from '../../components/schemas'

export const KycRequestsModel = {
  GetKycRequestCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
  }),
  GetKycRequestCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetKycRequestCollectionResponse200: t.Array(KycRequestSchema),
  PostKycRequestHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetKycRequestParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  GetKycRequestHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  DeleteKycRequestParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  DeleteKycRequestHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PatchKycRequestParams: t.Object({ id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }) }),
  PatchKycRequestHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PatchKycRequestBody: t.Intersect([
    t.Object({ customerId: t.ReadonlyOptional(t.Unknown()) }),
    KycRequestSchema,
  ]),
} as const

export type KycRequestsModel = {
  [k in keyof typeof KycRequestsModel]: UnwrapSchema<(typeof KycRequestsModel)[k]>
}
