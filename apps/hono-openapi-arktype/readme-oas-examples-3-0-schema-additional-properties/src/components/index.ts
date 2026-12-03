import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const RefSchema = type('number.integer').configure({ ref: 'ref' })

export type Ref = typeof RefSchema.infer

export const RefWithRefSchema = type({
  'code?': 'number.integer',
  'text?': 'string',
  'array?': type(RefSchema).array(),
}).configure({ ref: 'ref-with-ref' })

export type RefWithRef = typeof RefWithRefSchema.infer
