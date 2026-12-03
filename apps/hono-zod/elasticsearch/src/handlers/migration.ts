import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TypesIndexNameSchema, IndicesMigrateReindexMigrateReindexSchema } from '../components'

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/reindex/:index/_status',
    sValidator(
      'param',
      z.object({
        index: z.union([
          TypesIndexNameSchema,
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TypesIndexNameSchema),
          ),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_migration/reindex',
    sValidator('json', IndicesMigrateReindexMigrateReindexSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/_migration/deprecations', (c) => { throw new Error('Not implemented') })
  .get('/_migration/system_features', (c) => { throw new Error('Not implemented') })
  .post('/_migration/system_features', (c) => { throw new Error('Not implemented') })
