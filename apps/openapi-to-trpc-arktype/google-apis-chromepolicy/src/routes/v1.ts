import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
  GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
  GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
  GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
  GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1NetworkSettingSchema,
  GoogleChromePolicyVersionsV1PolicySchemaSchema,
  GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
  GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
  GoogleChromePolicyVersionsV1ResolveResponseSchema,
  GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  postV1CustomerPoliciesFilesUploadPolicyFile: t.procedure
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
        customer: 'string',
      }),
    )
    .output(GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchDelete: t.procedure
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
        customer: 'string',
        'requests?': type(GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema)
          .array()
          .describe(
            'List of policies that will be deleted as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsBatchModify: t.procedure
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
        customer: 'string',
        'requests?': type(GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema)
          .array()
          .describe(
            'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to a group resource. 3. All `policyTargetKey` values must have the same `app_id` key name in the `additionalTargetKeys`. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsListGroupPriorityOrdering: t.procedure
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
        customer: 'string',
        'policyNamespace?': type('string').describe(
          'The namespace of the policy type for the request.',
        ),
        'policySchema?': type('string').describe('The schema name of the policy for the request.'),
        'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
          'Required. The key of the target for which we want to retrieve the group priority ordering. The target resource must point to an app.',
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesGroupsUpdateGroupPriorityOrdering: t.procedure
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
        customer: 'string',
        'groupIds?': type('string[]').describe(
          'Required. The group IDs, in desired priority ordering.',
        ),
        'policyNamespace?': type('string').describe(
          'The namespace of the policy type for the request.',
        ),
        'policySchema?': type('string').describe('The schema name of the policy for the request.'),
        'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
          'Required. The key of the target for which we want to update the group priority ordering. The target resource must point to an app.',
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineCertificate: t.procedure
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
        customer: 'string',
        'ceritificateName?': type('string').describe(
          'Optional. The optional name of the certificate. If not specified, the certificate issuer will be used as the name.',
        ),
        'certificate?': type('string').describe(
          'Required. The raw contents of the .PEM, .CRT, or .CER file.',
        ),
        'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
          .array()
          .describe(
            'Optional. Certificate settings within the chrome.networks.certificates namespace.',
          ),
        'targetResource?': type('string').describe(
          'Required. The target resource on which this certificate is applied. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksDefineNetwork: t.procedure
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
        customer: 'string',
        'name?': type('string').describe('Required. Name of the new created network.'),
        'settings?': type(GoogleChromePolicyVersionsV1NetworkSettingSchema)
          .array()
          .describe('Required. Detailed network settings.'),
        'targetResource?': type('string').describe(
          'Required. The target resource on which this new network will be defined. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1DefineNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveCertificate: t.procedure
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
        customer: 'string',
        'networkId?': type('string').describe('Required. The GUID of the certificate to remove.'),
        'targetResource?': type('string').describe(
          'Required. The target resource on which this certificate will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesNetworksRemoveNetwork: t.procedure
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
        customer: 'string',
        'networkId?': type('string').describe('Required. The GUID of the network to remove.'),
        'targetResource?': type('string').describe(
          'Required. The target resource on which this network will be removed. The following resources are supported: * Organizational Unit ("orgunits/{orgunit_id}")',
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchInherit: t.procedure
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
        customer: 'string',
        'requests?': type(GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema)
          .array()
          .describe(
            'List of policies that have to inherit their values as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesOrgunitsBatchModify: t.procedure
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
        customer: 'string',
        'requests?': type(GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema)
          .array()
          .describe(
            'List of policies to modify as defined by the `requests`. All requests in the list must follow these restrictions: 1. All schemas in the list must have the same root namespace. 2. All `policyTargetKey.targetResource` values must point to an org unit resource. 3. All `policyTargetKey` values must have the same key names in the ` additionalTargetKeys`. This also means if one of the targets has an empty `additionalTargetKeys` map, all of the targets must have an empty `additionalTargetKeys` map. 4. No two modification requests can reference the same `policySchema` + ` policyTargetKey` pair. ',
          ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CustomerPoliciesResolve: t.procedure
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
        customer: 'string',
        'pageSize?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The maximum number of policies to return, defaults to 100 and has a maximum of 1000.',
        ),
        'pageToken?': type('string').describe(
          'The page token used to retrieve a specific page of the request.',
        ),
        'policySchemaFilter?': type('string').describe(
          'Required. The schema filter to apply to the resolve request. Specify a schema name to view a particular schema, for example: chrome.users.ShowLogoutButton Wildcards are supported, but only in the leaf portion of the schema name. Wildcards cannot be used in namespace directly. Please read https://developers.google.com/chrome/policy/guides/policy-schemas for details on schema namespaces. For example: Valid: "chrome.users.*", "chrome.users.apps.*", "chrome.printers.*" Invalid: "*", "*.users", "chrome.*", "chrome.*.apps.*"',
        ),
        'policyTargetKey?': GoogleChromePolicyVersionsV1PolicyTargetKeySchema.describe(
          'Required. The key of the target resource on which the policies should be resolved.',
        ),
      }),
    )
    .output(GoogleChromePolicyVersionsV1ResolveResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Name: t.procedure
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
    .output(GoogleChromePolicyVersionsV1PolicySchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentPolicySchemas: t.procedure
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
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
