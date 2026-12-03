import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TypesIndexNameSchema, IndicesMigrateReindexMigrateReindexSchema } from '../components'

export const migrationHandler = new Hono()
  .post(
    '/_migration/reindex/:index/_cancel',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_migration/reindex/:index/_status',
    sValidator(
      'param',
      type({
        index: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            TypesIndexNameSchema,
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(TypesIndexNameSchema).array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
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
