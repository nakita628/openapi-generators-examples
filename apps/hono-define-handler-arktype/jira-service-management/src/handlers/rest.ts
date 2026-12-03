import { Hono } from 'hono'
import {
  getRestServicedeskapiAssetsWorkspaceHandler,
  postRestServicedeskapiCustomerHandler,
  postRestServicedeskapiCustomerSkipPermissionCheckHandler,
  putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessHandler,
  getRestServicedeskapiInfoHandler,
  getRestServicedeskapiInsightWorkspaceHandler,
  getRestServicedeskapiKnowledgebaseArticleHandler,
  getRestServicedeskapiKnowledgebaseArticleViewPageIdHandler,
  getRestServicedeskapiOrganizationHandler,
  postRestServicedeskapiOrganizationHandler,
  getRestServicedeskapiOrganizationOrganizationIdHandler,
  deleteRestServicedeskapiOrganizationOrganizationIdHandler,
  getRestServicedeskapiOrganizationOrganizationIdPropertyHandler,
  getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler,
  putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler,
  deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler,
  getRestServicedeskapiOrganizationOrganizationIdUserHandler,
  postRestServicedeskapiOrganizationOrganizationIdUserHandler,
  deleteRestServicedeskapiOrganizationOrganizationIdUserHandler,
  getRestServicedeskapiRequestHandler,
  postRestServicedeskapiRequestHandler,
  postRestServicedeskapiRequestValidateHandler,
  getRestServicedeskapiRequestIssueIdOrKeyHandler,
  getRestServicedeskapiRequestIssueIdOrKeyApprovalHandler,
  getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler,
  postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler,
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler,
  postRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler,
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdHandler,
  getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailHandler,
  getRestServicedeskapiRequestIssueIdOrKeyCommentHandler,
  postRestServicedeskapiRequestIssueIdOrKeyCommentHandler,
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdHandler,
  getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentHandler,
  getRestServicedeskapiRequestIssueIdOrKeyNotificationHandler,
  putRestServicedeskapiRequestIssueIdOrKeyNotificationHandler,
  deleteRestServicedeskapiRequestIssueIdOrKeyNotificationHandler,
  getRestServicedeskapiRequestIssueIdOrKeyParticipantHandler,
  postRestServicedeskapiRequestIssueIdOrKeyParticipantHandler,
  deleteRestServicedeskapiRequestIssueIdOrKeyParticipantHandler,
  getRestServicedeskapiRequestIssueIdOrKeySlaHandler,
  getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdHandler,
  getRestServicedeskapiRequestIssueIdOrKeyStatusHandler,
  getRestServicedeskapiRequestIssueIdOrKeyTransitionHandler,
  postRestServicedeskapiRequestIssueIdOrKeyTransitionHandler,
  getRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler,
  postRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler,
  deleteRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler,
  getRestServicedeskapiRequesttypeHandler,
  getRestServicedeskapiServicedeskHandler,
  getRestServicedeskapiServicedeskServiceDeskIdHandler,
  postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileHandler,
  getRestServicedeskapiServicedeskServiceDeskIdCustomerHandler,
  postRestServicedeskapiServicedeskServiceDeskIdCustomerHandler,
  deleteRestServicedeskapiServicedeskServiceDeskIdCustomerHandler,
  postRestServicedeskapiServicedeskServiceDeskIdCustomerInviteHandler,
  postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckHandler,
  getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleHandler,
  getRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler,
  postRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler,
  deleteRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler,
  getRestServicedeskapiServicedeskServiceDeskIdQueueHandler,
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdHandler,
  getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueHandler,
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler,
  postRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler,
  postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckHandler,
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler,
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler,
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldHandler,
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyHandler,
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler,
  putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler,
  deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler,
  getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupHandler,
} from '../routes'

