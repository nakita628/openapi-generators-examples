import { Elysia } from 'elysia'
import {
  GoogleAppsDriveLabelsV2betaBadgeColorsSchema,
  GoogleAppsDriveLabelsV2betaBadgeConfigSchema,
  GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema,
  GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema,
  GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaDateLimitsSchema,
  GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema,
  GoogleAppsDriveLabelsV2betaFieldSchema,
  GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema,
  GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema,
  GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema,
  GoogleAppsDriveLabelsV2betaFieldLimitsSchema,
  GoogleAppsDriveLabelsV2betaFieldListOptionsSchema,
  GoogleAppsDriveLabelsV2betaFieldPropertiesSchema,
  GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema,
  GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema,
  GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema,
  GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
  GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema,
  GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema,
  GoogleAppsDriveLabelsV2betaIntegerLimitsSchema,
  GoogleAppsDriveLabelsV2betaLabelSchema,
  GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
  GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
  GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
  GoogleAppsDriveLabelsV2betaLabelLockSchema,
  GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
  GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLifecycleSchema,
  GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
  GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
  GoogleAppsDriveLabelsV2betaListLimitsSchema,
  GoogleAppsDriveLabelsV2betaLockStatusSchema,
  GoogleAppsDriveLabelsV2betaLongTextLimitsSchema,
  GoogleAppsDriveLabelsV2betaSelectionLimitsSchema,
  GoogleAppsDriveLabelsV2betaTextLimitsSchema,
  GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema,
  GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaUserInfoSchema,
  GoogleAppsDriveLabelsV2betaUserLimitsSchema,
  GoogleProtobufEmptySchema,
  GoogleTypeColorSchema,
  GoogleTypeDateSchema,
} from '../../components/schemas'
import { V2betaModel } from './model'

