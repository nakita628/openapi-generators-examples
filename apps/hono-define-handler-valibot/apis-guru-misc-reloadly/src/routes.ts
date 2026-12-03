import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const QuestionsCollectionSchema = v.any()

export type QuestionsCollection = v.InferOutput<typeof QuestionsCollectionSchema>

export const getQuestionsHandler = defineHandler({})

export const postQuestionsHandler = defineHandler({
  json: v.pipe(
    v.partial(v.object({ choices: v.array(v.string()), question: v.string() })),
    v.metadata({
      examples: [
        {
          choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
          question: 'Favourite programming language?',
        },
      ],
    }),
  ),
})
