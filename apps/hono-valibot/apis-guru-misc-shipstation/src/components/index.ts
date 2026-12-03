import * as v from 'valibot'

export const QuestionsCollectionSchema = v.any()

export type QuestionsCollection = v.InferOutput<typeof QuestionsCollectionSchema>
