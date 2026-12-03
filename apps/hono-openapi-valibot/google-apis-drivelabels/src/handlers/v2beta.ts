import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema,
  GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema,
  GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema,
  GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema,
  GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema,
  GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema,
  GoogleAppsDriveLabelsV2betaLabelSchema,
  GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
  GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
  GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema,
  GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema,
  GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
  GoogleProtobufEmptySchema,
} from '../components'

export const v2betaHandler = new Hono()
  .get(
    '/v2beta/labels',
    describeRoute({
      description: 'List labels.',
      operationId: 'drivelabels.labels.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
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
          customer: v.string(),
          languageCode: v.string(),
          minimumRole: v.picklist([
            'LABEL_ROLE_UNSPECIFIED',
            'READER',
            'APPLIER',
            'ORGANIZER',
            'EDITOR',
          ]),
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          publishedOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          view: v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/labels',
    describeRoute({
      description: 'Creates a new Label.',
      operationId: 'drivelabels.labels.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleAppsDriveLabelsV2betaLabelSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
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
          languageCode: v.string(),
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', GoogleAppsDriveLabelsV2betaLabelSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2beta/limits/label',
    describeRoute({
      description:
        'Get the constraints on the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
      operationId: 'drivelabels.limits.getLabel',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleAppsDriveLabelsV2betaLabelLimitsSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['limits'],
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
          name: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2beta/:name',
    describeRoute({
      description: 'Gets the user capabilities.',
      operationId: 'drivelabels.users.getCapabilities',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['users'],
    }),
    validator('param', v.object({ name: v.string() })),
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
          customer: v.string(),
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          view: v.picklist(['LABEL_VIEW_BASIC', 'LABEL_VIEW_FULL']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2beta/:name',
    describeRoute({
      description:
        "Deletes a Label's permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.permissions.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ name: v.string() })),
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
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'writeControl.requiredRevisionId': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:name:delta',
    describeRoute({
      description:
        'Updates a single Label by applying a set of update requests resulting in a new draft revision. The batch update is all-or-nothing: If any of the update requests are invalid, no changes are applied. The resulting draft revision must be published before the changes may be used with Drive Items.',
      operationId: 'drivelabels.labels.delta',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:name:disable',
    describeRoute({
      description:
        'Disable a published Label. Disabling a Label will result in a new disabled published revision based on the current published revision. If there is a draft revision, a new disabled draft revision will be created based on the latest draft revision. Older draft revisions will be deleted. Once disabled, a label may be deleted with `DeleteLabel`.',
      operationId: 'drivelabels.labels.disable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleAppsDriveLabelsV2betaLabelSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaDisableLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:name:enable',
    describeRoute({
      description:
        'Enable a disabled Label and restore it to its published state. This will result in a new published revision based on the current disabled published revision. If there is an existing disabled draft revision, a new revision will be created based on that draft and will be enabled.',
      operationId: 'drivelabels.labels.enable',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleAppsDriveLabelsV2betaLabelSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaEnableLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:name:publish',
    describeRoute({
      description:
        'Publish all draft changes to the Label. Once published, the Label may not return to its draft state. See `google.apps.drive.labels.v2.Lifecycle` for more information. Publishing a Label will result in a new published revision. All previous draft revisions will be deleted. Previous published revisions will be kept but are subject to automated deletion as needed. Once published, some changes are no longer permitted. Generally, any change that would invalidate or cause new restrictions on existing metadata related to the Label will be rejected. For example, the following changes to a Label will be rejected after the Label is published: * The label cannot be directly deleted. It must be disabled first, then deleted. * Field.FieldType cannot be changed. * Changes to Field validation options cannot reject something that was previously accepted. * Reducing the max entries.',
      operationId: 'drivelabels.labels.publish',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleAppsDriveLabelsV2betaLabelSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaPublishLabelRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:name:updateLabelCopyMode',
    describeRoute({
      description:
        "Updates a Label's `CopyMode`. Changes to this policy are not revisioned, do not require publishing, and take effect immediately.",
      operationId: 'drivelabels.labels.updateLabelCopyMode',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GoogleAppsDriveLabelsV2betaLabelSchema) },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ name: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaUpdateLabelCopyModeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2beta/:parent/locks',
    describeRoute({
      description: 'Lists the LabelLocks on a Label.',
      operationId: 'drivelabels.labels.revisions.locks.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
    '/v2beta/:parent/permissions',
    describeRoute({
      description: "Lists a Label's permissions.",
      operationId: 'drivelabels.labels.revisions.permissions.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
          pageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          pageToken: v.string(),
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:parent/permissions',
    describeRoute({
      description:
        "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.permissions.create',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2beta/:parent/permissions',
    describeRoute({
      description:
        "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.updatePermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
          useAdminAccess: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    validator('json', GoogleAppsDriveLabelsV2betaLabelPermissionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:parent/permissions:batchDelete',
    describeRoute({
      description:
        'Deletes Label permissions. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
      operationId: 'drivelabels.labels.revisions.permissions.batchDelete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GoogleProtobufEmptySchema) } },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2beta/:parent/permissions:batchUpdate',
    describeRoute({
      description:
        "Updates Label permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.permissions.batchUpdate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
              ),
            },
          },
          description: 'Successful response',
        },
      },
      tags: ['labels'],
    }),
    validator('param', v.object({ parent: v.string() })),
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
    validator('json', GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
