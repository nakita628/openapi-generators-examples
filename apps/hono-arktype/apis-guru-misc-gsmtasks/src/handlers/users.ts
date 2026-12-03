import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AuthenticatedUserCreateSchema,
  AuthenticatedUserUpdateSchema,
  OnDutySchema,
  PatchedAuthenticatedUserUpdateSchema,
  UserActivationSchema,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/',
    sValidator(
      'query',
      type({
        'cursor?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'format?': "'json' | 'xml'",
        'page_size?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/',
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    sValidator('json', AuthenticatedUserCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    sValidator('json', AuthenticatedUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    sValidator('json', PatchedAuthenticatedUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/activate/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    sValidator('json', UserActivationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id/on_duty/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:id/on_duty/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    sValidator('json', OnDutySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id/on_duty/',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('query', type({ 'format?': "'json' | 'xml'" })),
    (c) => { throw new Error('Not implemented') },
  )
