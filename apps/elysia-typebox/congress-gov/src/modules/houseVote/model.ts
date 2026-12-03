import { t, type UnwrapSchema } from 'elysia'

export const HouseVoteModel = {
  getHouseVotesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseVotesByCongressParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
  }),
  getHouseVotesByCongressQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseVotesByCongressAndSessionParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    session: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
  }),
  getHouseVotesByCongressAndSessionQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseVoteByCongressSessionAndVoteNumberParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    session: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    voteNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getHouseVoteByCongressSessionAndVoteNumberQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getHouseVoteMemberVotesParams: t.Object({
    congress: t.Integer({ format: 'int32', minimum: 1, maximum: 119 }),
    session: t
      .Transform(
        t.Union([
          t.Union([t.Literal('1'), t.Literal('2')]),
          t.UnionEnum([1, 2], { default: undefined }),
        ]),
      )
      .Decode((v): 1 | 2 => (typeof v === 'string' ? JSON.parse(v) : v))
      .Encode((v) => v),
    voteNumber: t.Integer({ maximum: 9007199254740991 }),
  }),
  getHouseVoteMemberVotesQuery: t.Object({
    format: t.Optional(t.UnionEnum(['xml', 'json'], { default: 'xml' })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
} as const

export type HouseVoteModel = {
  [k in keyof typeof HouseVoteModel]: UnwrapSchema<(typeof HouseVoteModel)[k]>
}
