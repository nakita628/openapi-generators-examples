import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { EmptySchema, LicenseAssignmentListSchema, LicenseAssignmentSchema } from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsLicensingV1ProductProductIdSkuSkuIdUser: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        skuId: 'string',
        'userId?': type('string').describe('Email id of the user'),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        skuId: 'string',
        userId: 'string',
      }),
    )
    .output(LicenseAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        skuId: 'string',
        userId: 'string',
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        ),
        'productName?': type('string').describe('Display Name of the product.'),
        'selfLink?': type('string').describe('Link to this page.'),
        'skuName?': type('string').describe('Display Name of the sku of the product.'),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        skuId: 'string',
        userId: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        skuId: 'string',
        userId: 'string',
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        ),
        'productName?': type('string').describe('Display Name of the product.'),
        'selfLink?': type('string').describe('Link to this page.'),
        'skuName?': type('string').describe('Display Name of the sku of the product.'),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdSkuSkuIdUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        skuId: 'string',
        customerId: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'pageToken?': 'string',
      }),
    )
    .output(LicenseAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdUsers: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        productId: 'string',
        customerId: 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'pageToken?': 'string',
      }),
    )
    .output(LicenseAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
