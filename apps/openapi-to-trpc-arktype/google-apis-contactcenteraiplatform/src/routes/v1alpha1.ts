import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminUserSchema,
  ContactCenterQuotaSchema,
  EmptySchema,
  InstanceConfigSchema,
  ListContactCentersResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  OperationSchema,
  SAMLParamsSchema,
  URIsSchema,
} from '../components'

const t = initTRPC.create()

export const v1alpha1Router = t.router({
  getV1alpha1Name: t.procedure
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
        name: 'string',
      }),
    )
    .output(OperationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1alpha1Name: t.procedure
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
        name: 'string',
        'requestId?': 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1alpha1Name: t.procedure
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
        name: 'string',
        'requestId?': 'string',
        'updateMask?': 'string',
        'adminUser?': AdminUserSchema.describe(
          'Optional. Info about the first admin user, such as given name and family name.',
        ),
        'ccaipManagedUsers?': type('boolean').describe(
          'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
        ),
        'createTime?': type('string').describe('Output only. [Output only] Create time stamp'),
        'customerDomainPrefix?': type('string').describe(
          'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
        ),
        'displayName?': type('string').describe(
          'Required. A user friendly name for the ContactCenter.',
        ),
        'instanceConfig?': InstanceConfigSchema.describe(
          'The configuration of this instance, it is currently immutable once created.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs'),
        'samlParams?': SAMLParamsSchema.describe('Optional. Params that sets up Google as IdP.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'STATE_DEPLOYING' | 'STATE_DEPLOYED' | 'STATE_TERMINATING' | 'STATE_FAILED' | 'STATE_TERMINATING_FAILED' | 'STATE_TERMINATED'",
        ).describe('Output only. The state of this contact center.'),
        'updateTime?': type('string').describe('Output only. [Output only] Update time stamp'),
        'uris?': URIsSchema.describe('Output only. URIs to access the deployed ContactCenters.'),
        'userEmail?': type('string').describe('Optional. Email address of the first admin user.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameLocations: t.procedure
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
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1NameOperations: t.procedure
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
        name: 'string',
        'filter?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListOperationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1NameCancel: t.procedure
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
        name: 'string',
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentContactCenters: t.procedure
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
        parent: 'string',
        'filter?': 'string',
        'orderBy?': 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(ListContactCentersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1alpha1ParentContactCenters: t.procedure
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
        parent: 'string',
        'contactCenterId?': 'string',
        'requestId?': 'string',
        'adminUser?': AdminUserSchema.describe(
          'Optional. Info about the first admin user, such as given name and family name.',
        ),
        'ccaipManagedUsers?': type('boolean').describe(
          'Optional. Whether to enable users to be created in the CCAIP-instance concurrently to having users in Cloud identity',
        ),
        'createTime?': type('string').describe('Output only. [Output only] Create time stamp'),
        'customerDomainPrefix?': type('string').describe(
          'Required. Immutable. At least 2 and max 16 char long, must conform to [RFC 1035](https://www.ietf.org/rfc/rfc1035.txt).',
        ),
        'displayName?': type('string').describe(
          'Required. A user friendly name for the ContactCenter.',
        ),
        'instanceConfig?': InstanceConfigSchema.describe(
          'The configuration of this instance, it is currently immutable once created.',
        ),
        'labels?': type({ '[string]': 'string' }).describe('Labels as key value pairs'),
        'name?': type('string').describe('name of resource'),
        'samlParams?': SAMLParamsSchema.describe('Optional. Params that sets up Google as IdP.'),
        'state?': type(
          "'STATE_UNSPECIFIED' | 'STATE_DEPLOYING' | 'STATE_DEPLOYED' | 'STATE_TERMINATING' | 'STATE_FAILED' | 'STATE_TERMINATING_FAILED' | 'STATE_TERMINATED'",
        ).describe('Output only. The state of this contact center.'),
        'updateTime?': type('string').describe('Output only. [Output only] Update time stamp'),
        'uris?': URIsSchema.describe('Output only. URIs to access the deployed ContactCenters.'),
        'userEmail?': type('string').describe('Optional. Email address of the first admin user.'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1alpha1ParentQueryContactCenterQuota: t.procedure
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
        parent: 'string',
      }),
    )
    .output(ContactCenterQuotaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
