import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  UserCreationSchema,
  LoginInformationSchema,
  ExternalLoginInformationSchema,
  GroupCreationSchema,
  PolicySchema,
  ExternalPrincipalCreationSchema,
} from '../components'

export const authHandler = new Hono()
  .post('/auth/login', sValidator('json', LoginInformationSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/external/principal/login',
    sValidator('json', ExternalLoginInformationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users',
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/users', sValidator('json', UserCreationSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/auth/users/:userId', sValidator('param', type({ userId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/groups',
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/groups', sValidator('json', GroupCreationSchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete('/auth/groups/:groupId', sValidator('param', type({ groupId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/policies',
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/auth/policies', sValidator('json', PolicySchema), (c) => { throw new Error('Not implemented') })
  .get('/auth/policies/:policyId', sValidator('param', type({ policyId: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/auth/policies/:policyId',
    sValidator('param', type({ policyId: 'string' })),
    sValidator('json', PolicySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/policies/:policyId', sValidator('param', type({ policyId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/groups/:groupId/members',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/members/:userId',
    sValidator('param', type({ groupId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/members/:userId',
    sValidator('param', type({ groupId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/credentials',
    sValidator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator('param', type({ userId: 'string', accessKeyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/credentials/:accessKeyId',
    sValidator('param', type({ userId: 'string', accessKeyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/groups',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/policies',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
        'effective?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/users/:userId/policies/:policyId',
    sValidator('param', type({ userId: 'string', policyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/policies/:policyId',
    sValidator('param', type({ userId: 'string', policyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/users/:userId/external/principals',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ principalId: 'string' })),
    sValidator('json', ExternalPrincipalCreationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/users/:userId/external/principals',
    sValidator('param', type({ userId: 'string' })),
    sValidator('query', type({ principalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth/users/:userId/external/principals/ls',
    sValidator('param', type({ userId: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/external/principals', sValidator('query', type({ principalId: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/auth/groups/:groupId/policies',
    sValidator('param', type({ groupId: 'string' })),
    sValidator(
      'query',
      type({
        'prefix?': 'string',
        'after?': 'string',
        'amount?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1 & number.integer <= 1000'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator('param', type({ groupId: 'string', policyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth/groups/:groupId/policies/:policyId',
    sValidator('param', type({ groupId: 'string', policyId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
