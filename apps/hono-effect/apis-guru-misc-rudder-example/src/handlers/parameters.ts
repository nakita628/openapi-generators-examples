import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ParameterSchema } from '../components'

export const parametersHandler = new Hono()
  .get('/parameters', (c) => { throw new Error('Not implemented') })
  .put('/parameters', sValidator('json', Schema.toStandardSchemaV1(ParameterSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/parameters/:parameterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/parameters/:parameterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/parameters/:parameterId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parameterId: Schema.String.annotate({ jsonSchemaExamples: ['rudder_file_edit_header'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
