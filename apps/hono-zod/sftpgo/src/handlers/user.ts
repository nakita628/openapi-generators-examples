import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  UserTOTPConfigSchema,
  UserProfileSchema,
  ShareSchema,
  PwdChangeSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/token',
    sValidator('header', z.object({ 'x-sftpgo-otp': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .put('/user/changepwd', sValidator('json', PwdChangeSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/profile', (c) => { throw new Error('Not implemented') })
  .put('/user/profile', sValidator('json', UserProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .post('/user/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .get('/user/totp/configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/totp/generate',
    sValidator(
      'json',
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to generate the secret' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/totp/validate',
    sValidator(
      'json',
      z.object({
        config_name: z
          .string()
          .meta({ description: 'name of the configuration to use to validate the passcode' })
          .exactOptional(),
        passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
        secret: z
          .string()
          .meta({ description: 'secret to use to validate the passcode' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/totp/save', sValidator('json', UserTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/shares',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(100)
          .exactOptional(),
        order: z
          .enum(['ASC', 'DESC'])
          .meta({ examples: ['ASC'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/shares', sValidator('json', ShareSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/shares/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/shares/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/shares/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/file-actions/copy',
    sValidator('query', z.object({ path: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/move',
    sValidator('query', z.object({ path: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/dirs', sValidator('query', z.object({ path: z.string().exactOptional() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/dirs',
    sValidator(
      'query',
      z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/dirs', sValidator('query', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/dirs',
    sValidator('query', z.object({ path: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/files', sValidator('query', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/files',
    sValidator(
      'query',
      z.object({ path: z.string().exactOptional(), mkdir_parents: z.stringbool().exactOptional() }),
    ),
    sValidator(
      'form',
      z.object({
        filenames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.file())
              .min(1)
              .refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/files', sValidator('query', z.object({ path: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/files',
    sValidator('query', z.object({ path: z.string(), target: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files/upload',
    sValidator(
      'query',
      z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-sftpgo-mtime': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files/metadata',
    sValidator('query', z.object({ path: z.string() })),
    sValidator(
      'json',
      z.object({
        modification_time: z
          .int()
          .meta({ description: 'File modification time as unix timestamp in milliseconds' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/streamzip',
    sValidator('json', z.array(z.string().meta({ description: 'Absolute file or folder path' }))),
    (c) => { throw new Error('Not implemented') },
  )
