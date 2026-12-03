import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const putFormPrimitiveHandler = defineHandler({
  form: {
    '~standard': type({
      'primitive?': 'string',
      'array?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'object?': type({ 'foo?': 'string', 'bar?': 'string' }),
    })['~standard'],
  },
})
