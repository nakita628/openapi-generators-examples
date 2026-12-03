import { Elysia } from 'elysia'
import {
  ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema,
  GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema,
  GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema,
  GoogleChromePolicyVersionsV1DefineCertificateRequestSchema,
  GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
  GoogleChromePolicyVersionsV1DefineNetworkRequestSchema,
  GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
  GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1FieldConstraintsSchema,
  GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema,
  GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
  GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
  GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema,
  GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema,
  GoogleChromePolicyVersionsV1NetworkSettingSchema,
  GoogleChromePolicyVersionsV1NumericRangeConstraintSchema,
  GoogleChromePolicyVersionsV1PolicySchemaSchema,
  GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema,
  GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema,
  GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema,
  GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema,
  GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema,
  GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
  GoogleChromePolicyVersionsV1PolicyValueSchema,
  GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema,
  GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema,
  GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
  GoogleChromePolicyVersionsV1ResolveRequestSchema,
  GoogleChromePolicyVersionsV1ResolveResponseSchema,
  GoogleChromePolicyVersionsV1ResolvedPolicySchema,
  GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema,
  GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema,
  GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
  GoogleProtobufEmptySchema,
  GoogleTypeDateSchema,
  Proto2DescriptorProtoSchema,
  Proto2EnumDescriptorProtoSchema,
  Proto2EnumValueDescriptorProtoSchema,
  Proto2FieldDescriptorProtoSchema,
  Proto2FileDescriptorProtoSchema,
  Proto2OneofDescriptorProtoSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycle:
      ChromeCrosDpanelAutosettingsProtoPolicyApiLifecycleSchema,
    GoogleChromePolicyVersionsV1AdditionalTargetKeyName:
      GoogleChromePolicyVersionsV1AdditionalTargetKeyNameSchema,
    GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest:
      GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequestSchema,
    GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest:
      GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequestSchema,
    GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest:
      GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequestSchema,
    GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest:
      GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequestSchema,
    GoogleChromePolicyVersionsV1DefineCertificateRequest:
      GoogleChromePolicyVersionsV1DefineCertificateRequestSchema,
    GoogleChromePolicyVersionsV1DefineCertificateResponse:
      GoogleChromePolicyVersionsV1DefineCertificateResponseSchema,
    GoogleChromePolicyVersionsV1DefineNetworkRequest:
      GoogleChromePolicyVersionsV1DefineNetworkRequestSchema,
    GoogleChromePolicyVersionsV1DefineNetworkResponse:
      GoogleChromePolicyVersionsV1DefineNetworkResponseSchema,
    GoogleChromePolicyVersionsV1DeleteGroupPolicyRequest:
      GoogleChromePolicyVersionsV1DeleteGroupPolicyRequestSchema,
    GoogleChromePolicyVersionsV1FieldConstraints:
      GoogleChromePolicyVersionsV1FieldConstraintsSchema,
    GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequest:
      GoogleChromePolicyVersionsV1InheritOrgUnitPolicyRequestSchema,
    GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest:
      GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequestSchema,
    GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse:
      GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponseSchema,
    GoogleChromePolicyVersionsV1ListPolicySchemasResponse:
      GoogleChromePolicyVersionsV1ListPolicySchemasResponseSchema,
    GoogleChromePolicyVersionsV1ModifyGroupPolicyRequest:
      GoogleChromePolicyVersionsV1ModifyGroupPolicyRequestSchema,
    GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequest:
      GoogleChromePolicyVersionsV1ModifyOrgUnitPolicyRequestSchema,
    GoogleChromePolicyVersionsV1NetworkSetting: GoogleChromePolicyVersionsV1NetworkSettingSchema,
    GoogleChromePolicyVersionsV1NumericRangeConstraint:
      GoogleChromePolicyVersionsV1NumericRangeConstraintSchema,
    GoogleChromePolicyVersionsV1PolicySchema: GoogleChromePolicyVersionsV1PolicySchemaSchema,
    GoogleChromePolicyVersionsV1PolicySchemaFieldDependencies:
      GoogleChromePolicyVersionsV1PolicySchemaFieldDependenciesSchema,
    GoogleChromePolicyVersionsV1PolicySchemaFieldDescription:
      GoogleChromePolicyVersionsV1PolicySchemaFieldDescriptionSchema,
    GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescription:
      GoogleChromePolicyVersionsV1PolicySchemaFieldKnownValueDescriptionSchema,
    GoogleChromePolicyVersionsV1PolicySchemaNoticeDescription:
      GoogleChromePolicyVersionsV1PolicySchemaNoticeDescriptionSchema,
    GoogleChromePolicyVersionsV1PolicySchemaRequiredItems:
      GoogleChromePolicyVersionsV1PolicySchemaRequiredItemsSchema,
    GoogleChromePolicyVersionsV1PolicyTargetKey: GoogleChromePolicyVersionsV1PolicyTargetKeySchema,
    GoogleChromePolicyVersionsV1PolicyValue: GoogleChromePolicyVersionsV1PolicyValueSchema,
    GoogleChromePolicyVersionsV1RemoveCertificateRequest:
      GoogleChromePolicyVersionsV1RemoveCertificateRequestSchema,
    GoogleChromePolicyVersionsV1RemoveCertificateResponse:
      GoogleChromePolicyVersionsV1RemoveCertificateResponseSchema,
    GoogleChromePolicyVersionsV1RemoveNetworkRequest:
      GoogleChromePolicyVersionsV1RemoveNetworkRequestSchema,
    GoogleChromePolicyVersionsV1RemoveNetworkResponse:
      GoogleChromePolicyVersionsV1RemoveNetworkResponseSchema,
    GoogleChromePolicyVersionsV1ResolveRequest: GoogleChromePolicyVersionsV1ResolveRequestSchema,
    GoogleChromePolicyVersionsV1ResolveResponse: GoogleChromePolicyVersionsV1ResolveResponseSchema,
    GoogleChromePolicyVersionsV1ResolvedPolicy: GoogleChromePolicyVersionsV1ResolvedPolicySchema,
    GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest:
      GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequestSchema,
    GoogleChromePolicyVersionsV1UploadPolicyFileRequest:
      GoogleChromePolicyVersionsV1UploadPolicyFileRequestSchema,
    GoogleChromePolicyVersionsV1UploadPolicyFileResponse:
      GoogleChromePolicyVersionsV1UploadPolicyFileResponseSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleTypeDate: GoogleTypeDateSchema,
    Proto2DescriptorProto: Proto2DescriptorProtoSchema,
    Proto2EnumDescriptorProto: Proto2EnumDescriptorProtoSchema,
    Proto2EnumValueDescriptorProto: Proto2EnumValueDescriptorProtoSchema,
    Proto2FieldDescriptorProto: Proto2FieldDescriptorProtoSchema,
    Proto2FileDescriptorProto: Proto2FileDescriptorProtoSchema,
    Proto2OneofDescriptorProto: Proto2OneofDescriptorProtoSchema,
  })
  .post('/v1/:customer/policies/files:uploadPolicyFile', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyMediaUploadParams,
    query: V1Model.chromepolicyMediaUploadQuery,
    body: 'GoogleChromePolicyVersionsV1UploadPolicyFileRequest',
    response: { 200: 'GoogleChromePolicyVersionsV1UploadPolicyFileResponse' },
    detail: {
      tags: ['media'],
      description:
        'Creates an enterprise file from the content provided by user. Returns a public download url for end user.',
      operationId: 'chromepolicy.media.upload',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/groups:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesGroupsBatchDeleteParams,
    query: V1Model.chromepolicyCustomersPoliciesGroupsBatchDeleteQuery,
    body: 'GoogleChromePolicyVersionsV1BatchDeleteGroupPoliciesRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['customers'],
      description:
        'Delete multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.groups.batchDelete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/groups:batchModify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesGroupsBatchModifyParams,
    query: V1Model.chromepolicyCustomersPoliciesGroupsBatchModifyQuery,
    body: 'GoogleChromePolicyVersionsV1BatchModifyGroupPoliciesRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['customers'],
      description:
        'Modify multiple policy values that are applied to a specific group. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.groups.batchModify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post(
    '/v1/:customer/policies/groups:listGroupPriorityOrdering',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.chromepolicyCustomersPoliciesGroupsListGroupPriorityOrderingParams,
      query: V1Model.chromepolicyCustomersPoliciesGroupsListGroupPriorityOrderingQuery,
      body: 'GoogleChromePolicyVersionsV1ListGroupPriorityOrderingRequest',
      response: { 200: 'GoogleChromePolicyVersionsV1ListGroupPriorityOrderingResponse' },
      detail: {
        tags: ['customers'],
        description:
          'Retrieve a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
        operationId: 'chromepolicy.customers.policies.groups.listGroupPriorityOrdering',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
            Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
          },
          {
            Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
            Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          },
        ],
      },
    },
  )
  .post(
    '/v1/:customer/policies/groups:updateGroupPriorityOrdering',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.chromepolicyCustomersPoliciesGroupsUpdateGroupPriorityOrderingParams,
      query: V1Model.chromepolicyCustomersPoliciesGroupsUpdateGroupPriorityOrderingQuery,
      body: 'GoogleChromePolicyVersionsV1UpdateGroupPriorityOrderingRequest',
      response: { 200: 'GoogleProtobufEmpty' },
      detail: {
        tags: ['customers'],
        description:
          'Update a group priority ordering for an app. The target app must be supplied in `additionalTargetKeyNames` in the PolicyTargetKey. On failure the request will return the error details as part of the google.rpc.Status.',
        operationId: 'chromepolicy.customers.policies.groups.updateGroupPriorityOrdering',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
            Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
          },
        ],
      },
    },
  )
  .post('/v1/:customer/policies/networks:defineCertificate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesNetworksDefineCertificateParams,
    query: V1Model.chromepolicyCustomersPoliciesNetworksDefineCertificateQuery,
    body: 'GoogleChromePolicyVersionsV1DefineCertificateRequest',
    response: { 200: 'GoogleChromePolicyVersionsV1DefineCertificateResponse' },
    detail: {
      tags: ['customers'],
      description: 'Creates a certificate at a specified OU for a customer.',
      operationId: 'chromepolicy.customers.policies.networks.defineCertificate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/networks:defineNetwork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesNetworksDefineNetworkParams,
    query: V1Model.chromepolicyCustomersPoliciesNetworksDefineNetworkQuery,
    body: 'GoogleChromePolicyVersionsV1DefineNetworkRequest',
    response: { 200: 'GoogleChromePolicyVersionsV1DefineNetworkResponse' },
    detail: {
      tags: ['customers'],
      description: 'Define a new network.',
      operationId: 'chromepolicy.customers.policies.networks.defineNetwork',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/networks:removeCertificate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesNetworksRemoveCertificateParams,
    query: V1Model.chromepolicyCustomersPoliciesNetworksRemoveCertificateQuery,
    body: 'GoogleChromePolicyVersionsV1RemoveCertificateRequest',
    response: { 200: 'GoogleChromePolicyVersionsV1RemoveCertificateResponse' },
    detail: {
      tags: ['customers'],
      description: 'Remove an existing certificate by guid.',
      operationId: 'chromepolicy.customers.policies.networks.removeCertificate',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/networks:removeNetwork', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesNetworksRemoveNetworkParams,
    query: V1Model.chromepolicyCustomersPoliciesNetworksRemoveNetworkQuery,
    body: 'GoogleChromePolicyVersionsV1RemoveNetworkRequest',
    response: { 200: 'GoogleChromePolicyVersionsV1RemoveNetworkResponse' },
    detail: {
      tags: ['customers'],
      description: 'Remove an existing network by guid.',
      operationId: 'chromepolicy.customers.policies.networks.removeNetwork',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/orgunits:batchInherit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesOrgunitsBatchInheritParams,
    query: V1Model.chromepolicyCustomersPoliciesOrgunitsBatchInheritQuery,
    body: 'GoogleChromePolicyVersionsV1BatchInheritOrgUnitPoliciesRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['customers'],
      description:
        'Modify multiple policy values that are applied to a specific org unit so that they now inherit the value from a parent (if applicable). All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.orgunits.batchInherit',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies/orgunits:batchModify', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesOrgunitsBatchModifyParams,
    query: V1Model.chromepolicyCustomersPoliciesOrgunitsBatchModifyQuery,
    body: 'GoogleChromePolicyVersionsV1BatchModifyOrgUnitPoliciesRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['customers'],
      description:
        'Modify multiple policy values that are applied to a specific org unit. All targets must have the same target format. That is to say that they must point to the same target resource and must have the same keys specified in `additionalTargetKeyNames`, though the values for those keys may be different. On failure the request will return the error details as part of the google.rpc.Status.',
      operationId: 'chromepolicy.customers.policies.orgunits.batchModify',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
      ],
    },
  })
  .post('/v1/:customer/policies:resolve', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPoliciesResolveParams,
    query: V1Model.chromepolicyCustomersPoliciesResolveQuery,
    body: 'GoogleChromePolicyVersionsV1ResolveRequest',
    response: { 200: 'GoogleChromePolicyVersionsV1ResolveResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Gets the resolved policy values for a list of policies that match a search query.',
      operationId: 'chromepolicy.customers.policies.resolve',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPolicySchemasGetParams,
    query: V1Model.chromepolicyCustomersPolicySchemasGetQuery,
    response: { 200: 'GoogleChromePolicyVersionsV1PolicySchema' },
    detail: {
      tags: ['customers'],
      description: 'Get a specific policy schema for a customer by its resource name.',
      operationId: 'chromepolicy.customers.policySchemas.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
    },
  })
  .get('/v1/:customer/policySchemas', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.chromepolicyCustomersPolicySchemasListParams,
    query: V1Model.chromepolicyCustomersPolicySchemasListQuery,
    response: { 200: 'GoogleChromePolicyVersionsV1ListPolicySchemasResponse' },
    detail: {
      tags: ['customers'],
      description:
        'Gets a list of policy schemas that match a specified filter value for a given customer.',
      operationId: 'chromepolicy.customers.policySchemas.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/chrome.management.policy.readonly'],
        },
      ],
    },
  })
