import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DocumentCloneDTOSchema } from '../components'

export const documentsHandler = new Hono()
  .post(
    '/Documents',
    sValidator(
      'form',
      type({
        file: type('File').describe('The file to upload.  Must be of type .pptx, ppt'),
        storyId: type('string.uuid').describe('The story_id of the document being uploaded.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/ChildObjects/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Documents/Clone/:id',
    sValidator('param', type({ id: type('string.uuid').describe('the Source document Id') })),
    sValidator('json', DocumentCloneDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Documents/DocumentType', (c) => { throw new Error('Not implemented') })
  .get(
    '/Documents/DocumentType/TypeId/:type_id',
    sValidator(
      'param',
      type({
        type_id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/DocumentType/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/Download/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'orginal?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Documents/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Documents/:id',
    sValidator('param', type({ id: type('string.uuid').describe('') })),
    (c) => { throw new Error('Not implemented') },
  )
