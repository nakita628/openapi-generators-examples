import { type } from 'arktype'

export const Schema1Schema = type({
  'location?': 'string',
  'manufacturer?': 'string',
  'model?': 'string',
  'protocol?': 'string',
  'public?': 'boolean',
})

export type Schema1Schema = typeof Schema1Schema.infer
