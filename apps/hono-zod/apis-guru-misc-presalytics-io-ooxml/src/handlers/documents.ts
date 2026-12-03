import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DocumentCloneDTOSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/Documents',
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'The file to upload.  Must be of type .pptx, ppt' }),
        storyId: z.uuid().meta({ description: 'The story_id of the document being uploaded.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/ChildObjects/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Documents/Clone/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: 'the Source document Id' }) })),
    sValidator('json', DocumentCloneDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Documents/DocumentType', (c) => { throw new Error('Not implemented') })
  .get(
    '/Documents/DocumentType/TypeId/:type_id',
    sValidator(
      'param',
      z.object({
        type_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/DocumentType/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/Download/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ orginal: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Documents/:id',
    sValidator('param', z.object({ id: z.uuid().meta({ description: '' }) })),
    (c) => { throw new Error('Not implemented') },
  )
