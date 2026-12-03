import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { OoxmlDTOSchema } from '../components'

export const slidesHandler = new Hono()
  .get(
    '/Slides/ChildObjects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/ColorMaps/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/Details/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/GraphicTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/GraphicTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
  .get(
    '/Slides/GraphicTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/Graphics/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Slides/GroupElementTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Slides/GroupElementTypes/TypeId/:type_id',
    tbValidator(
      'param',
      Type.Object({
        type_id: Codec(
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
  .get(
    '/Slides/GroupElementTypes/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/GroupElements/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/OpenOfficeXml/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        updated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Slides/OpenOfficeXml/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', OoxmlDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/SlideMasters/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Slides/Svg/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        use_cache: Type.Optional(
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
  .get(
    '/Slides/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', description: 'An Id of the respository DTO elemennt' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
