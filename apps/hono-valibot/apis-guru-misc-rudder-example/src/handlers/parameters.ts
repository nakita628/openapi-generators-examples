import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ParameterSchema } from '../components'

export const parametersHandler = new Hono()
  .get('/parameters', (c) => { throw new Error('Not implemented') })
  .put('/parameters', sValidator('json', ParameterSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/parameters/:parameterId',
    sValidator(
      'param',
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parameters/:parameterId',
    sValidator(
      'param',
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/parameters/:parameterId',
    sValidator(
      'param',
      v.object({
        parameterId: v.pipe(v.string(), v.metadata({ examples: ['rudder_file_edit_header'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
