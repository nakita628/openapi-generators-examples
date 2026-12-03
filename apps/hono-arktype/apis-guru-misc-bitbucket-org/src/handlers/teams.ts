import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PipelineVariableSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:username/pipelines_config/variables/',
    sValidator('param', type({ username: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/teams/:username/pipelines_config/variables/',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ username: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ username: 'string', variable_uuid: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:username/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ username: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:username/search/code',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'query',
      type({
        search_query: 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pagelen?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
