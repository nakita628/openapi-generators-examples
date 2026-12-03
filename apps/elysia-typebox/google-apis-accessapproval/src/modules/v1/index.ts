import { Elysia } from 'elysia'
import {
  AccessApprovalSettingsSchema,
  AccessLocationsSchema,
  AccessReasonSchema,
  ApprovalRequestSchema,
  ApproveDecisionSchema,
  DismissDecisionSchema,
  EmptySchema,
  EnrolledServiceSchema,
  ListApprovalRequestsResponseSchema,
  ResourcePropertiesSchema,
  SignatureInfoSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AccessApprovalSettings: AccessApprovalSettingsSchema,
    AccessLocations: AccessLocationsSchema,
    AccessReason: AccessReasonSchema,
    ApprovalRequest: ApprovalRequestSchema,
    ApproveDecision: ApproveDecisionSchema,
    DismissDecision: DismissDecisionSchema,
    Empty: EmptySchema,
    EnrolledService: EnrolledServiceSchema,
    ListApprovalRequestsResponse: ListApprovalRequestsResponseSchema,
    ResourceProperties: ResourcePropertiesSchema,
    SignatureInfo: SignatureInfoSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.accessapprovalProjectsApprovalRequestsGetParams,
    query: V1Model.accessapprovalProjectsApprovalRequestsGetQuery,
    response: { 200: 'ApprovalRequest' },
    detail: {
      tags: ['projects'],
      description: 'Gets an approval request. Returns NOT_FOUND if the request does not exist.',
      operationId: 'accessapproval.projects.approvalRequests.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.accessapprovalProjectsDeleteAccessApprovalSettingsParams,
    query: V1Model.accessapprovalProjectsDeleteAccessApprovalSettingsQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the settings associated with a project, folder, or organization. This will have the effect of disabling Access Approval for the project, folder, or organization, but only if all ancestors also have Access Approval disabled. If Access Approval is enabled at a higher level of the hierarchy, then Access Approval will still be enabled at this level as the settings are inherited.',
      operationId: 'accessapproval.projects.deleteAccessApprovalSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.accessapprovalProjectsUpdateAccessApprovalSettingsParams,
    query: V1Model.accessapprovalProjectsUpdateAccessApprovalSettingsQuery,
    body: 'AccessApprovalSettings',
    response: { 200: 'AccessApprovalSettings' },
    detail: {
      tags: ['projects'],
      description:
        'Updates the settings associated with a project, folder, or organization. Settings to update are determined by the value of field_mask.',
      operationId: 'accessapproval.projects.updateAccessApprovalSettings',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/approvalRequests', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.accessapprovalProjectsApprovalRequestsListParams,
    query: V1Model.accessapprovalProjectsApprovalRequestsListQuery,
    response: { 200: 'ListApprovalRequestsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists approval requests associated with a project, folder, or organization. Approval requests can be filtered by state (pending, active, dismissed). The order is reverse chronological.',
      operationId: 'accessapproval.projects.approvalRequests.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
