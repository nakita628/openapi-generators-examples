import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'planId?': 'string',
        'serviceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'planId?': 'string',
        'serviceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:name/last_operation',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'operation?': 'string',
        'planId?': 'string',
        'serviceId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/bindings',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/brokers',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:parent/brokers',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1BrokerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/instances',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/service_bindings/:binding_id',
    sValidator('param', type({ parent: 'string', binding_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1BindingSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/v2/catalog',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1beta1/:parent/v2/service_instances/:instance_id',
    sValidator('param', type({ parent: 'string', instance_id: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'acceptsIncomplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GoogleCloudServicebrokerV1beta1ServiceInstanceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', type({ resource: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'options.requestedPolicyVersion?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:setIamPolicy',
    sValidator('param', type({ resource: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    sValidator('param', type({ resource: 'string' })),
    sValidator(
      'query',
      type({
        'fields?': 'string',
        'uploadType?': 'string',
        'callback?': 'string',
        'oauth_token?': 'string',
        '$.xgafv?': "'1' | '2'",
        'alt?': "'json' | 'media' | 'proto'",
        'access_token?': 'string',
        'key?': 'string',
        'upload_protocol?': 'string',
        'quotaUser?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
