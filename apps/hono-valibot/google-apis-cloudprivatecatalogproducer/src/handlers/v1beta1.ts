import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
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
        parent: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/catalogs',
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/operations',
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        filter: v.optional(v.string()),
        name: v.optional(v.string()),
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
    '/v1beta1/:name',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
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
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        updateMask: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:cancel',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleLongrunningCancelOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:copy',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:undelete',
    sValidator('param', v.object({ name: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/associations',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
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
    '/v1beta1/:parent/associations',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/products',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
        filter: v.optional(v.string()),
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
    '/v1beta1/:parent/products',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1ProductSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/versions',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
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
    '/v1beta1/:parent/versions',
    sValidator('param', v.object({ parent: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:product/icons:upload',
    sValidator('param', v.object({ product: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', v.object({ resource: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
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
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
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
        alt: v.optional(v.picklist(['json', 'media', 'proto']), 'json'),
        key: v.optional(v.string()),
        access_token: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        fields: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        oauth_token: v.optional(v.string()),
        callback: v.optional(v.string()),
      }),
    ),
    sValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
