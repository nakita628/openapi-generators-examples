import * as v from 'valibot'

export const QuestionsCollectionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'Questions_Collection' }),
)

export type QuestionsCollection = v.InferOutput<typeof QuestionsCollectionSchema>
