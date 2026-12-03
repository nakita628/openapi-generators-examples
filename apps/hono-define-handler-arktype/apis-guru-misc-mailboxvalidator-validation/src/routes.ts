import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1ValidationSingleHandler = defineHandler({
  query: {
    '~standard': type({ 'format?': "'json' | 'xml'", email: 'string', key: 'string' })['~standard'],
  },
})
