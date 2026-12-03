import { Elysia, t } from 'elysia'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .get('/v1beta1/:resource/catalogs:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogOrganizationsCatalogsSearchParams,
    query: V1beta1Model.cloudprivatecatalogOrganizationsCatalogsSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      description:
        'Search Catalog resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.catalogs.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:resource/products:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogOrganizationsProductsSearchParams,
    query: V1beta1Model.cloudprivatecatalogOrganizationsProductsSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      description:
        'Search Product resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.products.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:resource/versions:search', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.cloudprivatecatalogOrganizationsVersionsSearchParams,
    query: V1beta1Model.cloudprivatecatalogOrganizationsVersionsSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['organizations'],
      description:
        'Search Version resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.versions.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
