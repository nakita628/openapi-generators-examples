import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PasswordResetBodySchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .put(
    '/users/:userID/password',
    sValidator('param', v.object({ userID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userID/password',
    sValidator('param', v.object({ userID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    sValidator('query', v.partial(v.object({ name: v.string(), id: v.string() }))),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userID',
    sValidator('param', v.object({ userID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userID',
    sValidator('param', v.object({ userID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userID',
    sValidator('param', v.object({ userID: v.string() })),
    sValidator('header', v.partial(v.object({ 'zap-trace-span': v.string() }))),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
