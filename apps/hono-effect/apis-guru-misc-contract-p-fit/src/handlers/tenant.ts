import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TenantModelPatchSchema } from '../components'

export const tenantHandler = new Hono()
  .delete('/tenant', (c) => { throw new Error('Not implemented') })
  .patch(
    '/tenant/activate',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TenantModelPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
