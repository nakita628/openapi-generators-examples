import { t, type UnwrapSchema } from 'elysia'

export const QueryExtensionModel = {
  getQueryByExtensionParams: t.Object({
    extension: t.UnionEnum(['atom', 'rss', 'html', 'json'], { default: undefined }),
  }),
  getQueryByExtensionQuery: t.Object({
    q: t.String(),
    start: t.Optional(t.Number()),
    count: t.Optional(t.Number()),
    subdomains: t.Optional(t.String()),
    inUrlPrefixes: t.Optional(t.String()),
  }),
} as const

export type QueryExtensionModel = {
  [k in keyof typeof QueryExtensionModel]: UnwrapSchema<(typeof QueryExtensionModel)[k]>
}
