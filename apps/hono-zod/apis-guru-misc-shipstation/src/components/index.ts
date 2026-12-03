import * as z from 'zod'

export const QuestionsCollectionSchema = z.any()

export type QuestionsCollection = z.infer<typeof QuestionsCollectionSchema>
