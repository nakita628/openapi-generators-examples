import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BulkMappingJobSchema } from '../components'

export const mappingHandler = new Hono()
  .post('/mapping', tbValidator('json', BulkMappingJobSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mapping/values/:key',
    tbValidator(
      'param',
      Type.Object({
        key: Type.Union([
          Type.Literal('idType'),
          Type.Literal('exchCode'),
          Type.Literal('micCode'),
          Type.Literal('currency'),
          Type.Literal('marketSecDes'),
          Type.Literal('securityType'),
          Type.Literal('securityType2'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
