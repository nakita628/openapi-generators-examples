import { Elysia } from 'elysia'
import {
  GoogleCloudOrgpolicyV2AlternatePolicySpecSchema,
  GoogleCloudOrgpolicyV2ConstraintSchema,
  GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema,
  GoogleCloudOrgpolicyV2ConstraintListConstraintSchema,
  GoogleCloudOrgpolicyV2CustomConstraintSchema,
  GoogleCloudOrgpolicyV2ListConstraintsResponseSchema,
  GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema,
  GoogleCloudOrgpolicyV2ListPoliciesResponseSchema,
  GoogleCloudOrgpolicyV2PolicySchema,
  GoogleCloudOrgpolicyV2PolicySpecSchema,
  GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema,
  GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema,
  GoogleProtobufEmptySchema,
  GoogleTypeExprSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    GoogleCloudOrgpolicyV2AlternatePolicySpec: GoogleCloudOrgpolicyV2AlternatePolicySpecSchema,
    GoogleCloudOrgpolicyV2Constraint: GoogleCloudOrgpolicyV2ConstraintSchema,
    GoogleCloudOrgpolicyV2ConstraintBooleanConstraint:
      GoogleCloudOrgpolicyV2ConstraintBooleanConstraintSchema,
    GoogleCloudOrgpolicyV2ConstraintListConstraint:
      GoogleCloudOrgpolicyV2ConstraintListConstraintSchema,
    GoogleCloudOrgpolicyV2CustomConstraint: GoogleCloudOrgpolicyV2CustomConstraintSchema,
    GoogleCloudOrgpolicyV2ListConstraintsResponse:
      GoogleCloudOrgpolicyV2ListConstraintsResponseSchema,
    GoogleCloudOrgpolicyV2ListCustomConstraintsResponse:
      GoogleCloudOrgpolicyV2ListCustomConstraintsResponseSchema,
    GoogleCloudOrgpolicyV2ListPoliciesResponse: GoogleCloudOrgpolicyV2ListPoliciesResponseSchema,
    GoogleCloudOrgpolicyV2Policy: GoogleCloudOrgpolicyV2PolicySchema,
    GoogleCloudOrgpolicyV2PolicySpec: GoogleCloudOrgpolicyV2PolicySpecSchema,
    GoogleCloudOrgpolicyV2PolicySpecPolicyRule: GoogleCloudOrgpolicyV2PolicySpecPolicyRuleSchema,
    GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValues:
      GoogleCloudOrgpolicyV2PolicySpecPolicyRuleStringValuesSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleTypeExpr: GoogleTypeExprSchema,
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyProjectsPoliciesGetParams,
    query: V2Model.orgpolicyProjectsPoliciesGetQuery,
    response: { 200: 'GoogleCloudOrgpolicyV2Policy' },
    detail: {
      tags: ['projects'],
      description:
        'Gets a policy on a resource. If no policy is set on the resource, `NOT_FOUND` is returned. The `etag` value can be used with `UpdatePolicy()` to update a policy during read-modify-write.',
      operationId: 'orgpolicy.projects.policies.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyProjectsPoliciesDeleteParams,
    query: V2Model.orgpolicyProjectsPoliciesDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes a policy. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint or organization policy does not exist.',
      operationId: 'orgpolicy.projects.policies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyProjectsPoliciesPatchParams,
    query: V2Model.orgpolicyProjectsPoliciesPatchQuery,
    body: 'GoogleCloudOrgpolicyV2Policy',
    response: { 200: 'GoogleCloudOrgpolicyV2Policy' },
    detail: {
      tags: ['projects'],
      description:
        'Updates a policy. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint or the policy do not exist. Returns a `google.rpc.Status` with `google.rpc.Code.ABORTED` if the etag supplied in the request does not match the persisted etag of the policy Note: the supplied policy will perform a full overwrite of all fields.',
      operationId: 'orgpolicy.projects.policies.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/constraints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyProjectsConstraintsListParams,
    query: V2Model.orgpolicyProjectsConstraintsListQuery,
    response: { 200: 'GoogleCloudOrgpolicyV2ListConstraintsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists constraints that could be applied on the specified resource.',
      operationId: 'orgpolicy.projects.constraints.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/customConstraints', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyOrganizationsCustomConstraintsListParams,
    query: V2Model.orgpolicyOrganizationsCustomConstraintsListQuery,
    response: { 200: 'GoogleCloudOrgpolicyV2ListCustomConstraintsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        'Retrieves all of the custom constraints that exist on a particular organization resource.',
      operationId: 'orgpolicy.organizations.customConstraints.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/customConstraints', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyOrganizationsCustomConstraintsCreateParams,
    query: V2Model.orgpolicyOrganizationsCustomConstraintsCreateQuery,
    body: 'GoogleCloudOrgpolicyV2CustomConstraint',
    response: { 200: 'GoogleCloudOrgpolicyV2CustomConstraint' },
    detail: {
      tags: ['organizations'],
      description:
        'Creates a custom constraint. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the organization does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.ALREADY_EXISTS` if the constraint already exists on the given organization.',
      operationId: 'orgpolicy.organizations.customConstraints.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent/policies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyProjectsPoliciesListParams,
    query: V2Model.orgpolicyProjectsPoliciesListQuery,
    response: { 200: 'GoogleCloudOrgpolicyV2ListPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Retrieves all of the policies that exist on a particular resource.',
      operationId: 'orgpolicy.projects.policies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent/policies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.orgpolicyProjectsPoliciesCreateParams,
    query: V2Model.orgpolicyProjectsPoliciesCreateQuery,
    body: 'GoogleCloudOrgpolicyV2Policy',
    response: { 200: 'GoogleCloudOrgpolicyV2Policy' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a policy. Returns a `google.rpc.Status` with `google.rpc.Code.NOT_FOUND` if the constraint does not exist. Returns a `google.rpc.Status` with `google.rpc.Code.ALREADY_EXISTS` if the policy already exists on the given Google Cloud resource.',
      operationId: 'orgpolicy.projects.policies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
