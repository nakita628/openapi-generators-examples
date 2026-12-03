import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EmptySchema,
  LicenseAssignmentSchema,
  LicenseAssignmentInsertSchema,
  LicenseAssignmentListSchema,
} from '../components'

export const appsHandler = new Hono()
  .post(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user',
    describeRoute({
      description: 'Assign a license.',
      operationId: 'licensing.licenseAssignments.insert',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseAssignmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string(), skuId: v.string() })),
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
    validator('json', LicenseAssignmentInsertSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description: "Get a specific user's license by product SKU.",
      operationId: 'licensing.licenseAssignments.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseAssignmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string(), skuId: v.string(), userId: v.string() })),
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
  .put(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description: "Reassign a user's product SKU with a different SKU in the same product.",
      operationId: 'licensing.licenseAssignments.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseAssignmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string(), skuId: v.string(), userId: v.string() })),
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
    validator('json', LicenseAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description: 'Revoke a license.',
      operationId: 'licensing.licenseAssignments.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string(), skuId: v.string(), userId: v.string() })),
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
  .patch(
    '/apps/licensing/v1/product/:productId/sku/:skuId/user/:userId',
    describeRoute({
      description:
        "Reassign a user's product SKU with a different SKU in the same product. This method supports patch semantics.",
      operationId: 'licensing.licenseAssignments.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseAssignmentSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string(), skuId: v.string(), userId: v.string() })),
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
    validator('json', LicenseAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/licensing/v1/product/:productId/sku/:skuId/users',
    describeRoute({
      description: 'List all users assigned licenses for a specific product SKU.',
      operationId: 'licensing.licenseAssignments.listForProductAndSku',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseAssignmentListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string(), skuId: v.string() })),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/apps/licensing/v1/product/:productId/users',
    describeRoute({
      description: 'List all users assigned licenses for a specific product SKU.',
      operationId: 'licensing.licenseAssignments.listForProduct',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(LicenseAssignmentListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.licensing'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.licensing'],
        },
      ],
      tags: ['licenseAssignments'],
    }),
    validator('param', v.object({ productId: v.string() })),
    validator(
      'query',
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        customerId: v.string(),
        maxResults: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
