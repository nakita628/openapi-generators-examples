import { t, type UnwrapSchema } from 'elysia'

export const SurveyModel = {
  getCsatSurveyPageParams: t.Object({
    conversation_uuid: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type SurveyModel = { [k in keyof typeof SurveyModel]: UnwrapSchema<(typeof SurveyModel)[k]> }
