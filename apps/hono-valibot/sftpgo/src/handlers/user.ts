import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  UserTOTPConfigSchema,
  UserProfileSchema,
  ShareSchema,
  PwdChangeSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/token',
    sValidator('header', v.partial(v.object({ 'x-sftpgo-otp': v.string() }))),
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
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to generate the secret'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/totp/validate',
    sValidator(
      'json',
      v.partial(
        v.object({
          config_name: v.pipe(
            v.string(),
            v.description('name of the configuration to use to validate the passcode'),
          ),
          passcode: v.pipe(v.string(), v.description('passcode to validate')),
          secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/totp/save', sValidator('json', UserTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/shares',
    sValidator(
      'query',
      v.object({
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/shares', sValidator('json', ShareSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/shares/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/shares/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', ShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/shares/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/file-actions/copy',
    sValidator('query', v.object({ path: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/move',
    sValidator('query', v.object({ path: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/dirs', sValidator('query', v.partial(v.object({ path: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/dirs',
    sValidator(
      'query',
      v.object({
        path: v.string(),
        mkdir_parents: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/dirs', sValidator('query', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/dirs',
    sValidator('query', v.object({ path: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/files', sValidator('query', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/files',
    sValidator(
      'query',
      v.partial(
        v.object({
          path: v.string(),
          mkdir_parents: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          filenames: v.pipe(
            v.unknown(),
            v.metadata({
              type: 'array',
              items: { type: 'string', format: 'binary' },
              minItems: 1,
              uniqueItems: true,
            }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
            v.minLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/files', sValidator('query', v.object({ path: v.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/files',
    sValidator('query', v.object({ path: v.string(), target: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files/upload',
    sValidator(
      'query',
      v.object({
        path: v.string(),
        mkdir_parents: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-sftpgo-mtime': v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files/metadata',
    sValidator('query', v.object({ path: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          modification_time: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('File modification time as unix timestamp in milliseconds'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/streamzip',
    sValidator('json', v.array(v.pipe(v.string(), v.description('Absolute file or folder path')))),
    (c) => { throw new Error('Not implemented') },
  )
