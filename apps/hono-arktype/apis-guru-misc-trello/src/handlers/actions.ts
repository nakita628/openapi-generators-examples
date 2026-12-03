import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ActionsSchema, ActionsTextSchema } from '../components'

export const actionsHandler = new Hono()
  .get(
    '/actions/:idAction',
    sValidator('param', type({ idAction: 'string' })),
    sValidator(
      'query',
      type({
        'display?': 'string',
        'entities?': 'string',
        'fields?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ActionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actions/:idAction',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/board/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/card/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/display',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/entities',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/list/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/member/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/memberCreator/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ 'fields?': 'string', key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/organization/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/actions/:idAction/text',
    sValidator('param', type({ idAction: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    sValidator('json', ActionsTextSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/actions/:idAction/:field',
    sValidator('param', type({ idAction: 'string', field: 'string' })),
    sValidator('query', type({ key: 'string', token: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
