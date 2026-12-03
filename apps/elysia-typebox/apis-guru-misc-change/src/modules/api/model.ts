import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  getApiV1DonationsCarbon_calculateQuery: t.Object({
    origin_address: t.Optional(t.Number()),
    destination_address: t.Optional(t.Number()),
    distance_mi: t.Optional(t.Number()),
    weight_lb: t.Number(),
    transportation_method: t.Optional(
      t.UnionEnum(['air', 'truck', 'rail', 'sea'], { default: undefined }),
    ),
  }),
  getApiV1DonationsCarbon_statsQuery: t.Object({ id: t.Optional(t.Number()) }),
  postApiV1DonationsCreateQuery: t.Object({
    amount: t.String(),
    nonprofit_id: t.String(),
    funding_source: t.UnionEnum(['merchant', 'customer'], { default: undefined }),
    zip_code: t.Optional(t.String()),
  }),
  getApiV1DonationsCrypto_calculateQuery: t.Object({
    count: t.Optional(t.Number()),
    currency: t.UnionEnum(['eth', 'btc'], { default: undefined }),
  }),
  getApiV1DonationsIndexQuery: t.Object({ page: t.Optional(t.Number()) }),
  getApiV1DonationsShowQuery: t.Object({ id: t.String() }),
  getApiV1NonprofitsListQuery: t.Object({
    name: t.Optional(t.String()),
    page: t.Optional(t.Number()),
  }),
  getApiV1NonprofitsShowQuery: t.Object({ id: t.String() }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
