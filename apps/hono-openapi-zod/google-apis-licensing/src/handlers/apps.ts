import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ productId: z.string(), skuId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ productId: z.string(), skuId: z.string(), userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ productId: z.string(), skuId: z.string(), userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ productId: z.string(), skuId: z.string(), userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ productId: z.string(), skuId: z.string(), userId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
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
    validator('param', z.object({ productId: z.string(), skuId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
    validator('param', z.object({ productId: z.string() })),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        customerId: z.string(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
