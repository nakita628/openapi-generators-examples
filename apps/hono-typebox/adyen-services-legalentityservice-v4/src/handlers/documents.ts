import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DocumentSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents',
    tbValidator(
      'header',
      Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        skipContent: Type.Optional(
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
  .delete('/documents/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/documents/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-requested-verification-code': Type.Optional(Type.String()) }),
    ),
    tbValidator('json', DocumentSchema),
    (c) => { throw new Error('Not implemented') },
  )
