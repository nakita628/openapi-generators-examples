import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApprovalDecisionRequestDTOSchema,
  AttachmentCreateDTOSchema,
  CSATFeedbackFullDTOSchema,
  CommentCreateDTOSchema,
  CustomerCreateDTOSchema,
  CustomerTransitionExecutionDTOSchema,
  OrganizationCreateDTOSchema,
  OrganizationServiceDeskUpdateDTOSchema,
  RequestCreateDTOSchema,
  RequestParticipantUpdateDTOSchema,
  RequestTypeCreateDTOSchema,
  RequestTypePermissionCheckRequestDTOSchema,
  ServiceDeskCustomerDTOSchema,
  ServiceDeskCustomerInviteDTOSchema,
  UsersOrganizationUpdateDTOSchema,
} from '../components'

export const restHandler = new Hono()
  .get(
    '/rest/servicedeskapi/assets/workspace',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/customer',
    sValidator('query', z.object({ strictConflictStatusCode: z.stringbool().exactOptional() })),
    sValidator('json', CustomerCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/customer/skip-permission-check',
    sValidator('query', z.object({ strictConflictStatusCode: z.stringbool().exactOptional() })),
    sValidator('json', CustomerCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/servicedeskapi/customer/user/:accountId/revoke-portal-only-access',
    sValidator('param', z.object({ accountId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rest/servicedeskapi/info', (c) => { throw new Error('Not implemented') })
  .get(
    '/rest/servicedeskapi/insight/workspace',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/knowledgebase/article',
    sValidator(
      'query',
      z.object({
        query: z.string(),
        highlight: z.stringbool().default(false),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        prev: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/knowledgebase/article/view/:pageId',
    sValidator('param', z.object({ pageId: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/organization',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/organization',
    sValidator('json', OrganizationCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId',
    sValidator(
      'param',
      z.object({
        organizationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId',
    sValidator(
      'param',
      z.object({
        organizationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId/property',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    sValidator('param', z.object({ organizationId: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    sValidator('param', z.object({ organizationId: z.string(), propertyKey: z.string() })),
    sValidator('json', z.any()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId/property/:propertyKey',
    sValidator('param', z.object({ organizationId: z.string(), propertyKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/organization/:organizationId/user',
    sValidator(
      'param',
      z.object({
        organizationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/organization/:organizationId/user',
    sValidator(
      'param',
      z.object({
        organizationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', UsersOrganizationUpdateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/organization/:organizationId/user',
    sValidator(
      'param',
      z.object({
        organizationId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', UsersOrganizationUpdateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request',
    sValidator(
      'query',
      z.object({
        searchTerm: z.string().exactOptional(),
        requestOwnership: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        requestStatus: z.string().exactOptional(),
        approvalStatus: z.string().exactOptional(),
        organizationId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        serviceDeskId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        requestTypeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/rest/servicedeskapi/request', sValidator('json', RequestCreateDTOSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/rest/servicedeskapi/request/validate',
    sValidator('json', RequestCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/approval',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/approval/:approvalId',
    sValidator(
      'param',
      z.object({
        issueIdOrKey: z.string(),
        approvalId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/approval/:approvalId',
    sValidator(
      'param',
      z.object({
        issueIdOrKey: z.string(),
        approvalId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', ApprovalDecisionRequestDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(0),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(50),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', AttachmentCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment/:attachmentId',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), attachmentId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/attachment/:attachmentId/thumbnail',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), attachmentId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        public: z.stringbool().exactOptional(),
        internal: z.stringbool().exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', CommentCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment/:commentId',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), commentId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/comment/:commentId/attachment',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), commentId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/notification',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/servicedeskapi/request/:issueIdOrKey/notification',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/request/:issueIdOrKey/notification',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/participant',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/participant',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', RequestParticipantUpdateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/request/:issueIdOrKey/participant',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', RequestParticipantUpdateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/sla',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/sla/:slaMetricId',
    sValidator(
      'param',
      z.object({ issueIdOrKey: z.string(), slaMetricId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/status',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:issueIdOrKey/transition',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/request/:issueIdOrKey/transition',
    sValidator('param', z.object({ issueIdOrKey: z.string() })),
    sValidator('json', CustomerTransitionExecutionDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/request/:requestIdOrKey/feedback',
    sValidator('param', z.object({ requestIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/request/:requestIdOrKey/feedback',
    sValidator('param', z.object({ requestIdOrKey: z.string() })),
    sValidator('json', CSATFeedbackFullDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/request/:requestIdOrKey/feedback',
    sValidator('param', z.object({ requestIdOrKey: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/requesttype',
    sValidator(
      'query',
      z.object({
        searchQuery: z.string().exactOptional(),
        serviceDeskId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        includeHiddenRequestTypesInSearch: z.stringbool().default(false).exactOptional(),
        restrictionStatus: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk',
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/attachTemporaryFile',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'form',
      z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.strictObject({
            bytes: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
            contentType: z.string().exactOptional(),
            empty: z.stringbool().exactOptional(),
            inputStream: z.object({}).exactOptional(),
            name: z.string().exactOptional(),
            originalFilename: z.string().exactOptional(),
            resource: z
              .strictObject({
                contentAsByteArray: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(z.string()),
                  )
                  .exactOptional(),
                description: z.string().exactOptional(),
                file: z.file().exactOptional(),
                filename: z.string().exactOptional(),
                inputStream: z.object({}).exactOptional(),
                open: z.stringbool().exactOptional(),
                readable: z.stringbool().exactOptional(),
                uri: z.url().exactOptional(),
                url: z.url().exactOptional(),
              })
              .exactOptional(),
            size: z.coerce.bigint().pipe(z.int64()).exactOptional(),
          }),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', ServiceDeskCustomerDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', ServiceDeskCustomerDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer/invite',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('query', z.object({ strictConflictStatusCode: z.stringbool().exactOptional() })),
    sValidator('json', ServiceDeskCustomerInviteDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/customer/skip-permission-check',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', ServiceDeskCustomerDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/knowledgebase/article',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'query',
      z.object({
        query: z.string(),
        highlight: z.stringbool().default(false).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        prev: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        accountId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', OrganizationServiceDeskUpdateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/organization',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', OrganizationServiceDeskUpdateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'query',
      z.object({
        includeCount: z.stringbool().default(false).exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue/:queueId',
    sValidator(
      'param',
      z.object({ serviceDeskId: z.string(), queueId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator('query', z.object({ includeCount: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/queue/:queueId/issue',
    sValidator(
      'param',
      z.object({ serviceDeskId: z.string(), queueId: z.coerce.bigint().pipe(z.int64()) }),
    ),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'query',
      z.object({
        groupId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
        searchQuery: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeHiddenRequestTypesInSearch: z.stringbool().default(false).exactOptional(),
        restrictionStatus: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', RequestTypeCreateDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/permissions/check',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator('json', RequestTypePermissionCheckRequestDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId',
    sValidator('param', z.object({ serviceDeskId: z.string(), requestTypeId: z.string() })),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId',
    sValidator(
      'param',
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/field',
    sValidator(
      'param',
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expand: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().default('')),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property',
    sValidator(
      'param',
      z.object({
        requestTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        serviceDeskId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    sValidator(
      'param',
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        propertyKey: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    sValidator(
      'param',
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        propertyKey: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttype/:requestTypeId/property/:propertyKey',
    sValidator(
      'param',
      z.object({
        serviceDeskId: z.string(),
        requestTypeId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        propertyKey: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/rest/servicedeskapi/servicedesk/:serviceDeskId/requesttypegroup',
    sValidator('param', z.object({ serviceDeskId: z.string() })),
    sValidator(
      'query',
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