export const restHandler = new Hono()
  .get(
    '/rest/servicedeskapi/assets/workspace',
    getRestServicedeskapiAssetsWorkspaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/customer',
    postRestServicedeskapiCustomerHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/customer/skip-permission-check',
    postRestServicedeskapiCustomerSkipPermissionCheckHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/servicedeskapi/customer/user/:accountId/revoke-portal-only-access',
    putRestServicedeskapiCustomerUserAccountIdRevokePortalOnlyAccessHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/info',
    getRestServicedeskapiInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/insight/workspace',
    getRestServicedeskapiInsightWorkspaceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/knowledgebase/article',
    getRestServicedeskapiKnowledgebaseArticleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/knowledgebase/article/view/:pageId',
    getRestServicedeskapiKnowledgebaseArticleViewPageIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/organization',
    getRestServicedeskapiOrganizationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/organization',
    postRestServicedeskapiOrganizationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId',
    getRestServicedeskapiOrganizationOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId',
    deleteRestServicedeskapiOrganizationOrganizationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId/property',
    getRestServicedeskapiOrganizationOrganizationIdPropertyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    getRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    putRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    deleteRestServicedeskapiOrganizationOrganizationIdPropertyPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId/user',
    getRestServicedeskapiOrganizationOrganizationIdUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/organization/:organizationId/user',
    postRestServicedeskapiOrganizationOrganizationIdUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId/user',
    deleteRestServicedeskapiOrganizationOrganizationIdUserHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request',
    getRestServicedeskapiRequestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request',
    postRestServicedeskapiRequestHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/validate',
    postRestServicedeskapiRequestValidateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey',
    getRestServicedeskapiRequestIssueIdOrKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/approval',
    getRestServicedeskapiRequestIssueIdOrKeyApprovalHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/approval/:approvalId',
    getRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/approval/:approvalId',
    postRestServicedeskapiRequestIssueIdOrKeyApprovalApprovalIdHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment',
    getRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment',
    postRestServicedeskapiRequestIssueIdOrKeyAttachmentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment/:attachmentId',
    getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment/:attachmentId/thumbnail',
    getRestServicedeskapiRequestIssueIdOrKeyAttachmentAttachmentIdThumbnailHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment',
    getRestServicedeskapiRequestIssueIdOrKeyCommentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment',
    postRestServicedeskapiRequestIssueIdOrKeyCommentHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment/:commentId',
    getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment/:commentId/attachment',
    getRestServicedeskapiRequestIssueIdOrKeyCommentCommentIdAttachmentHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/notification',
    getRestServicedeskapiRequestIssueIdOrKeyNotificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/rest/servicedeskapi/request/:issueIdOrKey/notification',
    putRestServicedeskapiRequestIssueIdOrKeyNotificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/servicedeskapi/request/:issueIdOrKey/notification',
    deleteRestServicedeskapiRequestIssueIdOrKeyNotificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/participant',
    getRestServicedeskapiRequestIssueIdOrKeyParticipantHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/participant',
    postRestServicedeskapiRequestIssueIdOrKeyParticipantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/servicedeskapi/request/:issueIdOrKey/participant',
    deleteRestServicedeskapiRequestIssueIdOrKeyParticipantHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/sla',
    getRestServicedeskapiRequestIssueIdOrKeySlaHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/sla/:slaMetricId',
    getRestServicedeskapiRequestIssueIdOrKeySlaSlaMetricIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/status',
    getRestServicedeskapiRequestIssueIdOrKeyStatusHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/transition',
    getRestServicedeskapiRequestIssueIdOrKeyTransitionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/transition',
    postRestServicedeskapiRequestIssueIdOrKeyTransitionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/request/:requestIdOrKey/feedback',
    getRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/request/:requestIdOrKey/feedback',
    postRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/servicedeskapi/request/:requestIdOrKey/feedback',
    deleteRestServicedeskapiRequestRequestIdOrKeyFeedbackHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/requesttype',
    getRestServicedeskapiRequesttypeHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/servicedesk',
    getRestServicedeskapiServicedeskHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId',
    getRestServicedeskapiServicedeskServiceDeskIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/attachTemporaryFile',
    postRestServicedeskapiServicedeskServiceDeskIdAttachTemporaryFileHandler(
      async (c, { param, form }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer',
    getRestServicedeskapiServicedeskServiceDeskIdCustomerHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer',
    postRestServicedeskapiServicedeskServiceDeskIdCustomerHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer',
    deleteRestServicedeskapiServicedeskServiceDeskIdCustomerHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer/invite',
    postRestServicedeskapiServicedeskServiceDeskIdCustomerInviteHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer/skip-permission-check',
    postRestServicedeskapiServicedeskServiceDeskIdCustomerSkipPermissionCheckHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/knowledgebase/article',
    getRestServicedeskapiServicedeskServiceDeskIdKnowledgebaseArticleHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    getRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    postRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    deleteRestServicedeskapiServicedeskServiceDeskIdOrganizationHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue',
    getRestServicedeskapiServicedeskServiceDeskIdQueueHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue/:queueId',
    getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue/:queueId/issue',
    getRestServicedeskapiServicedeskServiceDeskIdQueueQueueIdIssueHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype',
    getRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype',
    postRestServicedeskapiServicedeskServiceDeskIdRequesttypeHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/permissions/check',
    postRestServicedeskapiServicedeskServiceDeskIdRequesttypePermissionsCheckHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId',
    getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId',
    deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/field',
    getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdFieldHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property',
    getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    getRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    putRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    deleteRestServicedeskapiServicedeskServiceDeskIdRequesttypeRequestTypeIdPropertyPropertyKeyHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttypegroup',
    getRestServicedeskapiServicedeskServiceDeskIdRequesttypegroupHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
