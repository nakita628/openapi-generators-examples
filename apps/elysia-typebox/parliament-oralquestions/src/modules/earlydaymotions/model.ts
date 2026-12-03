import { t, type UnwrapSchema } from 'elysia'

export const EarlydaymotionsModel = {
  getEarlyDayMotionsListQuery: t.Object({
    'parameters.edmIds': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    'parameters.uINWithAmendmentSuffix': t.Optional(t.String()),
    'parameters.searchTerm': t.Optional(t.String()),
    'parameters.currentStatusDateStart': t.Optional(t.Date()),
    'parameters.currentStatusDateEnd': t.Optional(t.Date()),
    'parameters.isPrayer': t.Optional(t.Boolean()),
    'parameters.memberId': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'parameters.includeSponsoredByMember': t.Optional(t.Boolean()),
    'parameters.tabledStartDate': t.Optional(t.Date()),
    'parameters.tabledEndDate': t.Optional(t.Date()),
    'parameters.statuses': t.Optional(
      t.Array(t.UnionEnum(['Published', 'Withdrawn'], { default: undefined })),
    ),
    'parameters.orderBy': t.Optional(
      t.UnionEnum(
        [
          'DateTabledAsc',
          'DateTabledDesc',
          'TitleAsc',
          'TitleDesc',
          'SignatureCountAsc',
          'SignatureCountDesc',
        ],
        { default: undefined },
      ),
    ),
    'parameters.skip': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'parameters.take': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
} as const

export type EarlydaymotionsModel = {
  [k in keyof typeof EarlydaymotionsModel]: UnwrapSchema<(typeof EarlydaymotionsModel)[k]>
}
