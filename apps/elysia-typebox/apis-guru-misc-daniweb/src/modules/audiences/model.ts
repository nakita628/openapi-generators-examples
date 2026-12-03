import { t, type UnwrapSchema } from 'elysia'

export const AudiencesModel = {
  getAudiencesQuery: t.Object({
    offset: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 0 }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
  getAudiencesByIDParams: t.Object({
    ID: t.Array(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }), { maxItems: 100 }),
  }),
  postAudiencesByIDMembershipsParams: t.Object({
    ID: t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 }),
  }),
} as const

export type AudiencesModel = {
  [k in keyof typeof AudiencesModel]: UnwrapSchema<(typeof AudiencesModel)[k]>
}
