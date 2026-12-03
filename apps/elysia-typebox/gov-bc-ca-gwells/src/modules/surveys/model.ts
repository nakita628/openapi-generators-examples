import { t, type UnwrapSchema } from 'elysia'
import { SurveySchema } from '../../components/schemas'

export const SurveysModel = { surveys_listResponse200: t.Array(SurveySchema) } as const

export type SurveysModel = {
  [k in keyof typeof SurveysModel]: UnwrapSchema<(typeof SurveysModel)[k]>
}
