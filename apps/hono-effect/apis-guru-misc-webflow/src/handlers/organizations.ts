import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema, PatchOrganizationIdSchema, PostOrganizationsSchema } from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PostOrganizationsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/organizations', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'content-type': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchOrganizationIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
