import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const uHandler = new Hono()
  .get(
    '/u/:username.json',
    sValidator('param', type({ username: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username.json',
    sValidator('param', type({ username: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    sValidator('json', type({ 'name?': 'string', 'external_ids?': type({}), '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:external_id.json',
    sValidator('param', type({ external_id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:provider/:external_id.json',
    sValidator('param', type({ provider: 'string', external_id: 'string' })),
    sValidator('header', type({ 'api-key': 'string', 'api-username': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/avatar/pick.json',
    sValidator('param', type({ username: 'string' })),
    sValidator(
      'json',
      type(
        type(
          type({ 'type?': "'uploaded' | 'custom' | 'gravatar' | 'current'", upload_id: 'unknown' }),
        ).or(type({ 'type?': "'associated_account'", associated_account_id: 'unknown' })),
      ).or(type({ 'type?': "'system'" })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/email.json',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', type({ email: 'string.email', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/username.json',
    sValidator('param', type({ username: 'string' })),
    sValidator('json', type({ new_username: 'string', '+': 'reject' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/u/:username/emails.json', sValidator('param', type({ username: 'string' })), (c) => { throw new Error('Not implemented') })
