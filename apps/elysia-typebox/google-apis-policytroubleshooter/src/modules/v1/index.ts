import { Elysia } from 'elysia'
import {
  GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
  GoogleCloudPolicytroubleshooterV1BindingExplanationSchema,
  GoogleCloudPolicytroubleshooterV1BindingExplanationAnnotatedMembershipSchema,
  GoogleCloudPolicytroubleshooterV1ExplainedPolicySchema,
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequestSchema,
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema,
  GoogleIamV1AuditConfigSchema,
  GoogleIamV1AuditLogConfigSchema,
  GoogleIamV1BindingSchema,
  GoogleIamV1PolicySchema,
  GoogleRpcStatusSchema,
  GoogleTypeExprSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudPolicytroubleshooterV1AccessTuple:
      GoogleCloudPolicytroubleshooterV1AccessTupleSchema,
    GoogleCloudPolicytroubleshooterV1BindingExplanation:
      GoogleCloudPolicytroubleshooterV1BindingExplanationSchema,
    GoogleCloudPolicytroubleshooterV1BindingExplanationAnnotatedMembership:
      GoogleCloudPolicytroubleshooterV1BindingExplanationAnnotatedMembershipSchema,
    GoogleCloudPolicytroubleshooterV1ExplainedPolicy:
      GoogleCloudPolicytroubleshooterV1ExplainedPolicySchema,
    GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequest:
      GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequestSchema,
    GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponse:
      GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema,
    GoogleIamV1AuditConfig: GoogleIamV1AuditConfigSchema,
    GoogleIamV1AuditLogConfig: GoogleIamV1AuditLogConfigSchema,
    GoogleIamV1Binding: GoogleIamV1BindingSchema,
    GoogleIamV1Policy: GoogleIamV1PolicySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
    GoogleTypeExpr: GoogleTypeExprSchema,
  })
  .post('/v1/iam:troubleshoot', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V1Model.policytroubleshooterIamTroubleshootQuery,
    body: 'GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequest',
    response: { 200: 'GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponse' },
    detail: {
      tags: ['iam'],
      description:
        'Checks whether a principal has a specific permission for a specific resource, and explains why the principal does or does not have that permission.',
      operationId: 'policytroubleshooter.iam.troubleshoot',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
