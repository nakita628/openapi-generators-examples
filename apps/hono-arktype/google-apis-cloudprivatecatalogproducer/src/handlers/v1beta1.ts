import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ProductSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1VersionSchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
  GoogleLongrunningCancelOperationRequestSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/catalogs',
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'parent?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/catalogs',
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/operations',
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'filter?': 'string',
        'name?': 'string',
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
    '/v1beta1/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'updateMask?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:cancel',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleLongrunningCancelOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:copy',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:undelete',
    sValidator('param', type({ name: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/associations',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
    '/v1beta1/:parent/associations',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/products',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
        'filter?': 'string',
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
    '/v1beta1/:parent/products',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1ProductSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/versions',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
    '/v1beta1/:parent/versions',
    sValidator('param', type({ parent: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:product/icons:upload',
    sValidator('param', type({ product: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', type({ resource: 'string' })),
    sValidator(
      'query',
      type({
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
        'alt?': "'json' | 'media' | 'proto'",
        'key?': 'string',
        'access_token?': 'string',
        'upload_protocol?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'fields?': 'string',
        'uploadType?': 'string',
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
      }),
    ),
    sValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
