import { t } from 'elysia'

export const _200OKSchema = t.Object({
  dkimKeys: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  status: t.UnionEnum(['emailNotFound', 'emailNotVerified', 'created'], { default: undefined }),
})

export const _401UnauthorizedSchema = t.Object({
  status: t.Literal(401),
  title: t.Literal('Unauthorized'),
  traceId: t.String({ pattern: '^00-[0-9a-f]{32}-[0-9a-f]{16}-00$' }),
  type: t.Literal('https://tools.ietf.org/html/rfc7235#section-3.1'),
})
