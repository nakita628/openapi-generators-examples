import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const crxHandler = new Hono()
  .post(
    '/crx/explorer/ui/setpassword.jsp',
    tbValidator(
      'query',
      Type.Object({ old: Type.String(), plain: Type.String(), verify: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/installstatus.jsp', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/service.jsp',
    tbValidator('query', Type.Object({ cmd: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crx/packmgr/service/.json/:path',
    tbValidator('param', Type.Object({ path: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        cmd: Type.String(),
        groupName: Type.Optional(Type.String()),
        packageName: Type.Optional(Type.String()),
        packageVersion: Type.Optional(Type.String()),
        _charset_: Type.Optional(Type.String()),
        force: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        recursive: Type.Optional(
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
    tbValidator('form', Type.Object({ package: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/packmgr/service/script.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/crx/packmgr/update.jsp',
    tbValidator(
      'query',
      Type.Object({
        groupName: Type.String(),
        packageName: Type.String(),
        version: Type.String(),
        path: Type.String(),
        filter: Type.Optional(Type.String()),
        _charset_: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/crx/server/crx.default/jcr:root/.1.json', (c) => { throw new Error('Not implemented') })
