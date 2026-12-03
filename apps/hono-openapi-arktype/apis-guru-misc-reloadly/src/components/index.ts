import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const QuestionsCollectionSchema = type('unknown').configure({ ref: 'Questions_Collection' })

export type QuestionsCollection = typeof QuestionsCollectionSchema.infer
