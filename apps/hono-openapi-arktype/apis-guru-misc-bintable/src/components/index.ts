import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ResponseItemSchema = type({
  data: type({}),
  message: 'string',
  result: 'number.integer',
}).configure({ ref: 'ResponseItem' })

export type ResponseItem = typeof ResponseItemSchema.infer
