import { Type, type Static } from 'typebox'

export const QuestionsCollectionSchema = Type.Any()

export type QuestionsCollection = Static<typeof QuestionsCollectionSchema>
