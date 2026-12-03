import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesHandler = new Hono()
  .get('/templates', (c) => { throw new Error('Not implemented') })
  .post(
    '/templates/:id/file',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm',
    sValidator('query', type({ repo: 'string', 'chart?': 'string', 'useCache?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/helm/:command',
    sValidator('param', type({ command: 'string' })),
    sValidator('query', type({ 'repo?': 'string', chart: 'string', 'version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
