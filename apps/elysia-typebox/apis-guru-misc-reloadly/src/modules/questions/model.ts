import { t, type UnwrapSchema } from 'elysia'

export const QuestionsModel = {
  CreateANewQuestionBody: t.Object(
    { choices: t.Optional(t.Array(t.String())), question: t.Optional(t.String()) },
    {
      example: {
        choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
        question: 'Favourite programming language?',
      },
    },
  ),
} as const

export type QuestionsModel = {
  [k in keyof typeof QuestionsModel]: UnwrapSchema<(typeof QuestionsModel)[k]>
}
