import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  GoogleCloudServicebrokerV1beta1BindingSchema,
  GoogleCloudServicebrokerV1beta1BrokerSchema,
  GoogleCloudServicebrokerV1beta1ServiceInstanceSchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name/last_operation',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        operation: z.string().exactOptional(),
        planId: z.string().exactOptional(),
        serviceId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/bindings',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/brokers',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/brokers',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1BrokerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/instances',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    sValidator('param', z.object({ parent: z.string(), binding_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1BindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    sValidator('param', z.object({ parent: z.string(), instance_id: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        acceptsIncomplete: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', z.object({ resource: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        'options.requestedPolicyVersion': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    sValidator('param', z.object({ resource: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    sValidator('param', z.object({ resource: z.string() })),
    sValidator(
      'query',
      z.object({
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        access_token: z.string().exactOptional(),
        key: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        quotaUser: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
