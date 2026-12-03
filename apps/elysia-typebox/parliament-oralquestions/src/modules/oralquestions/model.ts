import { t, type UnwrapSchema } from 'elysia'

export const OralquestionsModel = {
  PublishedOralQuestion_GetQuery: t.Object({
    'parameters.answeringDateStart': t.Optional(t.Date()),
    'parameters.answeringDateEnd': t.Optional(t.Date()),
    'parameters.questionType': t.Optional(
      t.UnionEnum(['Substantive', 'Topical'], { default: undefined }),
    ),
    'parameters.oralQuestionTimeId': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    'parameters.askingMemberIds': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    ),
    'parameters.uINs': t.Optional(
      t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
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

export type OralquestionsModel = {
  [k in keyof typeof OralquestionsModel]: UnwrapSchema<(typeof OralquestionsModel)[k]>
}
