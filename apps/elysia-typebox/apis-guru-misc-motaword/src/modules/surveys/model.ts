import { t, type UnwrapSchema } from 'elysia'

export const SurveysModel = {
  getQuestionsParams: t.Object({ scope: t.String(), type: t.String() }),
  getQuestionsQuery: t.Object({
    attach_answers_for_project: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
  }),
  submitAnswersParams: t.Object({ scope: t.String(), type: t.String() }),
} as const

export type SurveysModel = {
  [k in keyof typeof SurveysModel]: UnwrapSchema<(typeof SurveysModel)[k]>
}
