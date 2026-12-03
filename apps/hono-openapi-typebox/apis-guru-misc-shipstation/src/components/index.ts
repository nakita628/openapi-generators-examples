import { Type, type Static } from 'typebox'

export const QuestionsCollectionSchema = Type.Any({ ref: 'Questions_Collection' })

export type QuestionsCollection = Static<typeof QuestionsCollectionSchema>
