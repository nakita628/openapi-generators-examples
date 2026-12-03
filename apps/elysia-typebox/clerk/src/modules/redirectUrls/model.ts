import { t, type UnwrapSchema } from 'elysia'
import { RedirectURLSchema } from '../../components/schemas'

export const RedirectUrlsModel = {
  ListRedirectURLsQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  ListRedirectURLsResponse200: t.Array(RedirectURLSchema),
  CreateRedirectURLBody: t.Object({
    url: t.String({
      description:
        'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
    }),
  }),
  GetRedirectURLParams: t.Object({ id: t.String() }),
  DeleteRedirectURLParams: t.Object({ id: t.String() }),
} as const

export type RedirectUrlsModel = {
  [k in keyof typeof RedirectUrlsModel]: UnwrapSchema<(typeof RedirectUrlsModel)[k]>
}
