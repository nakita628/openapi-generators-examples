import { t, type UnwrapSchema } from 'elysia'

export const SurveyDefinitionsModel = {
  GetSurveyParams: t.Object({ SurveyId: t.String() }),
} as const

export type SurveyDefinitionsModel = {
  [k in keyof typeof SurveyDefinitionsModel]: UnwrapSchema<(typeof SurveyDefinitionsModel)[k]>
}
