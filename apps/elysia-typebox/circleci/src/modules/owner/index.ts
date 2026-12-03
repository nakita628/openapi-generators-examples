import { Elysia } from 'elysia'
import {
  BundleDiffSchema,
  BundlePayloadSchema,
  DecisionSchema,
  DecisionLogSchema,
  DecisionSettingsSchema,
  PolicySchema,
  PolicyBundleSchema,
  ViolationSchema,
} from '../../components/schemas'
import { OwnerModel } from './model'

export const owner = new Elysia()
  .model({
    BundleDiff: BundleDiffSchema,
    BundlePayload: BundlePayloadSchema,
    Decision: DecisionSchema,
    DecisionLog: DecisionLogSchema,
    DecisionSettings: DecisionSettingsSchema,
    Policy: PolicySchema,
    PolicyBundle: PolicyBundleSchema,
    Violation: ViolationSchema,
  })
  .get('/owner/:ownerID/context/:context/decision', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.GetDecisionLogsParams,
    query: OwnerModel.GetDecisionLogsQuery,
    response: {
      200: OwnerModel.GetDecisionLogsResponse200,
      400: OwnerModel.GetDecisionLogsResponse400,
      401: OwnerModel.GetDecisionLogsResponse401,
      403: OwnerModel.GetDecisionLogsResponse403,
      500: OwnerModel.GetDecisionLogsResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: "Retrieves the owner's decision audit logs.",
      description:
        "This endpoint will return a list of decision audit logs that were made using this owner's policies.",
      operationId: 'GetDecisionLogs',
    },
  })
  .post('/owner/:ownerID/context/:context/decision', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.MakeDecisionParams,
    body: OwnerModel.MakeDecisionBody,
    response: {
      200: 'Decision',
      400: OwnerModel.MakeDecisionResponse400,
      401: OwnerModel.MakeDecisionResponse401,
      500: OwnerModel.MakeDecisionResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Makes a decision',
      description:
        "This endpoint will evaluate input data (config+metadata) against owner's stored policies and return a decision.",
      operationId: 'MakeDecision',
    },
  })
  .get('/owner/:ownerID/context/:context/decision/settings', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.GetDecisionSettingsParams,
    response: {
      200: 'DecisionSettings',
      400: OwnerModel.GetDecisionSettingsResponse400,
      401: OwnerModel.GetDecisionSettingsResponse401,
      403: OwnerModel.GetDecisionSettingsResponse403,
      500: OwnerModel.GetDecisionSettingsResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Get the decision settings',
      description:
        'This endpoint retrieves the current decision settings (eg enable/disable policy evaluation)',
      operationId: 'GetDecisionSettings',
    },
  })
  .patch('/owner/:ownerID/context/:context/decision/settings', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.SetDecisionSettingsParams,
    body: 'DecisionSettings',
    response: {
      200: 'DecisionSettings',
      400: OwnerModel.SetDecisionSettingsResponse400,
      401: OwnerModel.SetDecisionSettingsResponse401,
      403: OwnerModel.SetDecisionSettingsResponse403,
      500: OwnerModel.SetDecisionSettingsResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Set the decision settings',
      description:
        'This endpoint allows modifying decision settings (eg enable/disable policy evaluation)',
      operationId: 'SetDecisionSettings',
    },
  })
  .get('/owner/:ownerID/context/:context/decision/:decisionID', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.GetDecisionLogParams,
    response: {
      200: 'DecisionLog',
      400: OwnerModel.GetDecisionLogResponse400,
      401: OwnerModel.GetDecisionLogResponse401,
      403: OwnerModel.GetDecisionLogResponse403,
      404: OwnerModel.GetDecisionLogResponse404,
      500: OwnerModel.GetDecisionLogResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: "Retrieves the owner's decision audit log by given decisionID",
      description: 'This endpoint will retrieve a decision for a given decision log ID',
      operationId: 'GetDecisionLog',
    },
  })
  .get('/owner/:ownerID/context/:context/decision/:decisionID/policy-bundle', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.GetDecisionLogPolicyBundleParams,
    response: {
      200: 'PolicyBundle',
      400: OwnerModel.GetDecisionLogPolicyBundleResponse400,
      401: OwnerModel.GetDecisionLogPolicyBundleResponse401,
      403: OwnerModel.GetDecisionLogPolicyBundleResponse403,
      404: OwnerModel.GetDecisionLogPolicyBundleResponse404,
      500: OwnerModel.GetDecisionLogPolicyBundleResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Retrieves Policy Bundle for a given decision log ID',
      description: 'This endpoint will retrieve a policy bundle for a given decision log ID',
      operationId: 'GetDecisionLogPolicyBundle',
    },
  })
  .get('/owner/:ownerID/context/:context/policy-bundle', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.GetPolicyBundleParams,
    response: {
      200: 'PolicyBundle',
      400: OwnerModel.GetPolicyBundleResponse400,
      401: OwnerModel.GetPolicyBundleResponse401,
      403: OwnerModel.GetPolicyBundleResponse403,
      500: OwnerModel.GetPolicyBundleResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Retrieves Policy Bundle',
      description: 'This endpoint will retrieve a policy bundle',
      operationId: 'GetPolicyBundle',
    },
  })
  .post('/owner/:ownerID/context/:context/policy-bundle', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.CreatePolicyBundleParams,
    query: OwnerModel.CreatePolicyBundleQuery,
    body: 'BundlePayload',
    response: {
      200: 'BundleDiff',
      201: 'BundleDiff',
      400: OwnerModel.CreatePolicyBundleResponse400,
      401: OwnerModel.CreatePolicyBundleResponse401,
      403: OwnerModel.CreatePolicyBundleResponse403,
      413: OwnerModel.CreatePolicyBundleResponse413,
      500: OwnerModel.CreatePolicyBundleResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Creates policy bundle for the context',
      description:
        'This endpoint replaces the current policy bundle with the provided policy bundle',
      operationId: 'CreatePolicyBundle',
    },
  })
  .get('/owner/:ownerID/context/:context/policy-bundle/:policyName', ({ params }) => { throw new Error('Not implemented') }, {
    params: OwnerModel.GetPolicyDocumentParams,
    response: {
      200: 'Policy',
      400: OwnerModel.GetPolicyDocumentResponse400,
      401: OwnerModel.GetPolicyDocumentResponse401,
      403: OwnerModel.GetPolicyDocumentResponse403,
      404: OwnerModel.GetPolicyDocumentResponse404,
      500: OwnerModel.GetPolicyDocumentResponse500,
    },
    detail: {
      tags: ['Policy Management'],
      summary: 'Retrieves a policy document',
      description: 'This endpoint will retrieve a policy document.',
      operationId: 'GetPolicyDocument',
    },
  })
