import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DocumentCloneDTOSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/Documents',
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({ description: 'The file to upload.  Must be of type .pptx, ppt' }),
        storyId: Type.String({
          format: 'uuid',
          description: 'The story_id of the document being uploaded.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/ChildObjects/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Documents/Clone/:id',
    tbValidator(
      'param',
      Type.Object({ id: Type.String({ format: 'uuid', description: 'the Source document Id' }) }),
    ),
    tbValidator('json', DocumentCloneDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Documents/DocumentType', (c) => { throw new Error('Not implemented') })
  .get(
    '/Documents/DocumentType/TypeId/:type_id',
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
    '/Documents/DocumentType/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/Download/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        orginal: Type.Optional(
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
    '/Documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Documents/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid', description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
