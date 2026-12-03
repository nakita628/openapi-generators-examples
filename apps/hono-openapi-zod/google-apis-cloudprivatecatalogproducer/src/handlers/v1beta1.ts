import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GoogleCloudPrivatecatalogproducerV1beta1AssociationSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ListAssociationsResponseSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ListCatalogsResponseSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ListProductsResponseSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ListVersionsResponseSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ProductSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1VersionSchema,
  GoogleIamV1PolicySchema,
  GoogleIamV1SetIamPolicyRequestSchema,
  GoogleIamV1TestIamPermissionsRequestSchema,
  GoogleIamV1TestIamPermissionsResponseSchema,
  GoogleLongrunningCancelOperationRequestSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/catalogs',
    describeRoute({
      description:
        'Lists Catalog resources that the producer has access to, within the\nscope of the parent resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1ListCatalogsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator(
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
    describeRoute({
      description: 'Creates a new Catalog resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.create',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/operations',
    describeRoute({
      description:
        'Lists operations that match the specified filter in the request. If the\nserver doesn\'t support this method, it returns `UNIMPLEMENTED`.\n\nNOTE: the `name` binding allows API services to override the binding\nto use different resource name schemes, such as `users/*/operations`. To\noverride the binding, API services can add a binding such as\n`"/v1/{name=users/*}/operations"` to their service configuration.\nFor backwards compatibility, the default name includes the operations\ncollection id, however overriding users must ensure the name binding\nis the parent resource, without the operations collection id.',
      operationId: 'cloudprivatecatalogproducer.operations.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleLongrunningListOperationsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['operations'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns the requested Version resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.get',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1VersionSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    describeRoute({
      description: 'Hard deletes a Version.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.delete',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    describeRoute({
      description: 'Updates a specific Version resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.patch',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1VersionSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:cancel',
    describeRoute({
      description:
        "Starts asynchronous cancellation on a long-running operation.  The server\nmakes a best effort to cancel the operation, but success is not\nguaranteed.  If the server doesn't support this method, it returns\n`google.rpc.Code.UNIMPLEMENTED`.  Clients can use\nOperations.GetOperation or\nother methods to check whether the cancellation succeeded or whether the\noperation completed despite cancellation. On successful cancellation,\nthe operation is not deleted; instead, it becomes an operation with\nan Operation.error value with a google.rpc.Status.code of 1,\ncorresponding to `Code.CANCELLED`.",
      operationId: 'cloudprivatecatalogproducer.operations.cancel',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['operations'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    validator('json', GoogleLongrunningCancelOperationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:copy',
    describeRoute({
      description: 'Copies a Product under another Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.copy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1CopyProductRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:name:undelete',
    describeRoute({
      description: 'Undeletes a deleted Catalog and all resources under it.',
      operationId: 'cloudprivatecatalogproducer.catalogs.undelete',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ name: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1UndeleteCatalogRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/associations',
    describeRoute({
      description: 'Lists all Association resources under a catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.associations.list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                GoogleCloudPrivatecatalogproducerV1beta1ListAssociationsResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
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
    describeRoute({
      description: 'Creates an Association instance under a given Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.associations.create',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1AssociationSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/products',
    describeRoute({
      description:
        'Lists Product resources that the producer has access to, within the\nscope of the parent catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1ListProductsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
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
    describeRoute({
      description: 'Creates a Product instance under a given Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.create',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1ProductSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1ProductSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:parent/versions',
    describeRoute({
      description:
        'Lists Version resources that the producer has access to, within the\nscope of the parent Product.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.list',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudPrivatecatalogproducerV1beta1ListVersionsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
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
    describeRoute({
      description: 'Creates a Version instance under a given Product.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.create',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleLongrunningOperationSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ parent: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1VersionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:product/icons:upload',
    describeRoute({
      description:
        'Creates an Icon instance under a given Product.\nIf Product only has a default icon, a new Icon\ninstance is created and associated with the given Product.\nIf Product already has a non-default icon, the action creates\na new Icon instance, associates the newly created\nIcon with the given Product and deletes the old icon.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.icons.upload',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ product: z.string() })),
    validator(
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
    validator('json', GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource:getIamPolicy',
    describeRoute({
      description: 'Gets IAM policy for the specified Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.getIamPolicy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleIamV1PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ resource: z.string() })),
    validator(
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
    describeRoute({
      description: 'Sets the IAM policy for the specified Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.setIamPolicy',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleIamV1PolicySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ resource: z.string() })),
    validator(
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
    validator('json', GoogleIamV1SetIamPolicyRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/:resource:testIamPermissions',
    describeRoute({
      description: 'Tests the IAM permissions for the specified Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.testIamPermissions',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(GoogleIamV1TestIamPermissionsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['catalogs'],
    }),
    validator('param', z.object({ resource: z.string() })),
    validator(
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
    validator('json', GoogleIamV1TestIamPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
