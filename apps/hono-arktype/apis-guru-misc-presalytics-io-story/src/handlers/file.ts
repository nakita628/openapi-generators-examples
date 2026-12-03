import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { FileUploadSchema } from '../components'

export const fileHandler = new Hono()
  .post(
    '/file',
    sValidator(
      'query',
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'file?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }).describe('A pptx or xlsx object from which to start creation of a story'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/file/json',
    sValidator(
      'query',
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', FileUploadSchema),
    (c) => { throw new Error('Not implemented') },
  )
