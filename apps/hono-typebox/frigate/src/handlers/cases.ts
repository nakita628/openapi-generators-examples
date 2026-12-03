import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ExportCaseCreateBodySchema, ExportCaseUpdateBodySchema } from '../components'

export const casesHandler = new Hono()
  .get('/cases', (c) => { throw new Error('Not implemented') })
  .post('/cases', tbValidator('json', ExportCaseCreateBodySchema), (c) => { throw new Error('Not implemented') })
  .get('/cases/:case_id', tbValidator('param', Type.Object({ case_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/cases/:case_id',
    tbValidator('param', Type.Object({ case_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        delete_exports: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/cases/:case_id',
    tbValidator('param', Type.Object({ case_id: Type.String() })),
    tbValidator('json', ExportCaseUpdateBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cases/:case_id/download',
    tbValidator('param', Type.Object({ case_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
