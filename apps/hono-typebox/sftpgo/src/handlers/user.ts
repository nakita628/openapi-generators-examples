import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  UserTOTPConfigSchema,
  UserProfileSchema,
  ShareSchema,
  PwdChangeSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/token',
    tbValidator('header', Type.Object({ 'x-sftpgo-otp': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .put('/user/changepwd', tbValidator('json', PwdChangeSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/profile', (c) => { throw new Error('Not implemented') })
  .put('/user/profile', tbValidator('json', UserProfileSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .post('/user/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .get('/user/totp/configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/totp/generate',
    tbValidator(
      'json',
      Type.Object({
        config_name: Type.Optional(
          Type.String({ description: 'name of the configuration to use to generate the secret' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/totp/validate',
    tbValidator(
      'json',
      Type.Object({
        config_name: Type.Optional(
          Type.String({ description: 'name of the configuration to use to validate the passcode' }),
        ),
        passcode: Type.Optional(Type.String({ description: 'passcode to validate' })),
        secret: Type.Optional(
          Type.String({ description: 'secret to use to validate the passcode' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/totp/save', tbValidator('json', UserTOTPConfigSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/shares',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], { examples: ['ASC'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/shares', tbValidator('json', ShareSchema), (c) => { throw new Error('Not implemented') })
  .get('/user/shares/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/user/shares/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', ShareSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/shares/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/file-actions/copy',
    tbValidator('query', Type.Object({ path: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/move',
    tbValidator('query', Type.Object({ path: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/dirs',
    tbValidator('query', Type.Object({ path: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/dirs',
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        mkdir_parents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/dirs', tbValidator('query', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/dirs',
    tbValidator('query', Type.Object({ path: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/files', tbValidator('query', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/user/files',
    tbValidator(
      'query',
      Type.Object({
        path: Type.Optional(Type.String()),
        mkdir_parents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        filenames: Type.Optional(Type.Array(Type.String(), { minItems: 1, uniqueItems: true })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/user/files', tbValidator('query', Type.Object({ path: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/user/files',
    tbValidator('query', Type.Object({ path: Type.String(), target: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files/upload',
    tbValidator(
      'query',
      Type.Object({
        path: Type.String(),
        mkdir_parents: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-sftpgo-mtime': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files/metadata',
    tbValidator('query', Type.Object({ path: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        modification_time: Type.Optional(
          Type.Integer({ description: 'File modification time as unix timestamp in milliseconds' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/streamzip',
    tbValidator('json', Type.Array(Type.String({ description: 'Absolute file or folder path' }))),
    (c) => { throw new Error('Not implemented') },
  )
