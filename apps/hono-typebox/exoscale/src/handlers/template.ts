import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ZoneSchema } from '../components'

export const templateHandler = new Hono()
  .get(
    '/template/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/template/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Template Description' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator('json', Type.Object({ 'target-zone': ZoneSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/template/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/template',
    tbValidator(
      'query',
      Type.Object({
        visibility: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
        family: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/template',
    tbValidator(
      'json',
      Type.Object({
        'application-consistent-snapshot-enabled': Type.Optional(
          Type.Boolean({
            description: 'Template with support for Application Consistent Snapshots',
          }),
        ),
        maintainer: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Template maintainer' }),
        ),
        description: Type.Optional(
          Type.String({ maxLength: 255, description: 'Template description' }),
        ),
        'ssh-key-enabled': Type.Boolean({ description: 'Enable SSH key-based login' }),
        name: Type.String({ minLength: 1, maxLength: 255, description: 'Template name' }),
        'default-user': Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Template default user' }),
        ),
        size: Type.Optional(Type.Integer({ exclusiveMinimum: 0, description: 'Template size' })),
        'password-enabled': Type.Boolean({ description: 'Enable password-based login' }),
        build: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Template build' }),
        ),
        checksum: Type.String({ minLength: 1, description: 'Template MD5 checksum' }),
        'boot-mode': Type.Optional(
          Type.Union([Type.Literal('legacy'), Type.Literal('uefi')], {
            description: 'Boot mode (default: legacy)',
          }),
        ),
        url: Type.String({ minLength: 1, description: 'Template source URL' }),
        version: Type.Optional(
          Type.String({ minLength: 1, maxLength: 255, description: 'Template version' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
