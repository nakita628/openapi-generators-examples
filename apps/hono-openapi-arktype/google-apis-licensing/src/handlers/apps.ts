import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    validator('param', type({ productId: 'string', skuId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ productId: 'string', skuId: 'string', userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ productId: 'string', skuId: 'string', userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ productId: 'string', skuId: 'string', userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ productId: 'string', skuId: 'string', userId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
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
    validator('param', type({ productId: 'string', skuId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': 'string',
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
    validator('param', type({ productId: 'string' })),
    validator(
      'query',
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        customerId: 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
