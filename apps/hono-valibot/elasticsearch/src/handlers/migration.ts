import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TypesIndexNameSchema, IndicesMigrateReindexMigrateReindexSchema } from '../components'

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    sValidator(
      'param',
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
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
      v.object({
        index: v.union([
          TypesIndexNameSchema,
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TypesIndexNameSchema),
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
