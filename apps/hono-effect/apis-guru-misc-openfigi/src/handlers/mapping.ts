import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BulkMappingJobSchema } from '../components'

export const mappingHandler = new Hono()
  .post('/mapping', sValidator('json', Schema.toStandardSchemaV1(BulkMappingJobSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/mapping/values/:key',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          key: Schema.Literals([
            'idType',
            'exchCode',
            'micCode',
            'currency',
            'marketSecDes',
            'securityType',
            'securityType2',
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
