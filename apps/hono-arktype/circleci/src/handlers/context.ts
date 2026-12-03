import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ContextCreatedSchema } from '../components'

export const contextHandler = new Hono()
  .get(
    '/context',
    sValidator(
      'query',
      type({
        'owner-id?': 'string.uuid',
        'owner-slug?': 'string',
        'owner-type?': "'account' | 'organization'",
        'page-token?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/context', sValidator('json', ContextCreatedSchema), (c) => { throw new Error('Not implemented') })
  .get('/context/:context_id', sValidator('param', type({ context_id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/context/:context_id',
    sValidator('param', type({ context_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/environment-variable',
    sValidator('param', type({ context_id: 'string.uuid' })),
    sValidator('query', type({ 'page-token?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/context/:context_id/environment-variable/:env_var_name',
    sValidator('param', type({ context_id: 'string.uuid', env_var_name: 'string' })),
    sValidator(
      'json',
      type({
        value: type('string').describe('The value of the environment variable'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/environment-variable/:env_var_name',
    sValidator('param', type({ context_id: 'string.uuid', env_var_name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/context/:context_id/restrictions',
    sValidator('param', type({ context_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/context/:context_id/restrictions',
    sValidator('param', type({ context_id: 'string.uuid' })),
    sValidator(
      'json',
      type({
        'restriction_type?': type("'project' | 'expression' | 'group'").describe(
          'Type of the restriction.',
        ),
        'restriction_value?': type('string').describe(
          'Value used to evaluate the restriction. If the `restriction_type`\nis `project`, this will be the project UUID. If the `restriction_type`\nis `expression`, this will be the expression rule.\n',
        ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/context/:context_id/restrictions/:restriction_id',
    sValidator('param', type({ context_id: 'string.uuid', restriction_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
