import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiSpecificationHandler = new Hono()
  .get(
    '/api-specification',
    sValidator(
      'query',
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api-specification',
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    sValidator(
      'form',
      type({ 'spec?': type('File').describe('OpenAPI/Swagger file. We accept JSON or YAML.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api-specification/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'form',
      type({ 'spec?': type('File').describe('OpenAPI/Swagger file. We accept JSON or YAML.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api-specification/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
