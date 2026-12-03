import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const uHandler = new Hono()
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
    sValidator('json', v.partial(v.strictObject({ name: v.string(), external_ids: v.object({}) }))),
    (c) => { throw new Error('Not implemented') },
  )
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
  .put(
    '/u/:username/preferences/avatar/pick.json',
    sValidator('param', v.object({ username: v.string() })),
    sValidator(
      'json',
      v.union([
        v.pipe(
          v.looseObject({
            type: v.optional(v.picklist(['uploaded', 'custom', 'gravatar', 'current'])),
          }),
          v.check((input) => ['upload_id'].every((key) => key in input)),
        ),
        v.pipe(
          v.looseObject({ type: v.optional(v.literal('associated_account')) }),
          v.check((input) => ['associated_account_id'].every((key) => key in input)),
        ),
        v.partial(v.object({ type: v.literal('system') })),
      ]),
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
  .get(
    '/u/:username/emails.json',
    sValidator('param', v.object({ username: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
