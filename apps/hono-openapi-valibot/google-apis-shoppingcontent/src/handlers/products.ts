import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProductsCustomBatchRequestSchema, ProductsCustomBatchResponseSchema } from '../components'

export const productsHandler = new Hono().post(
  '/products/batch',
  describeRoute({
    description: 'Retrieves, inserts, and deletes multiple products in a single request.',
    operationId: 'content.products.custombatch',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ProductsCustomBatchResponseSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/content'],
        Oauth2c: ['https://www.googleapis.com/auth/content'],
      },
    ],
    tags: ['products'],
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
        dryRun: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
  ),
  validator('json', ProductsCustomBatchRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
