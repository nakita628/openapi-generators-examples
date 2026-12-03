import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResultSchema = type({ 'message?': 'string', 'permalink?': 'string' }).configure({
  ref: 'Result',
})

export type Result = typeof ResultSchema.infer

export const SearchRequestSchema = type({
  query: type('string').describe('Search query'),
}).configure({ ref: 'searchRequest' })

export type SearchRequest = typeof SearchRequestSchema.infer
