import { t, type UnwrapSchema } from 'elysia'

export const NotetakerModel = {
  getNotetaker202609ConversationRecapObjectTypeIdObjectIdParams: t.Object({
    objectId: t.String({ example: null }),
    objectTypeId: t.String({ example: null }),
  }),
} as const

export type NotetakerModel = {
  [k in keyof typeof NotetakerModel]: UnwrapSchema<(typeof NotetakerModel)[k]>
}
