import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  getSearchQuery: t.Object({
    tagged: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['activity', 'creation', 'votes', 'relevance'], { default: undefined }),
    ),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
    intitle: t.Optional(t.String()),
    nottagged: t.Optional(t.String()),
  }),
  getSearchAdvancedQuery: t.Object({
    tagged: t.Optional(t.String()),
    order: t.Optional(t.UnionEnum(['desc', 'asc'], { default: undefined })),
    max: t.Optional(t.String()),
    min: t.Optional(t.String()),
    sort: t.Optional(
      t.UnionEnum(['activity', 'creation', 'votes', 'relevance'], { default: undefined }),
    ),
    fromdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    todate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    pagesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    callback: t.Optional(t.String()),
    site: t.String(),
    accepted: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    answers: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    body: t.Optional(t.String()),
    closed: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    migrated: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    notice: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    nottagged: t.Optional(t.String()),
    q: t.Optional(t.String()),
    title: t.Optional(t.String()),
    url: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    wiki: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)]),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
