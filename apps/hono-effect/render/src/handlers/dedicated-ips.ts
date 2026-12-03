import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { DedicatedIPPOSTSchema, DedicatedIPPATCHSchema } from '../components'

export const dedicatedIpsHandler = new Hono()
  .get(
    '/dedicated-ips',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ownerId: Schema.String, environmentId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dedicated-ips',
    sValidator('json', Schema.toStandardSchemaV1(DedicatedIPPOSTSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/dedicated-ips/:dedicatedIpId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ dedicatedIpId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DedicatedIPPATCHSchema)),
    (c) => { throw new Error('Not implemented') },
  )
