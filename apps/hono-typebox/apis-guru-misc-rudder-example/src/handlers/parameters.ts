import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ParameterSchema } from '../components'

export const parametersHandler = new Hono()
  .get('/parameters', (c) => { throw new Error('Not implemented') })
  .put('/parameters', tbValidator('json', ParameterSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/parameters/:parameterId',
    tbValidator(
      'param',
      Type.Object({ parameterId: Type.String({ examples: ['rudder_file_edit_header'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parameters/:parameterId',
    tbValidator(
      'param',
      Type.Object({ parameterId: Type.String({ examples: ['rudder_file_edit_header'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/parameters/:parameterId',
    tbValidator(
      'param',
      Type.Object({ parameterId: Type.String({ examples: ['rudder_file_edit_header'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
