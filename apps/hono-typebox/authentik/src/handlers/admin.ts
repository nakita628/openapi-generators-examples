import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  FileUploadRequestSchema,
  PatchedSettingsRequestSchema,
  SettingsRequestSchema,
  UsageEnumSchema,
} from '../components'

export const adminHandler = new Hono()
  .get('/admin/apps/', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/file/',
    tbValidator(
      'query',
      Type.Object({
        manageable_only: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        search: Type.Optional(Type.String()),
        usage: Type.Optional(Type.Intersect([UsageEnumSchema], { default: 'media' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/admin/file/', tbValidator('form', FileUploadRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/admin/file/',
    tbValidator(
      'query',
      Type.Object({
        name: Type.Optional(Type.String()),
        usage: Type.Optional(Type.Intersect([UsageEnumSchema], { default: 'media' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/file/used_by/',
    tbValidator('query', Type.Object({ name: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/models/',
    tbValidator(
      'query',
      Type.Object({
        filter_has_attributes: Type.Optional(
          Type.Union([
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/admin/settings/', (c) => { throw new Error('Not implemented') })
  .put('/admin/settings/', tbValidator('json', SettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .patch('/admin/settings/', tbValidator('json', PatchedSettingsRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/admin/system/', (c) => { throw new Error('Not implemented') })
  .post('/admin/system/', (c) => { throw new Error('Not implemented') })
  .get('/admin/version/', (c) => { throw new Error('Not implemented') })
  .get(
    '/admin/version/history/',
    tbValidator(
      'query',
      Type.Object({
        build: Type.Optional(Type.String()),
        ordering: Type.Optional(Type.String()),
        search: Type.Optional(Type.String()),
        version: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/admin/version/history/:id/',
    tbValidator(
      'param',
      Type.Object({
        id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
