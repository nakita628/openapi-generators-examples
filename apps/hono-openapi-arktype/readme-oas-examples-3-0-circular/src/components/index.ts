import { scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorMessageSchema = scope({
  ErrorMessageSchema: {
    'statusCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'error?': 'string | null',
    'inner?': 'ErrorMessageSchema',
    'canBeRetried?': "'Unknown' | 'Yes' | 'No'",
    'detailedErrorCode?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    '+': 'reject',
  },
})
  .export()
  .ErrorMessageSchema.configure({ ref: 'ErrorMessage' })

export type ErrorMessage = typeof ErrorMessageSchema.infer
