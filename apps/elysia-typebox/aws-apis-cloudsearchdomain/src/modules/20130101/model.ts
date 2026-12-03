import { t, type UnwrapSchema } from 'elysia'

export const _20130101Model = {
  SearchQuery: t.Object({
    cursor: t.Optional(t.String()),
    expr: t.Optional(t.String()),
    facet: t.Optional(t.String()),
    fq: t.Optional(t.String()),
    highlight: t.Optional(t.String()),
    partial: t.Optional(t.Boolean()),
    q: t.String(),
    'q.options': t.Optional(t.String()),
    'q.parser': t.Optional(
      t.UnionEnum(['simple', 'structured', 'lucene', 'dismax'], { default: undefined }),
    ),
    return: t.Optional(t.String()),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sort: t.Optional(t.String()),
    start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    stats: t.Optional(t.String()),
    format: t.Literal('sdk'),
    pretty: t.Literal('true'),
  }),
  SearchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SuggestQuery: t.Object({
    q: t.String(),
    suggester: t.String(),
    size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Literal('sdk'),
    pretty: t.Literal('true'),
  }),
  SuggestHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UploadDocumentsQuery: t.Object({ format: t.Literal('sdk') }),
  UploadDocumentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'content-type': t.UnionEnum(['application/json', 'application/xml'], { default: undefined }),
  }),
  UploadDocumentsBody: t.Object({
    documents: t.String({ description: 'A batch of documents formatted in JSON or HTML.' }),
  }),
} as const

export type _20130101Model = {
  [k in keyof typeof _20130101Model]: UnwrapSchema<(typeof _20130101Model)[k]>
}
