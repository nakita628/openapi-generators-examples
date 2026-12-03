import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const getV1EmailDisposableHandler = defineHandler({
  query: {
    '~standard': type({ 'format?': "'json' | 'xml'", email: 'string', key: 'string' })['~standard'],
  },
})
