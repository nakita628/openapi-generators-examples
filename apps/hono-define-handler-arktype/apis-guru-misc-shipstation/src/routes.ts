import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const QuestionsCollectionSchema = type('unknown')

export type QuestionsCollection = typeof QuestionsCollectionSchema.infer

export const getQuestionsHandler = defineHandler({})

export const postQuestionsHandler = defineHandler({
  json: { '~standard': type({ 'choices?': 'string[]', 'question?': 'string' })['~standard'] },
})
