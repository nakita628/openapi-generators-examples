import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AlertSchema,
  AlertFeedbackSchema,
  AlertMetadataSchema,
  BatchDeleteAlertsRequestSchema,
  BatchDeleteAlertsResponseSchema,
  BatchUndeleteAlertsRequestSchema,
  BatchUndeleteAlertsResponseSchema,
  EmptySchema,
  ListAlertFeedbackResponseSchema,
  ListAlertsResponseSchema,
  SettingsSchema,
  UndeleteAlertRequestSchema,
} from '../components'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/alerts',
    describeRoute({
      description: 'Lists the alerts.',
      operationId: 'alertcenter.alerts.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAlertsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
          filter: v.string(),
          orderBy: v.string(),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/alerts/:alertId',
    describeRoute({
      description:
        'Gets the specified alert. Attempting to get a nonexistent alert returns `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AlertSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1beta1/alerts/:alertId',
    describeRoute({
      description:
        'Marks the specified alert for deletion. An alert that has been marked for deletion is removed from Alert Center after 30 days. Marking an alert for deletion has no effect on an alert which has already been marked for deletion. Attempting to mark a nonexistent alert for deletion results in a `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(EmptySchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/alerts/:alertId/feedback',
    describeRoute({
      description:
        'Lists all the feedback for an alert. Attempting to list feedbacks for a non-existent alert returns `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.feedback.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListAlertFeedbackResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
          filter: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/alerts/:alertId/feedback',
    describeRoute({
      description:
        "Creates new feedback for an alert. Attempting to create a feedback for a non-existent alert returns `NOT_FOUND` error. Attempting to create a feedback for an alert that is marked for deletion returns `FAILED_PRECONDITION' error.",
      operationId: 'alertcenter.alerts.feedback.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AlertFeedbackSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
        }),
      ),
    ),
    validator('json', AlertFeedbackSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/alerts/:alertId/metadata',
    describeRoute({
      description:
        'Returns the metadata of an alert. Attempting to get metadata for a non-existent alert returns `NOT_FOUND` error.',
      operationId: 'alertcenter.alerts.getMetadata',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AlertMetadataSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/alerts/:alertId:undelete',
    describeRoute({
      description:
        'Restores, or "undeletes", an alert that was marked for deletion within the past 30 days. Attempting to undelete an alert which was marked for deletion over 30 days ago (which has been removed from the Alert Center database) or a nonexistent alert returns a `NOT_FOUND` error. Attempting to undelete an alert which has not been marked for deletion has no effect.',
      operationId: 'alertcenter.alerts.undelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AlertSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator('param', v.object({ alertId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', UndeleteAlertRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/alerts:batchDelete',
    describeRoute({
      description: 'Performs batch delete operation on alerts.',
      operationId: 'alertcenter.alerts.batchDelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchDeleteAlertsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', BatchDeleteAlertsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1beta1/alerts:batchUndelete',
    describeRoute({
      description: 'Performs batch undelete operation on alerts.',
      operationId: 'alertcenter.alerts.batchUndelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BatchUndeleteAlertsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['alerts'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
        }),
      ),
    ),
    validator('json', BatchUndeleteAlertsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta1/settings',
    describeRoute({
      description: 'Returns customer-level settings.',
      operationId: 'alertcenter.getSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['v1beta1'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v1beta1/settings',
    describeRoute({
      description: 'Updates the customer-level settings.',
      operationId: 'alertcenter.updateSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/apps.alerts'],
          Oauth2c: ['https://www.googleapis.com/auth/apps.alerts'],
        },
      ],
      tags: ['v1beta1'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          '$.xgafv': v.picklist(['1', '2']),
          access_token: v.string(),
          alt: v.picklist(['json', 'media', 'proto']),
          callback: v.string(),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          upload_protocol: v.string(),
          uploadType: v.string(),
          customerId: v.string(),
        }),
      ),
    ),
    validator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
