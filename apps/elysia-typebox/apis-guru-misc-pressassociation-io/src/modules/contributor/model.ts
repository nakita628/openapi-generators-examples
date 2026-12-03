import { t, type UnwrapSchema } from 'elysia'

export const ContributorModel = {
  listContributorQuery: t.Object({
    updatedAfter: t.Optional(
      t.String({ pattern: 'date-time', default: '2015-05-05T00:00:00.000Z' }),
    ),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 100 }),
    ),
    aliases: t.Optional(t.Boolean({ default: true })),
  }),
  listContributorResponse200: t.Object({}),
  getContributorParams: t.Object({ contributorId: t.String() }),
  getContributorQuery: t.Object({ aliases: t.Optional(t.Boolean({ default: true })) }),
  getContributorResponse200: t.Object({}),
} as const

export type ContributorModel = {
  [k in keyof typeof ContributorModel]: UnwrapSchema<(typeof ContributorModel)[k]>
}
