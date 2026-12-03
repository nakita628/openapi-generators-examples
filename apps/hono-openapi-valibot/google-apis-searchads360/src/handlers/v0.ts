import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema,
  GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema,
  GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
} from '../components'

export const v0Handler = new Hono()
  .get(
    '/v0/customers/:customerId/customColumns',
    describeRoute({
      description: 'Returns all the custom columns associated with the customer in full detail.',
      operationId: 'searchads360.customers.customColumns.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAdsSearchads360V0ServicesListCustomColumnsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/customers/:customerId/searchAds360:search',
    describeRoute({
      description:
        'Returns all rows that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.customers.searchAds360.search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAdsSearchads360V0ServicesSearchSearchAds360ResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleAdsSearchads360V0ServicesSearchSearchAds360RequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/customers/:customerId/searchAds360:searchStream',
    describeRoute({
      description:
        'Returns all rows that match the search stream query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.customers.searchAds360.searchStream',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['customers'],
    }),
    validator('param', v.object({ customerId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleAdsSearchads360V0ServicesSearchSearchAds360StreamRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v0/searchAds360Fields:search',
    describeRoute({
      description:
        'Returns all fields that match the search query. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QueryError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.searchAds360Fields.search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['searchAds360Fields'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', GoogleAdsSearchads360V0ServicesSearchSearchAds360FieldsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v0/:resourceName',
    describeRoute({
      description:
        'Returns just the requested field. List of thrown errors: [AuthenticationError]() [AuthorizationError]() [HeaderError]() [InternalError]() [QuotaError]() [RequestError]()',
      operationId: 'searchads360.searchAds360Fields.get',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAdsSearchads360V0ResourcesSearchAds360FieldSchema),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/doubleclicksearch'],
          Oauth2c: ['https://www.googleapis.com/auth/doubleclicksearch'],
        },
      ],
      tags: ['searchAds360Fields'],
    }),
    validator('param', v.object({ resourceName: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
