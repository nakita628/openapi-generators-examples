import { type } from 'arktype'

export const RefSchema = type('number.integer')

export type Ref = typeof RefSchema.infer

export const RefWithRefSchema = type({
  'code?': 'number.integer',
  'text?': 'string',
  'array?': type(RefSchema).array(),
})

export type RefWithRef = typeof RefWithRefSchema.infer
