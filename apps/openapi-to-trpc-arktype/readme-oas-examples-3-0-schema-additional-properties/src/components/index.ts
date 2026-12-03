import { type } from 'arktype'

export const RefSchema = type('number.integer')

export type RefSchema = typeof RefSchema.infer

export const RefWithRefSchema = type({
  'code?': 'number.integer',
  'text?': 'string',
  'array?': type(RefSchema).array(),
})

export type RefWithRefSchema = typeof RefWithRefSchema.infer
