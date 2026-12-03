import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema,
  GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema,
  GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema,
  GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema,
  GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema,
  GoogleAppsDriveLabelsV2betaLabelLimitsSchema,
  GoogleAppsDriveLabelsV2betaLabelPermissionSchema,
  GoogleAppsDriveLabelsV2betaLabelPropertiesSchema,
  GoogleAppsDriveLabelsV2betaLabelSchema,
  GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema,
  GoogleAppsDriveLabelsV2betaLifecycleSchema,
  GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema,
  GoogleAppsDriveLabelsV2betaListLabelsResponseSchema,
  GoogleAppsDriveLabelsV2betaLockStatusSchema,
  GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema,
  GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema,
  GoogleAppsDriveLabelsV2betaUserInfoSchema,
  GoogleAppsDriveLabelsV2betaWriteControlSchema,
  GoogleProtobufEmptySchema,
} from '../components'

const t = initTRPC.create()

export const v2betaRouter = t.router({
  getV2betaLabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'customer?': 'string',
        'languageCode?': 'string',
        'minimumRole?': "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'publishedOnly?': 'boolean',
        'useAdminAccess?': 'boolean',
        'view?': "'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'",
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaLabels: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'languageCode?': 'string',
        'useAdminAccess?': 'boolean',
        'appliedCapabilities?': GoogleAppsDriveLabelsV2betaLabelAppliedCapabilitiesSchema.describe(
          'Output only. The capabilities related to this label on applied metadata.',
        ),
        'appliedLabelPolicy?': GoogleAppsDriveLabelsV2betaLabelAppliedLabelPolicySchema.describe(
          "Output only. Behavior of this label when it's applied to Drive items.",
        ),
        'createTime?': type('string').describe('Output only. The time this label was created.'),
        'creator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
          'Output only. The user who created this label.',
        ),
        'customer?': type('string').describe(
          'Output only. The customer this label belongs to. For example: "customers/123abc789."',
        ),
        'disableTime?': type('string').describe(
          'Output only. The time this label was disabled. This value has no meaning when the label is not disabled.',
        ),
        'disabler?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
          'Output only. The user who disabled this label. This value has no meaning when the label is not disabled.',
        ),
        'displayHints?': GoogleAppsDriveLabelsV2betaLabelDisplayHintsSchema.describe(
          'Output only. UI display hints for rendering the label.',
        ),
        'id?': type('string').describe(
          'Output only. Globally unique identifier of this label. ID makes up part of the label `name`, but unlike `name`, ID is consistent between revisions. Matches the regex: `([a-zA-Z0-9])+`',
        ),
        'labelType?': type("'LABEL_TYPE_UNSPECIFIED' | 'SHARED' | 'ADMIN'").describe(
          'Required. The type of label.',
        ),
        'learnMoreUri?': type('string').describe(
          'Custom URL to present to users to allow them to learn more about this label and how it should be used.',
        ),
        'lifecycle?': GoogleAppsDriveLabelsV2betaLifecycleSchema.describe(
          "Output only. The lifecycle state of the label including whether it's published, deprecated, and has draft changes.",
        ),
        'lockStatus?': GoogleAppsDriveLabelsV2betaLockStatusSchema.describe(
          'Output only. The LockStatus of this label.',
        ),
        'name?': type('string').describe(
          'Output only. Resource name of the label. Will be in the form of either: `labels/{id}` or `labels/{id}@{revision_id}` depending on the request. See `id` and `revision_id` below.',
        ),
        'properties?': GoogleAppsDriveLabelsV2betaLabelPropertiesSchema.describe(
          'Required. The basic properties of the label.',
        ),
        'publishTime?': type('string').describe(
          'Output only. The time this label was published. This value has no meaning when the label is not published.',
        ),
        'publisher?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
          'Output only. The user who published this label. This value has no meaning when the label is not published.',
        ),
        'revisionCreateTime?': type('string').describe(
          'Output only. The time this label revision was created.',
        ),
        'revisionCreator?': GoogleAppsDriveLabelsV2betaUserInfoSchema.describe(
          'Output only. The user who created this label revision.',
        ),
        'revisionId?': type('string').describe(
          'Output only. Revision ID of the label. Revision ID might be part of the label `name` depending on the request issued. A new revision is created whenever revisioned properties of a label are changed. Matches the regex: `([a-zA-Z0-9])+`',
        ),
        'schemaCapabilities?': GoogleAppsDriveLabelsV2betaLabelSchemaCapabilitiesSchema.describe(
          'Output only. The capabilities the user has on this label.',
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaLimitsLabel: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        'name?': 'string',
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelLimitsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'customer?': 'string',
        'useAdminAccess?': 'boolean',
        'view?': "'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'",
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaUserCapabilitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2betaName: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'useAdminAccess?': 'boolean',
        'writeControl.requiredRevisionId?': 'string',
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDelta: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'languageCode?': type('string').describe(
          'The BCP-47 language code to use for evaluating localized Field labels when `include_label_in_response` is `true`.',
        ),
        'requests?': type(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelRequestRequestSchema)
          .array()
          .describe(
            'A list of updates to apply to the Label. Requests will be applied in the order they are specified.',
          ),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
        'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'").describe(
          'When specified, only certain fields belonging to the indicated view will be returned.',
        ),
        'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
          'Provides control over how write requests are executed.',
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaDeltaUpdateLabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameDisable: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'disabledPolicy?':
          GoogleAppsDriveLabelsV2betaLifecycleDisabledPolicySchema.describe(
            'Disabled policy to use.',
          ),
        'languageCode?': type('string').describe(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
        'updateMask?': type('string').describe(
          'The fields that should be updated. At least one field must be specified. The root `disabled_policy` is implied and should not be specified. A single `*` can be used as short-hand for updating every field.',
        ),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
        'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
          'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameEnable: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'languageCode?': type('string').describe(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
        'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
          'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNamePublish: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'languageCode?': type('string').describe(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
        'writeControl?': GoogleAppsDriveLabelsV2betaWriteControlSchema.describe(
          'Provides control over how write requests are executed. Defaults to unset, which means last write wins.',
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaNameUpdateLabelCopyMode: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        name: 'string',
        'copyMode?': type(
          "'COPY_MODE_UNSPECIFIED' | 'DO_NOT_COPY' | 'ALWAYS_COPY' | 'COPY_APPLIABLE'",
        ).describe(
          'Required. Indicates how the applied Label, and Field values should be copied when a Drive item is copied.',
        ),
        'languageCode?': type('string').describe(
          'The BCP-47 language code to use for evaluating localized field labels. When not specified, values in the default configured language will be used.',
        ),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access.",
        ),
        'view?': type("'LABEL_VIEW_BASIC' | 'LABEL_VIEW_FULL'").describe(
          'When specified, only certain fields belonging to the indicated view will be returned.',
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentLocks: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelLocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2betaParentPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'pageSize?': 'number.integer',
        'pageToken?': 'string',
        'useAdminAccess?': 'boolean',
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaListLabelPermissionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'useAdminAccess?': 'boolean',
        'audience?': type('string').describe(
          'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
        ),
        'email?': type('string').describe(
          'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
        ),
        'group?': type('string').describe('Group resource name.'),
        'name?': type('string').describe('Resource name of this permission.'),
        'person?': type('string').describe('Person resource name.'),
        'role?': type(
          "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
        ).describe('The role the principal should have.'),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV2betaParentPermissions: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'useAdminAccess?': 'boolean',
        'audience?': type('string').describe(
          'Audience to grant a role to. The magic value of `audiences/default` may be used to apply the role to the default audience in the context of the organization that owns the Label.',
        ),
        'email?': type('string').describe(
          'Specifies the email address for a user or group pricinpal. Not populated for audience principals. User and Group permissions may only be inserted using email address. On update requests, if email address is specified, no principal should be specified.',
        ),
        'group?': type('string').describe('Group resource name.'),
        'name?': type('string').describe('Resource name of this permission.'),
        'person?': type('string').describe('Person resource name.'),
        'role?': type(
          "'LABEL_ROLE_UNSPECIFIED' | 'READER' | 'APPLIER' | 'ORGANIZER' | 'EDITOR'",
        ).describe('The role the principal should have.'),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaLabelPermissionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchDelete: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requests?': type(GoogleAppsDriveLabelsV2betaDeleteLabelPermissionRequestSchema)
          .array()
          .describe('Required. The request message specifying the resources to update.'),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the DeleteLabelPermissionRequest messages must either be empty or match this field.",
        ),
      }),
    )
    .output(GoogleProtobufEmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2betaParentPermissionsBatchUpdate: t.procedure
    .input(
      type({
        '$.xgafv?': "'1' | '2'",
        'access_token?': 'string',
        'alt?': "'json' | 'media' | 'proto'",
        'callback?': 'string',
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': 'boolean',
        'quotaUser?': 'string',
        'upload_protocol?': 'string',
        'uploadType?': 'string',
        parent: 'string',
        'requests?': type(GoogleAppsDriveLabelsV2betaUpdateLabelPermissionRequestSchema)
          .array()
          .describe('Required. The request message specifying the resources to update.'),
        'useAdminAccess?': type('boolean').describe(
          "Set to `true` in order to use the user's admin credentials. The server will verify the user is an admin for the Label before allowing access. If this is set, the use_admin_access field in the UpdateLabelPermissionRequest messages must either be empty or match this field.",
        ),
      }),
    )
    .output(GoogleAppsDriveLabelsV2betaBatchUpdateLabelPermissionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
