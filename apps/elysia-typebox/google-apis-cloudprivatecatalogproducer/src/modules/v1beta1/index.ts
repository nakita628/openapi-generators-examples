import { Elysia, t } from 'elysia'
import {
  GoogleCloudPrivatecatalogproducerV1beta1AssociationSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema,
  GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1ProductSchema,
  GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema,
  GoogleCloudPrivatecatalogproducerV1beta1VersionSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudPrivatecatalogproducerV1beta1Association:
      GoogleCloudPrivatecatalogproducerV1beta1AssociationSchema,
    GoogleCloudPrivatecatalogproducerV1beta1Catalog:
      GoogleCloudPrivatecatalogproducerV1beta1CatalogSchema,
    GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequest:
      GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequestSchema,
    GoogleCloudPrivatecatalogproducerV1beta1Product:
      GoogleCloudPrivatecatalogproducerV1beta1ProductSchema,
    GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequest:
      GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequestSchema,
    GoogleCloudPrivatecatalogproducerV1beta1Version:
      GoogleCloudPrivatecatalogproducerV1beta1VersionSchema,
  })
  .get('/v1beta1/catalogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description:
        'Lists Catalog resources that the producer has access to, within the\nscope of the parent resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/catalogs', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsCreateQuery,
    body: 'GoogleCloudPrivatecatalogproducerV1beta1Catalog',
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Creates a new Catalog resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/operations', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1beta1Model.cloudprivatecatalogproducerOperationsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['operations'],
      description:
        'Lists operations that match the specified filter in the request. If the\nserver doesn\'t support this method, it returns `UNIMPLEMENTED`.\n\nNOTE: the `name` binding allows API services to override the binding\nto use different resource name schemes, such as `users/*/operations`. To\noverride the binding, API services can add a binding such as\n`"/v1/{name=users/*}/operations"` to their service configuration.\nFor backwards compatibility, the default name includes the operations\ncollection id, however overriding users must ensure the name binding\nis the parent resource, without the operations collection id.',
      operationId: 'cloudprivatecatalogproducer.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:product', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsGetParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsGetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Returns the requested Version resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:product', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsDeleteParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Hard deletes a Version.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:product', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsPatchParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsPatchQuery,
    body: 'GoogleCloudPrivatecatalogproducerV1beta1Version',
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Updates a specific Version resource.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:product/associations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsAssociationsListParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsAssociationsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Lists all Association resources under a catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.associations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:product/associations', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsAssociationsCreateParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsAssociationsCreateQuery,
    body: 'GoogleCloudPrivatecatalogproducerV1beta1CreateAssociationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Creates an Association instance under a given Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.associations.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:product/products', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsListParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description:
        'Lists Product resources that the producer has access to, within the\nscope of the parent catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:product/products', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsCreateParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsCreateQuery,
    body: 'GoogleCloudPrivatecatalogproducerV1beta1Product',
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Creates a Product instance under a given Catalog.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:product/versions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsListParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsListQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description:
        'Lists Version resources that the producer has access to, within the\nscope of the parent Product.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:product/versions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsCreateParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsVersionsCreateQuery,
    body: 'GoogleCloudPrivatecatalogproducerV1beta1Version',
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description: 'Creates a Version instance under a given Product.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.versions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:product/icons:upload', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsIconsUploadParams,
    query: V1beta1Model.cloudprivatecatalogproducerCatalogsProductsIconsUploadQuery,
    body: 'GoogleCloudPrivatecatalogproducerV1beta1UploadIconRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['catalogs'],
      description:
        'Creates an Icon instance under a given Product.\nIf Product only has a default icon, a new Icon\ninstance is created and associated with the given Product.\nIf Product already has a non-default icon, the action creates\na new Icon instance, associates the newly created\nIcon with the given Product and deletes the old icon.',
      operationId: 'cloudprivatecatalogproducer.catalogs.products.icons.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
