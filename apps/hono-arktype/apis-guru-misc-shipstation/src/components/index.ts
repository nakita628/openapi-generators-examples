import { type } from 'arktype'

export const QuestionsCollectionSchema = type('unknown')

export type QuestionsCollection = typeof QuestionsCollectionSchema.infer
