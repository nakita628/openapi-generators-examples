import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema,
  GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema,
  GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/:resource/catalogs:search',
    describeRoute({
      description:
        'Search Catalog resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.catalogs.search',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudPrivatecatalogV1beta1SearchCatalogsResponseSchema),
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
      tags: ['organizations'],
    }),
    validator('param', type({ resource: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource/products:search',
    describeRoute({
      description:
        'Search Product resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.products.search',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudPrivatecatalogV1beta1SearchProductsResponseSchema),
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
      tags: ['organizations'],
    }),
    validator('param', type({ resource: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/:resource/versions:search',
    describeRoute({
      description:
        'Search Version resources that consumers have access to, within the\nscope of the consumer cloud resource hierarchy context.',
      operationId: 'cloudprivatecatalog.organizations.versions.search',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(GoogleCloudPrivatecatalogV1beta1SearchVersionsResponseSchema),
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
      tags: ['organizations'],
    }),
    validator('param', type({ resource: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'oauth_token?': 'string',
        'callback?': 'string',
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
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': 'string',
        'query?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
