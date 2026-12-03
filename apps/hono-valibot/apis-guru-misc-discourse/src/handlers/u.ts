import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uHandler = new Hono()
  .get(
    '/u/by-external/:external_id.json',
    sValidator('param', v.object({ external_id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:provider/:external_id.json',
    sValidator('param', v.object({ provider: v.string(), external_id: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/:username.json',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username.json',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('header', v.object({ 'api-key': v.string(), 'api-username': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.strictObject({
          email: v.string(),
          external_ids: v.object({}),
          name: v.string(),
          password: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/:username/emails.json',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/avatar/pick.json',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'json',
      v.strictObject({
        type: v.picklist(['uploaded', 'custom', 'gravatar', 'system']),
        upload_id: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/email.json',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', v.strictObject({ email: v.pipe(v.string(), v.email()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/username.json',
    sValidator('param', v.object({ username: v.string() })),
    sValidator('json', v.strictObject({ new_username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
