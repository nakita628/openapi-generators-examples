import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ExportedInstanceGroupSchema } from '../components'

export const groupsHandler = new Hono()
  .get('/groups/list', (c) => { throw new Error('Not implemented') })
  .get('/groups/list_with_workspaces', (c) => { throw new Error('Not implemented') })
  .get(
    '/groups/get/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/create',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          summary: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Blank or omitted leaves it unlinked.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/update/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          new_summary: Schema.String,
          instance_role: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "Instance-level role for group members. 'superadmin', 'devops', 'user' or empty to clear.",
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'IdP group the SSO groups claim links this group to: a group id or a full path such as /operators/network-team. Omitted keeps the current link, blank clears it. Refused on a group SCIM provisioned.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/delete/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/adduser/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/removeuser/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/groups/export', (c) => { throw new Error('Not implemented') })
  .post(
    '/groups/overwrite',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Array(ExportedInstanceGroupSchema))),
    (c) => { throw new Error('Not implemented') },
  )
