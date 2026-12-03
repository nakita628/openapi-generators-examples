import { t, type UnwrapSchema } from 'elysia'

export const SlackModel = {
  slack_get_slack_getQuery: t.Object({
    channel: t.String({ title: 'Channel' }),
    message: t.Optional(t.String({ title: 'Message' })),
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
  }),
  slack_get_slack_getHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  slack_get_slack_getResponse200: t.Unknown(),
  slack_post_slack_postHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  slack_post_slack_postResponse200: t.Unknown(),
} as const

export type SlackModel = { [k in keyof typeof SlackModel]: UnwrapSchema<(typeof SlackModel)[k]> }