export const v2beta = new Elysia()
  .model({
    GoogleAppsDriveLabelsV2betaBadgeColors: GoogleAppsDriveLabelsV2betaBadgeColorsSchema,
    GoogleAppsDriveLabelsV2betaBadgeConfig: GoogleAppsDriveLabelsV2betaBadgeConfigSchema,
    GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest:
      GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequestSchema,
    GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest:
      GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequestSchema,
    GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse:
      GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
    GoogleAppsDriveLabelsV2betaDateLimits: GoogleAppsDriveLabelsV2betaDateLimitsSchema,
    GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequest:
      GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema,
    GoogleAppsDriveLabelsV2betaField: GoogleAppsDriveLabelsV2betaFieldSchema,
    GoogleAppsDriveLabelsV2betaFieldAppliedCapabilities:
      GoogleAppsDriveLabelsV2betaFieldAppliedCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaFieldDateOptions: GoogleAppsDriveLabelsV2betaFieldDateOptionsSchema,
    GoogleAppsDriveLabelsV2betaFieldDisplayHints:
      GoogleAppsDriveLabelsV2betaFieldDisplayHintsSchema,
    GoogleAppsDriveLabelsV2betaFieldIntegerOptions:
      GoogleAppsDriveLabelsV2betaFieldIntegerOptionsSchema,
    GoogleAppsDriveLabelsV2betaFieldLimits: GoogleAppsDriveLabelsV2betaFieldLimitsSchema,
    GoogleAppsDriveLabelsV2betaFieldListOptions: GoogleAppsDriveLabelsV2betaFieldListOptionsSchema,
    GoogleAppsDriveLabelsV2betaFieldProperties: GoogleAppsDriveLabelsV2betaFieldPropertiesSchema,
    GoogleAppsDriveLabelsV2betaFieldSchemaCapabilities:
      GoogleAppsDriveLabelsV2betaFieldSchemaCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaFieldSelectionOptions:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsSchema,
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoice:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchema,
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilities:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceAppliedCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHints:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceDisplayHintsSchema,
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceProperties:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoicePropertiesSchema,
    GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilities:
      GoogleAppsDriveLabelsV2betaFieldSelectionOptionsChoiceSchemaCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaFieldTextOptions: GoogleAppsDriveLabelsV2betaFieldTextOptionsSchema,
    GoogleAppsDriveLabelsV2betaFieldUserOptions: GoogleAppsDriveLabelsV2betaFieldUserOptionsSchema,
    GoogleAppsDriveLabelsV2betaIntegerLimits: GoogleAppsDriveLabelsV2betaIntegerLimitsSchema,
    GoogleAppsDriveLabelsV2betaLabel: GoogleAppsDriveLabelsV2betaLabelSchema,
    GoogleAppsDriveLabelsV2betaLabelAppliedCapabilities:
      GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicy:
      GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
    GoogleAppsDriveLabelsV2betaLabelDisplayHints:
      GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
    GoogleAppsDriveLabelsV2betaLabelLimits: GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
    GoogleAppsDriveLabelsV2betaLabelLock: GoogleAppsDriveLabelsV2betaLabelLockSchema,
    GoogleAppsDriveLabelsV2betaLabelLockCapabilities:
      GoogleAppsDriveLabelsV2betaLabelLockCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaLabelPermission: GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
    GoogleAppsDriveLabelsV2betaLabelProperties: GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
    GoogleAppsDriveLabelsV2betaLabelSchemaCapabilities:
      GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaLifecycle: GoogleAppsDriveLabelsV2betaLifecycleSchema,
    GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicy:
      GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
    GoogleAppsDriveLabelsV2betaListLabelLocksResponse:
      GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
    GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse:
      GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
    GoogleAppsDriveLabelsV2betaListLabelsResponse:
      GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
    GoogleAppsDriveLabelsV2betaListLimits: GoogleAppsDriveLabelsV2betaListLimitsSchema,
    GoogleAppsDriveLabelsV2betaLockStatus: GoogleAppsDriveLabelsV2betaLockStatusSchema,
    GoogleAppsDriveLabelsV2betaLongTextLimits: GoogleAppsDriveLabelsV2betaLongTextLimitsSchema,
    GoogleAppsDriveLabelsV2betaSelectionLimits: GoogleAppsDriveLabelsV2betaSelectionLimitsSchema,
    GoogleAppsDriveLabelsV2betaTextLimits: GoogleAppsDriveLabelsV2betaTextLimitsSchema,
    GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequest:
      GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema,
    GoogleAppsDriveLabelsV2betaUserCapabilities: GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
    GoogleAppsDriveLabelsV2betaUserInfo: GoogleAppsDriveLabelsV2betaUserInfoSchema,
    GoogleAppsDriveLabelsV2betaUserLimits: GoogleAppsDriveLabelsV2betaUserLimitsSchema,
    GoogleProtobufEmpty: GoogleProtobufEmptySchema,
    GoogleTypeColor: GoogleTypeColorSchema,
    GoogleTypeDate: GoogleTypeDateSchema,
  })
  .get('/v2beta/labels', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2betaModel.drivelabelsLabelsListQuery,
    response: { 200: 'GoogleAppsDriveLabelsV2betaListLabelsResponse' },
    detail: {
      tags: ['labels'],
      description: 'List labels.',
      operationId: 'drivelabels.labels.list',
    },
  })
  .post('/v2beta/labels', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2betaModel.drivelabelsLabelsCreateQuery,
    body: 'GoogleAppsDriveLabelsV2betaLabel',
    response: { 200: 'GoogleAppsDriveLabelsV2betaLabel' },
    detail: {
      tags: ['labels'],
      description: 'Creates a new Label.',
      operationId: 'drivelabels.labels.create',
    },
  })
  .get('/v2beta/limits/label', ({ query }) => { throw new Error('Not implemented') }, {
    query: V2betaModel.drivelabelsLimitsGetLabelQuery,
    response: { 200: 'GoogleAppsDriveLabelsV2betaLabelLimits' },
    detail: {
      tags: ['limits'],
      description:
        'Get the constraints on the structure of a Label; such as, the maximum number of Fields allowed and maximum length of the label title.',
      operationId: 'drivelabels.limits.getLabel',
    },
  })
  .get('/v2beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsUsersGetCapabilitiesParams,
    query: V2betaModel.drivelabelsUsersGetCapabilitiesQuery,
    response: { 200: 'GoogleAppsDriveLabelsV2betaUserCapabilities' },
    detail: {
      tags: ['users'],
      description: 'Gets the user capabilities.',
      operationId: 'drivelabels.users.getCapabilities',
    },
  })
  .delete('/v2beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsPermissionsDeleteParams,
    query: V2betaModel.drivelabelsLabelsRevisionsPermissionsDeleteQuery,
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['labels'],
      description:
        "Deletes a Label's permission. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.permissions.delete',
    },
  })
  .get('/v2beta/:parent/locks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsLocksListParams,
    query: V2betaModel.drivelabelsLabelsRevisionsLocksListQuery,
    response: { 200: 'GoogleAppsDriveLabelsV2betaListLabelLocksResponse' },
    detail: {
      tags: ['labels'],
      description: 'Lists the LabelLocks on a Label.',
      operationId: 'drivelabels.labels.revisions.locks.list',
    },
  })
  .get('/v2beta/:parent/permissions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsPermissionsListParams,
    query: V2betaModel.drivelabelsLabelsRevisionsPermissionsListQuery,
    response: { 200: 'GoogleAppsDriveLabelsV2betaListLabelPermissionsResponse' },
    detail: {
      tags: ['labels'],
      description: "Lists a Label's permissions.",
      operationId: 'drivelabels.labels.revisions.permissions.list',
    },
  })
  .post('/v2beta/:parent/permissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsPermissionsCreateParams,
    query: V2betaModel.drivelabelsLabelsRevisionsPermissionsCreateQuery,
    body: 'GoogleAppsDriveLabelsV2betaLabelPermission',
    response: { 200: 'GoogleAppsDriveLabelsV2betaLabelPermission' },
    detail: {
      tags: ['labels'],
      description:
        "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.permissions.create',
    },
  })
  .patch('/v2beta/:parent/permissions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsUpdatePermissionsParams,
    query: V2betaModel.drivelabelsLabelsRevisionsUpdatePermissionsQuery,
    body: 'GoogleAppsDriveLabelsV2betaLabelPermission',
    response: { 200: 'GoogleAppsDriveLabelsV2betaLabelPermission' },
    detail: {
      tags: ['labels'],
      description:
        "Updates a Label's permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.updatePermissions',
    },
  })
  .post('/v2beta/:parent/permissions:batchDelete', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsPermissionsBatchDeleteParams,
    query: V2betaModel.drivelabelsLabelsRevisionsPermissionsBatchDeleteQuery,
    body: 'GoogleAppsDriveLabelsV2betaBatchDeleteLabelPermissionsRequest',
    response: { 200: 'GoogleProtobufEmpty' },
    detail: {
      tags: ['labels'],
      description:
        'Deletes Label permissions. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.',
      operationId: 'drivelabels.labels.revisions.permissions.batchDelete',
    },
  })
  .post('/v2beta/:parent/permissions:batchUpdate', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.drivelabelsLabelsRevisionsPermissionsBatchUpdateParams,
    query: V2betaModel.drivelabelsLabelsRevisionsPermissionsBatchUpdateQuery,
    body: 'GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsRequest',
    response: { 200: 'GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponse' },
    detail: {
      tags: ['labels'],
      description:
        "Updates Label permissions. If a permission for the indicated principal doesn't exist, a new Label Permission is created, otherwise the existing permission is updated. Permissions affect the Label resource as a whole, are not revisioned, and do not require publishing.",
      operationId: 'drivelabels.labels.revisions.permissions.batchUpdate',
    },
  })
