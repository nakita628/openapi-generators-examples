import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { BulkMappingJobSchema } from '../components'

export const mappingHandler = new Hono()
  .post('/mapping', sValidator('json', BulkMappingJobSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/mapping/values/:key',
    sValidator(
      'param',
      z.object({
        key: z.enum([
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
