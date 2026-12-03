import * as z from 'zod'

export const QuestionsCollectionSchema = z.any().meta({ ref: 'Questions_Collection' })

export type QuestionsCollection = z.infer<typeof QuestionsCollectionSchema>
