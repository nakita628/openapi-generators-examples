import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ platform: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/banners',
    sValidator('query', z.object({ platform: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/banners.dismiss',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        bannerId: z
          .string()
          .meta({
            description: 'The banner ID that you want to dismiss.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.get',
    sValidator('query', z.object({ id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.token',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        id: z
          .string()
          .meta({ description: 'Optional existing push token document ID to update.' })
          .exactOptional(),
        type: z.string().meta({ description: 'The possible values are `apn` or `gcm`.' }),
        value: z.string().meta({ description: 'The token value.' }),
        appName: z
          .string()
          .meta({ description: 'The name of the application to associate the token with.' }),
        voipToken: z
          .string()
          .meta({
            description:
              'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push.token',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.info',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.test',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
