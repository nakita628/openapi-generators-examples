import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  ApplicationPropertySchema,
  PipelineVariableSchema,
  SshAccountKeySchema,
} from '../components'

export const usersHandler = new Hono()
  .get('/users/:selected_user', sValidator('param', type({ selected_user: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/:selected_user/pipelines_config/variables/',
    sValidator('param', type({ selected_user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/pipelines_config/variables/',
    sValidator('param', type({ selected_user: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ selected_user: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ selected_user: 'string', variable_uuid: 'string' })),
    sValidator('json', PipelineVariableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/pipelines_config/variables/:variable_uuid',
    sValidator('param', type({ selected_user: 'string', variable_uuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({ selected_user: 'string', app_key: 'string', property_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({ selected_user: 'string', app_key: 'string', property_name: 'string' }),
    ),
    sValidator('json', ApplicationPropertySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/properties/:app_key/:property_name',
    sValidator(
      'param',
      type({ selected_user: 'string', app_key: 'string', property_name: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/search/code',
    sValidator('param', type({ selected_user: 'string' })),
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
  .get(
    '/users/:selected_user/ssh-keys',
    sValidator('param', type({ selected_user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:selected_user/ssh-keys',
    sValidator('param', type({ selected_user: 'string' })),
    sValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', type({ key_id: 'string', selected_user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', type({ key_id: 'string', selected_user: 'string' })),
    sValidator('json', SshAccountKeySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:selected_user/ssh-keys/:key_id',
    sValidator('param', type({ key_id: 'string', selected_user: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
