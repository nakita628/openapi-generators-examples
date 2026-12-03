import { t, type UnwrapSchema } from 'elysia'

export const OralquestiontimesModel = {
  PublishedOralQuestionTime_GetQuery: t.Object({
    'parameters.answeringDateStart': t.Optional(t.Date()),
    'parameters.answeringDateEnd': t.Optional(t.Date()),
    'parameters.deadlineDateStart': t.Optional(t.Date()),
    'parameters.deadlineDateEnd': t.Optional(t.Date()),
    'parameters.oralQuestionTimeId': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'parameters.answeringBodyIds': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    'parameters.skip': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'parameters.take': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
} as const

export type OralquestiontimesModel = {
  [k in keyof typeof OralquestiontimesModel]: UnwrapSchema<(typeof OralquestiontimesModel)[k]>
}
