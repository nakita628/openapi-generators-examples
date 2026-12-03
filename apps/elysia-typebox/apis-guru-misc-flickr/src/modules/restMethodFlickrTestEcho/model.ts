import { t, type UnwrapSchema } from 'elysia'

export const RestMethodFlickrTestEchoModel = {
  echoQuery: t.Object({ api_key: t.String(), echo: t.Optional(t.String()) }),
  echoResponse200: t.Object({ echo: t.Optional(t.Object({ _content: t.Optional(t.String()) })) }),
} as const

export type RestMethodFlickrTestEchoModel = {
  [k in keyof typeof RestMethodFlickrTestEchoModel]: UnwrapSchema<
    (typeof RestMethodFlickrTestEchoModel)[k]
  >
}
