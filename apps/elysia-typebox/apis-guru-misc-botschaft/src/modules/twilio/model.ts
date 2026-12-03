import { t, type UnwrapSchema } from 'elysia'

export const TwilioModel = {
  twilio_message_get_twilio_getQuery: t.Object({
    to: t.String({ title: 'To' }),
    message: t.Optional(t.String({ title: 'Message' })),
    base64_message: t.Optional(t.String({ title: 'Base64 Message' })),
  }),
  twilio_message_get_twilio_getHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  twilio_message_get_twilio_getResponse200: t.Unknown(),
  twilio_message_post_twilio_postHeaders: t.Object({
    authorization: t.Optional(t.String({ title: 'Authorization' })),
  }),
  twilio_message_post_twilio_postResponse200: t.Unknown(),
} as const

export type TwilioModel = { [k in keyof typeof TwilioModel]: UnwrapSchema<(typeof TwilioModel)[k]> }
