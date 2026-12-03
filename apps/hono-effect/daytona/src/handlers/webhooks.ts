import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const webhooksHandler = new Hono()
  .post(
    '/webhooks/organizations/:organizationId/app-portal-access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/organizations/:organizationId/initialization-status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/initialize',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/refresh-endpoints',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-daytona-organization-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
