import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const QuestionsCollectionSchema = Schema.Unknown

export type QuestionsCollection = Schema.Schema.Type<typeof QuestionsCollectionSchema>

export const getQuestionsHandler = defineHandler({})

export const postQuestionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      choices: Schema.optionalKey(Schema.Array(Schema.String)),
      question: Schema.optionalKey(Schema.String),
    }).annotate({
      jsonSchemaExamples: [
        {
          choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
          question: 'Favourite programming language?',
        },
      ],
    }),
  ),
})
