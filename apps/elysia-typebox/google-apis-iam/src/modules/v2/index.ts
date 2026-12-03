import { Elysia } from 'elysia'
import {
  GoogleIamV2DenyRuleSchema,
  GoogleIamV2ListPoliciesResponseSchema,
  GoogleIamV2PolicySchema,
  GoogleIamV2PolicyRuleSchema,
  GoogleLongrunningOperationSchema,
  GoogleRpcStatusSchema,
  GoogleTypeExprSchema,
} from '../../components/schemas'
import { V2Model } from './model'

export const v2 = new Elysia()
  .model({
    GoogleIamV2DenyRule: GoogleIamV2DenyRuleSchema,
    GoogleIamV2ListPoliciesResponse: GoogleIamV2ListPoliciesResponseSchema,
    GoogleIamV2Policy: GoogleIamV2PolicySchema,
    GoogleIamV2PolicyRule: GoogleIamV2PolicyRuleSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeExpr: GoogleTypeExprSchema,
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.iamPoliciesOperationsGetParams,
    query: V2Model.iamPoliciesOperationsGetQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['policies'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service.',
      operationId: 'iam.policies.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.iamPoliciesUpdateParams,
    query: V2Model.iamPoliciesUpdateQuery,
    body: 'GoogleIamV2Policy',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['policies'],
      description:
        'Updates the specified policy. You can update only the rules and the display name for the policy. To update a policy, you should use a read-modify-write loop: 1. Use GetPolicy to read the current version of the policy. 2. Modify the policy as needed. 3. Use `UpdatePolicy` to write the updated policy. This pattern helps prevent conflicts between concurrent updates.',
      operationId: 'iam.policies.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.iamPoliciesDeleteParams,
    query: V2Model.iamPoliciesDeleteQuery,
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['policies'],
      description: 'Deletes a policy. This action is permanent.',
      operationId: 'iam.policies.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2Model.iamPoliciesListPoliciesParams,
    query: V2Model.iamPoliciesListPoliciesQuery,
    response: { 200: 'GoogleIamV2ListPoliciesResponse' },
    detail: {
      tags: ['policies'],
      description:
        'Retrieves the policies of the specified kind that are attached to a resource. The response lists only policy metadata. In particular, policy rules are omitted.',
      operationId: 'iam.policies.listPolicies',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2Model.iamPoliciesCreatePolicyParams,
    query: V2Model.iamPoliciesCreatePolicyQuery,
    body: 'GoogleIamV2Policy',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['policies'],
      description: 'Creates a policy.',
      operationId: 'iam.policies.createPolicy',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
