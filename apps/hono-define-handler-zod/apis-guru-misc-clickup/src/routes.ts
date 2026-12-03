import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const QuestionsCollectionSchema = z.any()

export type QuestionsCollection = z.infer<typeof QuestionsCollectionSchema>

export const getQuestionsHandler = defineHandler({})

export const postQuestionsHandler = defineHandler({
  json: z
    .object({ choices: z.array(z.string()).exactOptional(), question: z.string().exactOptional() })
    .meta({
      examples: [
        {
          choices: ['Swift', 'Python', 'Objective-C', 'Ruby'],
          question: 'Favourite programming language?',
        },
      ],
    }),
})
