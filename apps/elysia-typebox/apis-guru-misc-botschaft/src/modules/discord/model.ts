import { t, type UnwrapSchema } from 'elysia'

export const DiscordModel = {
  discord_get_discord_getQuery: t.Object({
    channel: t.String({ title: 'Channel' }),
    message: t.Optional(t.String({ title: 'Message' })),
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
  }),
  discord_get_discord_getHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  discord_get_discord_getResponse200: t.Unknown(),
  discord_post_discord_postHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  discord_post_discord_postResponse200: t.Unknown(),
} as const

export type DiscordModel = {
  [k in keyof typeof DiscordModel]: UnwrapSchema<(typeof DiscordModel)[k]>
}
