import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        parent: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/catalogs',
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/operations',
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        name: z.string().exactOptional(),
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
    '/v1beta1/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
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
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        force: z.stringbool().exactOptional(),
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
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:cancel',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleLongrunningCancelOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:copy',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:undelete',
    sValidator('param', z.object({ name: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/associations',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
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
    '/v1beta1/:parent/associations',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/products',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        filter: z.string().exactOptional(),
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
    '/v1beta1/:parent/products',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1ProductSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/versions',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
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
    '/v1beta1/:parent/versions',
    sValidator('param', z.object({ parent: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:product/icons:upload',
    sValidator('param', z.object({ product: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    sValidator('param', z.object({ resource: z.string() })),
    sValidator(
      'query',
      z.object({
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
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
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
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
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
      }),
    ),
    sValidator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
