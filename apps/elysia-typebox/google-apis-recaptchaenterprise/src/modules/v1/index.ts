import { Elysia } from 'elysia'
import {
  GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema,
  GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema,
  GoogleCloudRecaptchaenterpriseV1AssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema,
  GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema,
  GoogleCloudRecaptchaenterpriseV1EventSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema,
  GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema,
  GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
  GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema,
  GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema,
  GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema,
  GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema,
  GoogleCloudRecaptchaenterpriseV1KeySchema,
  GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema,
  GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema,
  GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema,
  GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema,
  GoogleCloudRecaptchaenterpriseV1MetricsSchema,
  GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
  GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema,
  GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema,
  GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema,
  GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema,
  GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema,
  GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema,
  GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema,
  GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema,
  GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema,
  GoogleCloudRecaptchaenterpriseV1TransactionDataSchema,
  GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema,
  GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema,
  GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema,
  GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema,
  GoogleCloudRecaptchaenterpriseV1WafSettingsSchema,
  GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessment:
      GoogleCloudRecaptchaenterpriseV1AccountDefenderAssessmentSchema,
    GoogleCloudRecaptchaenterpriseV1AccountVerificationInfo:
      GoogleCloudRecaptchaenterpriseV1AccountVerificationInfoSchema,
    GoogleCloudRecaptchaenterpriseV1AndroidKeySettings:
      GoogleCloudRecaptchaenterpriseV1AndroidKeySettingsSchema,
    GoogleCloudRecaptchaenterpriseV1Assessment: GoogleCloudRecaptchaenterpriseV1AssessmentSchema,
    GoogleCloudRecaptchaenterpriseV1ChallengeMetrics:
      GoogleCloudRecaptchaenterpriseV1ChallengeMetricsSchema,
    GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfo:
      GoogleCloudRecaptchaenterpriseV1EndpointVerificationInfoSchema,
    GoogleCloudRecaptchaenterpriseV1Event: GoogleCloudRecaptchaenterpriseV1EventSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallAction:
      GoogleCloudRecaptchaenterpriseV1FirewallActionSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallActionAllowAction:
      GoogleCloudRecaptchaenterpriseV1FirewallActionAllowActionSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallActionBlockAction:
      GoogleCloudRecaptchaenterpriseV1FirewallActionBlockActionSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectAction:
      GoogleCloudRecaptchaenterpriseV1FirewallActionRedirectActionSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderAction:
      GoogleCloudRecaptchaenterpriseV1FirewallActionSetHeaderActionSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteAction:
      GoogleCloudRecaptchaenterpriseV1FirewallActionSubstituteActionSchema,
    GoogleCloudRecaptchaenterpriseV1FirewallPolicy:
      GoogleCloudRecaptchaenterpriseV1FirewallPolicySchema,
    GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessment:
      GoogleCloudRecaptchaenterpriseV1FirewallPolicyAssessmentSchema,
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessment:
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentSchema,
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdict:
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentBehavioralTrustVerdictSchema,
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdict:
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentCardTestingVerdictSchema,
    GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdict:
      GoogleCloudRecaptchaenterpriseV1FraudPreventionAssessmentStolenInstrumentVerdictSchema,
    GoogleCloudRecaptchaenterpriseV1IOSKeySettings:
      GoogleCloudRecaptchaenterpriseV1IOSKeySettingsSchema,
    GoogleCloudRecaptchaenterpriseV1Key: GoogleCloudRecaptchaenterpriseV1KeySchema,
    GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse:
      GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponseSchema,
    GoogleCloudRecaptchaenterpriseV1ListKeysResponse:
      GoogleCloudRecaptchaenterpriseV1ListKeysResponseSchema,
    GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse:
      GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponseSchema,
    GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse:
      GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponseSchema,
    GoogleCloudRecaptchaenterpriseV1Metrics: GoogleCloudRecaptchaenterpriseV1MetricsSchema,
    GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerification:
      GoogleCloudRecaptchaenterpriseV1PrivatePasswordLeakVerificationSchema,
    GoogleCloudRecaptchaenterpriseV1RelatedAccountGroup:
      GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupSchema,
    GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembership:
      GoogleCloudRecaptchaenterpriseV1RelatedAccountGroupMembershipSchema,
    GoogleCloudRecaptchaenterpriseV1RiskAnalysis:
      GoogleCloudRecaptchaenterpriseV1RiskAnalysisSchema,
    GoogleCloudRecaptchaenterpriseV1ScoreDistribution:
      GoogleCloudRecaptchaenterpriseV1ScoreDistributionSchema,
    GoogleCloudRecaptchaenterpriseV1ScoreMetrics:
      GoogleCloudRecaptchaenterpriseV1ScoreMetricsSchema,
    GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest:
      GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequestSchema,
    GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse:
      GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponseSchema,
    GoogleCloudRecaptchaenterpriseV1TestingOptions:
      GoogleCloudRecaptchaenterpriseV1TestingOptionsSchema,
    GoogleCloudRecaptchaenterpriseV1TokenProperties:
      GoogleCloudRecaptchaenterpriseV1TokenPropertiesSchema,
    GoogleCloudRecaptchaenterpriseV1TransactionData:
      GoogleCloudRecaptchaenterpriseV1TransactionDataSchema,
    GoogleCloudRecaptchaenterpriseV1TransactionDataAddress:
      GoogleCloudRecaptchaenterpriseV1TransactionDataAddressSchema,
    GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfo:
      GoogleCloudRecaptchaenterpriseV1TransactionDataGatewayInfoSchema,
    GoogleCloudRecaptchaenterpriseV1TransactionDataItem:
      GoogleCloudRecaptchaenterpriseV1TransactionDataItemSchema,
    GoogleCloudRecaptchaenterpriseV1TransactionDataUser:
      GoogleCloudRecaptchaenterpriseV1TransactionDataUserSchema,
    GoogleCloudRecaptchaenterpriseV1WafSettings: GoogleCloudRecaptchaenterpriseV1WafSettingsSchema,
    GoogleCloudRecaptchaenterpriseV1WebKeySettings:
      GoogleCloudRecaptchaenterpriseV1WebKeySettingsSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsKeysGetMetricsParams,
    query: V1Model.recaptchaenterpriseProjectsKeysGetMetricsQuery,
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1Metrics' },
    detail: {
      tags: ['projects'],
      description:
        'Get some aggregated metrics for a Key. This data can be used to build dashboards.',
      operationId: 'recaptchaenterprise.projects.keys.getMetrics',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:project', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsKeysDeleteParams,
    query: V1Model.recaptchaenterpriseProjectsKeysDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes the specified key.',
      operationId: 'recaptchaenterprise.projects.keys.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:project', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsKeysPatchParams,
    query: V1Model.recaptchaenterpriseProjectsKeysPatchQuery,
    body: 'GoogleCloudRecaptchaenterpriseV1Key',
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1Key' },
    detail: {
      tags: ['projects'],
      description: 'Updates the specified key.',
      operationId: 'recaptchaenterprise.projects.keys.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/assessments', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsAssessmentsCreateParams,
    query: V1Model.recaptchaenterpriseProjectsAssessmentsCreateQuery,
    body: 'GoogleCloudRecaptchaenterpriseV1Assessment',
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1Assessment' },
    detail: {
      tags: ['projects'],
      description: 'Creates an Assessment of the likelihood an event is legitimate.',
      operationId: 'recaptchaenterprise.projects.assessments.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/firewallpolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsFirewallpoliciesListParams,
    query: V1Model.recaptchaenterpriseProjectsFirewallpoliciesListQuery,
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1ListFirewallPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all firewall policies that belong to a project.',
      operationId: 'recaptchaenterprise.projects.firewallpolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/firewallpolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsFirewallpoliciesCreateParams,
    query: V1Model.recaptchaenterpriseProjectsFirewallpoliciesCreateQuery,
    body: 'GoogleCloudRecaptchaenterpriseV1FirewallPolicy',
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1FirewallPolicy' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a new FirewallPolicy, specifying conditions at which reCAPTCHA Enterprise actions can be executed. A project may have a maximum of 1000 policies.',
      operationId: 'recaptchaenterprise.projects.firewallpolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/keys', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsKeysListParams,
    query: V1Model.recaptchaenterpriseProjectsKeysListQuery,
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1ListKeysResponse' },
    detail: {
      tags: ['projects'],
      description: 'Returns the list of all keys that belong to a project.',
      operationId: 'recaptchaenterprise.projects.keys.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/keys', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsKeysCreateParams,
    query: V1Model.recaptchaenterpriseProjectsKeysCreateQuery,
    body: 'GoogleCloudRecaptchaenterpriseV1Key',
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1Key' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new reCAPTCHA Enterprise key.',
      operationId: 'recaptchaenterprise.projects.keys.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/memberships', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsRelatedaccountgroupsMembershipsListParams,
    query: V1Model.recaptchaenterpriseProjectsRelatedaccountgroupsMembershipsListQuery,
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupMembershipsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Get memberships in a group of related accounts.',
      operationId: 'recaptchaenterprise.projects.relatedaccountgroups.memberships.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:project/relatedaccountgroups', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsRelatedaccountgroupsListParams,
    query: V1Model.recaptchaenterpriseProjectsRelatedaccountgroupsListQuery,
    response: { 200: 'GoogleCloudRecaptchaenterpriseV1ListRelatedAccountGroupsResponse' },
    detail: {
      tags: ['projects'],
      description: 'List groups of related accounts.',
      operationId: 'recaptchaenterprise.projects.relatedaccountgroups.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:project/relatedaccountgroupmemberships:search', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.recaptchaenterpriseProjectsRelatedaccountgroupmembershipsSearchParams,
    query: V1Model.recaptchaenterpriseProjectsRelatedaccountgroupmembershipsSearchQuery,
    body: 'GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsRequest',
    response: {
      200: 'GoogleCloudRecaptchaenterpriseV1SearchRelatedAccountGroupMembershipsResponse',
    },
    detail: {
      tags: ['projects'],
      description: 'Search group memberships related to a given account.',
      operationId: 'recaptchaenterprise.projects.relatedaccountgroupmemberships.search',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
