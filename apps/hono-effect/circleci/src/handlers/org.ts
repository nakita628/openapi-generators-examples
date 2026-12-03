import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PatchClaimsRequestSchema } from '../components'

export const orgHandler = new Hono()
  .get(
    '/org/:orgID/oidc-custom-claims',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/oidc-custom-claims',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ claims: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/oidc-custom-claims',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ orgID: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchClaimsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          projectID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          projectID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ claims: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/org/:orgID/project/:projectID/oidc-custom-claims',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          orgID: Schema.String.check(Schema.isUUID()),
          projectID: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PatchClaimsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
