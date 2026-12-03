import { t, type UnwrapSchema } from 'elysia'
import { CouponRedemptionSchema } from '../../components/schemas'

export const CouponsRedemptionsModel = {
  GetCouponRedemptionCollectionQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    q: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
  }),
  GetCouponRedemptionCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCouponRedemptionCollectionResponse200: t.Array(CouponRedemptionSchema),
  PostCouponRedemptionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetCouponRedemptionParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetCouponRedemptionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostCouponRedemptionCancellationParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostCouponRedemptionCancellationHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type CouponsRedemptionsModel = {
  [k in keyof typeof CouponsRedemptionsModel]: UnwrapSchema<(typeof CouponsRedemptionsModel)[k]>
}
