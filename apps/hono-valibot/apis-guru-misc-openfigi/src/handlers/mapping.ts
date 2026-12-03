import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { BulkMappingJobSchema } from '../components'

export const mappingHandler = new Hono()
  .post('/mapping', sValidator('json', BulkMappingJobSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mapping/values/:key',
    sValidator(
      'param',
      v.object({
        key: v.picklist([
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
    (c) => { throw new Error('Not implemented') },
  )
