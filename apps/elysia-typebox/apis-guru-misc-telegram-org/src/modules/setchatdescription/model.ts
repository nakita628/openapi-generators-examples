import { t, type UnwrapSchema } from 'elysia'

export const SetchatdescriptionModel = {
  postSetChatDescriptionBody: t.Object({
    chat_id: t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()], {
      description:
        'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
    }),
    description: t.Optional(t.String({ description: 'New chat description, 0-255 characters' })),
  }),
  postSetChatDescriptionResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetchatdescriptionModel = {
  [k in keyof typeof SetchatdescriptionModel]: UnwrapSchema<(typeof SetchatdescriptionModel)[k]>
}
