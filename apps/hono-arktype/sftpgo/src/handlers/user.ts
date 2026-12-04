import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  UserTOTPConfigSchema,
  UserProfileSchema,
  ShareSchema,
  PwdChangeSchema,
} from '../components'

export const userHandler = new Hono()
  .get('/user/token', sValidator('header', type({ 'x-sftpgo-otp?': 'string' })), (c) => { throw new Error('Not implemented') })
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
      type({
        'config_name?': type('string').describe(
          'name of the configuration to use to generate the secret',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/totp/validate',
    sValidator(
      'json',
      type({
        'config_name?': type('string').describe(
          'name of the configuration to use to validate the passcode',
        ),
        'passcode?': type('string').describe('passcode to validate'),
        'secret?': type('string').describe('secret to use to validate the passcode'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/totp/save', sValidator('json', UserTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/shares',
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'order?': "'ASC' | 'DESC'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/shares', sValidator('json', ShareSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/shares/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/shares/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', ShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/shares/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/file-actions/copy',
    sValidator('query', type({ path: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/move',
    sValidator('query', type({ path: 'string', target: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/dirs', sValidator('query', type({ 'path?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/dirs',
    sValidator(
      'query',
      type({
        path: 'string',
        'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/dirs', sValidator('query', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch('/user/dirs', sValidator('query', type({ path: 'string', target: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/user/files', sValidator('query', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/files',
    sValidator(
      'query',
      type({
        'path?': 'string',
        'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'filenames?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('File[]')
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/files', sValidator('query', type({ path: 'string' })), (c) => { throw new Error('Not implemented') })
  .patch('/user/files', sValidator('query', type({ path: 'string', target: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/files/upload',
    sValidator(
      'query',
      type({
        path: 'string',
        'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-sftpgo-mtime?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files/metadata',
    sValidator('query', type({ path: 'string' })),
    sValidator(
      'json',
      type({
        'modification_time?': type('number.integer').describe(
          'File modification time as unix timestamp in milliseconds',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/streamzip',
    sValidator('json', type(type('string').describe('Absolute file or folder path')).array()),
    (c) => { throw new Error('Not implemented') },
  )
