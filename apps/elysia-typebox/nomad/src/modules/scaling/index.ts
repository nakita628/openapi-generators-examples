import { Elysia, t } from 'elysia'
import { ScalingPolicySchema, ScalingPolicyListStubSchema } from '../../components/schemas'
import { ScalingModel } from './model'

export const scaling = new Elysia()
  .model({ ScalingPolicy: ScalingPolicySchema, ScalingPolicyListStub: ScalingPolicyListStubSchema })
  .get('/scaling/policies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ScalingModel.GetScalingPoliciesQuery,
    headers: ScalingModel.GetScalingPoliciesHeaders,
    response: {
      200: ScalingModel.GetScalingPoliciesResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Scaling'],
      operationId: 'GetScalingPolicies',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/scaling/policy/:policyID', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: ScalingModel.GetScalingPolicyParams,
    query: ScalingModel.GetScalingPolicyQuery,
    headers: ScalingModel.GetScalingPolicyHeaders,
    response: { 200: 'ScalingPolicy', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Scaling'],
      operationId: 'GetScalingPolicy',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
