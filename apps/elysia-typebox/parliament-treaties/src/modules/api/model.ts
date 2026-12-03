import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  GetBusinessItemByIdParams: t.Object({
    id: t.Union([t.String({ description: 'Business item with the ID specified' }), t.Null()]),
  }),
  GetTreatiesQuery: t.Object({
    SearchText: t.Optional(
      t.Union([
        t.String({ description: 'Treaties which contains the search text specified' }),
        t.Null(),
      ]),
    ),
    GovernmentOrganisationId: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Integer({
                format: 'int32',
                minimum: 1,
                maximum: 2147483647,
                description: 'Treaties with the government organisation id specified',
              }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    Series: t.Optional(
      t.UnionEnum(
        [
          'CountrySeriesMembership',
          'EuropeanUnionSeriesMembership',
          'MiscellaneousSeriesMembership',
        ],
        { default: undefined },
      ),
    ),
    ParliamentaryProcess: t.Optional(
      t.UnionEnum(['NotConcluded', 'Concluded'], { default: undefined }),
    ),
    DebateScheduled: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Treaties which contain a scheduled debate' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    MotionToNotRatify: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Treaties which contain a motion to not ratify' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    RecommendedNotRatify: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([
              t.Boolean({ description: 'Treaties which are recommended to not ratify' }),
              t.Null(),
            ]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    House: t.Optional(t.UnionEnum(['Commons', 'Lords'], { default: undefined })),
    Skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'The number of records to skip from the first, default is 0',
      }),
    ),
    Take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: 0,
        maximum: 2147483647,
        description: 'The number of records to return, default is 20',
      }),
    ),
  }),
  GetTreatyByIdParams: t.Object({
    id: t.Union([t.String({ description: 'Treaty with ID specified' }), t.Null()]),
  }),
  GetBusinessItemsByTreatyIdParams: t.Object({
    id: t.Union([
      t.String({ description: 'Business items belonging to treaty with the ID specified' }),
      t.Null(),
    ]),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
