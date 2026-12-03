import { Schema } from 'effect'

export const QuestionsCollectionSchema = Schema.Unknown.annotate({
  identifier: 'Questions_Collection',
})

export type QuestionsCollection = Schema.Schema.Type<typeof QuestionsCollectionSchema>
