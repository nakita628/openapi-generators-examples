import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const uHandler = new Hono()
  .get(
    '/u/:username.json',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username.json',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        name: z.string().exactOptional(),
        external_ids: z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:external_id.json',
    sValidator('param', z.object({ external_id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/by-external/:provider/:external_id.json',
    sValidator('param', z.object({ provider: z.string(), external_id: z.string() })),
    sValidator('header', z.object({ 'api-key': z.string(), 'api-username': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/avatar/pick.json',
    sValidator('param', z.object({ username: z.string() })),
    sValidator(
      'json',
      z.xor([
        z
          .looseObject({
            type: z.enum(['uploaded', 'custom', 'gravatar', 'current']).exactOptional(),
          })
          .refine((val) => ['upload_id'].every((key) => key in val)),
        z
          .looseObject({ type: z.literal('associated_account').exactOptional() })
          .refine((val) => ['associated_account_id'].every((key) => key in val)),
        z.object({ type: z.literal('system').exactOptional() }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/email.json',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('json', z.strictObject({ email: z.email() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/u/:username/preferences/username.json',
    sValidator('param', z.object({ username: z.string() })),
    sValidator('json', z.strictObject({ new_username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/u/:username/emails.json',
    sValidator('param', z.object({ username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
