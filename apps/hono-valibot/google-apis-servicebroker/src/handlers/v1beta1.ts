import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name/last_operation',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        operation: v.optional(v.string()),
        planId: v.optional(v.string()),
        serviceId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/bindings',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/brokers',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/brokers',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1BrokerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/instances',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    sValidator('param', v.object({ parent: v.string(), binding_id: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1BindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    sValidator('param', v.object({ parent: v.string(), instance_id: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        acceptsIncomplete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', v.object({ resource: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        'options.requestedPolicyVersion': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    sValidator('param', v.object({ resource: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    sValidator('param', v.object({ resource: v.string() })),
    sValidator(
      'query',
      v.object({
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        callback: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        access_token: v.optional(v.string()),
        key: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        quotaUser: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
