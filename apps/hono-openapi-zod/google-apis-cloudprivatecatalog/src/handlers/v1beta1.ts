import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ resource: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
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
    validator('param', z.object({ resource: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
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
    validator('param', z.object({ resource: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        oauth_token: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).default('json').exactOptional(),
        key: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
        query: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
