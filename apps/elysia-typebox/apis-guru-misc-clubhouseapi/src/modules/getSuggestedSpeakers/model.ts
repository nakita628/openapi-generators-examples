import { t, type UnwrapSchema } from 'elysia'

export const GetSuggestedSpeakersModel = { postGet_suggested_speakersBody: t.Object({}) } as const

export type GetSuggestedSpeakersModel = {
  [k in keyof typeof GetSuggestedSpeakersModel]: UnwrapSchema<(typeof GetSuggestedSpeakersModel)[k]>
}
