import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  OrgApiKeyCreateRequestSchema,
  VPCEndpointAssignmentSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/api_keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/api_keys',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrgApiKeyCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          key_id: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          member_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          member_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          member_id: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationMemberUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationInvitesCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VPCEndpointAssignmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org_id: Schema.String.check(Schema.isPattern(/^[a-z0-9-]{1,60}$/)),
          region_id: Schema.String,
          vpc_endpoint_id: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
