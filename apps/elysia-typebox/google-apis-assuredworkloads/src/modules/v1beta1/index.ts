import { Elysia } from 'elysia'
import {
  GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema,
  GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema,
  GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
  GoogleLongrunningListOperationsResponseSchema,
  GoogleLongrunningOperationSchema,
  GoogleProtobufEmptySchema,
  GoogleRpcStatusSchema,
} from '../../components/schemas'
import { V1beta1Model } from './model'

export const v1beta1 = new Elysia()
  .model({
    GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse:
      GoogleCloudAssuredworkloadsV1beta1ListViolationsResponseSchema,
    GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse:
      GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponseSchema,
    GoogleCloudAssuredworkloadsV1beta1Violation: GoogleCloudAssuredworkloadsV1beta1ViolationSchema,
    GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContext:
      GoogleCloudAssuredworkloadsV1beta1ViolationExceptionContextSchema,
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediation:
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationSchema,
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructions:
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsSchema,
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsole:
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsConsoleSchema,
    GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloud:
      GoogleCloudAssuredworkloadsV1beta1ViolationRemediationInstructionsGcloudSchema,
    GoogleCloudAssuredworkloadsV1beta1Workload: GoogleCloudAssuredworkloadsV1beta1WorkloadSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadCJISSettingsSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatus:
      GoogleCloudAssuredworkloadsV1beta1WorkloadComplianceStatusSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponse:
      GoogleCloudAssuredworkloadsV1beta1WorkloadEkmProvisioningResponseSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampHighSettingsSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadFedrampModerateSettingsSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadIL4Settings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadIL4SettingsSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadKMSSettingsSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfo:
      GoogleCloudAssuredworkloadsV1beta1WorkloadResourceInfoSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettings:
      GoogleCloudAssuredworkloadsV1beta1WorkloadResourceSettingsSchema,
    GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponse:
      GoogleCloudAssuredworkloadsV1beta1WorkloadSaaEnrollmentResponseSchema,
    GoogleLongrunningListOperationsResponse: GoogleLongrunningListOperationsResponseSchema,
    GoogleLongrunningOperation: GoogleLongrunningOperationSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleRpcStatus: GoogleRpcStatusSchema,
  })
  .get('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsViolationsGetParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsViolationsGetQuery,
    response: { 200: 'GoogleCloudAssuredworkloadsV1beta1Violation' },
    detail: {
      tags: ['organizations'],
      description: 'Retrieves Assured Workload Violation based on ID.',
      operationId: 'assuredworkloads.organizations.locations.workloads.violations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1beta1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsDeleteParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['organizations'],
      description:
        "Deletes the workload. Make sure that workload's direct children are already in a deleted state, otherwise the request will fail with a FAILED_PRECONDITION error. In addition to assuredworkloads.workload.delete permission, the user should also have orgpolicy.policy.set permission on the deleted folder to remove Assured Workloads OrgPolicies.",
      operationId: 'assuredworkloads.organizations.locations.workloads.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1beta1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsPatchParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsPatchQuery,
    body: 'GoogleCloudAssuredworkloadsV1beta1Workload',
    response: { 200: 'GoogleCloudAssuredworkloadsV1beta1Workload' },
    detail: {
      tags: ['organizations'],
      description:
        "Updates an existing workload. Currently allows updating of workload display_name and labels. For force updates don't set etag field in the Workload. Only one update operation per workload can be in progress.",
      operationId: 'assuredworkloads.organizations.locations.workloads.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsOperationsListParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsOperationsListQuery,
    response: { 200: 'GoogleLongrunningListOperationsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'assuredworkloads.organizations.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/violations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsViolationsListParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsViolationsListQuery,
    response: { 200: 'GoogleCloudAssuredworkloadsV1beta1ListViolationsResponse' },
    detail: {
      tags: ['organizations'],
      description:
        "Lists the Violations in the AssuredWorkload Environment. Callers may also choose to read across multiple Workloads as per [AIP-159](https://google.aip.dev/159) by using '-' (the hyphen or dash character) as a wildcard character instead of workload-id in the parent. Format `organizations/{org_id}/locations/{location}/workloads/-`",
      operationId: 'assuredworkloads.organizations.locations.workloads.violations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1beta1/:parent/workloads', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsListParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsListQuery,
    response: { 200: 'GoogleCloudAssuredworkloadsV1beta1ListWorkloadsResponse' },
    detail: {
      tags: ['organizations'],
      description: 'Lists Assured Workloads under a CRM Node.',
      operationId: 'assuredworkloads.organizations.locations.workloads.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1beta1/:parent/workloads', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsCreateParams,
    query: V1beta1Model.assuredworkloadsOrganizationsLocationsWorkloadsCreateQuery,
    body: 'GoogleCloudAssuredworkloadsV1beta1Workload',
    response: { 200: 'GoogleLongrunningOperation' },
    detail: {
      tags: ['organizations'],
      description: 'Creates Assured Workload.',
      operationId: 'assuredworkloads.organizations.locations.workloads.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
