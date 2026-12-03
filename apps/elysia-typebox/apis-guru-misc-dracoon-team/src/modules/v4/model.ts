import { t, type UnwrapSchema } from 'elysia'
import {
  AuditNodeResponseSchema,
  ErrorResponseSchema,
  OAuthApprovalSchema,
  OAuthAuthorizationSchema,
  OAuthClientSchema,
  OpenIdIdpConfigSchema,
  PasswordPolicyViolationResponseSchema,
  ThirdPartyDependenciesDataSchema,
  UserKeyPairContainerSchema,
} from '../../components/schemas'

export const V4Model = {
  initiateOpenIdLoginQuery: t.Object({
    issuer: t.String(),
    redirect_uri: t.String(),
    language: t.String(),
    test: t.Boolean(),
  }),
  completeOpenIdLoginQuery: t.Object({
    code: t.String(),
    id_token: t.Optional(t.String()),
    state: t.String(),
  }),
  validateResetPasswordTokenParams: t.Object({ token: t.String() }),
  resetPasswordParams: t.Object({ token: t.String() }),
  resetPasswordResponse400: t.Union([ErrorResponseSchema, PasswordPolicyViolationResponseSchema]),
  requestSystemDefaultsInfoHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestGeneralSettingsInfoHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestInfrastructurePropertiesInfoHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestNotificationChannelsInfoHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestAlgorithmsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestClassificationPoliciesConfigInfoHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestGuestUsersPoliciesConfigInfoHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestPasswordPoliciesConfigInfoHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestProductPackagesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestCurrentProductPackagesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestS3TagsInfoHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestSystemSettingsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateSystemSettingsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  downloadAvatarParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    uuid: t.String(),
  }),
  downloadZipArchiveViaTokenParams: t.Object({ token: t.String() }),
  downloadFileViaTokenParams: t.Object({ token: t.String() }),
  downloadFileViaTokenQuery: t.Object({
    generic_mimetype: t.Optional(t.Boolean()),
    inline: t.Optional(t.Boolean()),
  }),
  downloadFileViaTokenHeaders: t.Object({ range: t.Optional(t.String()) }),
  downloadFileViaToken_1Params: t.Object({ token: t.String() }),
  downloadFileViaToken_1Query: t.Object({
    generic_mimetype: t.Optional(t.Boolean()),
    inline: t.Optional(t.Boolean()),
  }),
  downloadFileViaToken_1Headers: t.Object({ range: t.Optional(t.String()) }),
  requestAuditNodeInfoQuery: t.Object({
    parent_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestAuditNodeInfoHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestAuditNodeUserDataQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestAuditNodeUserDataHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestAuditNodeUserDataResponse200: t.Array(AuditNodeResponseSchema),
  requestLogEventsAsJsonQuery: t.Object({
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    date_start: t.Optional(t.String()),
    date_end: t.Optional(t.String()),
    type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    status: t.Optional(t.UnionEnum(['0', '2'], { default: undefined })),
    user_client: t.Optional(t.String()),
  }),
  requestLogEventsAsJsonHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestLogOperationsQuery: t.Object({ is_deprecated: t.Optional(t.Boolean()) }),
  requestLogOperationsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestGroupsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestGroupsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createGroupHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestGroupHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateGroupHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeGroupParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeGroupHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestLastAdminRoomsGroupsParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestLastAdminRoomsGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestGroupRolesParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestGroupRolesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestGroupRoomsParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestGroupRoomsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestGroupRoomsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestGroupMembersParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestGroupMembersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestGroupMembersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  addGroupMembersParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addGroupMembersHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeGroupMembersParams: t.Object({
    group_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeGroupMembersHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  internalRequestSubscriptionPlanHeaders: t.Object({ 'x-sds-service-token': t.String() }),
  internalSetSubscriptionPlanHeaders: t.Object({ 'x-sds-service-token': t.String() }),
  requestNodesQuery: t.Object({
    depth_level: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    parent_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    room_manager: t.Optional(t.Boolean()),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestNodesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeNodesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateNodeCommentParams: t.Object({
    comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateNodeCommentHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeNodeCommentParams: t.Object({
    comment_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeNodeCommentHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeDeletedNodesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  restoreNodesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestDeletedNodeParams: t.Object({
    deleted_node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestDeletedNodeHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateFavoritesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateFilesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  setUserFileKeysHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createFileUploadChannelHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUploadStatusFilesParams: t.Object({ upload_id: t.String() }),
  requestUploadStatusFilesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  completeFileUploadParams: t.Object({ upload_id: t.String() }),
  completeFileUploadHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  uploadFileAsMultipartParams: t.Object({ upload_id: t.String() }),
  uploadFileAsMultipartHeaders: t.Object({
    'content-range': t.Optional(t.String()),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  uploadFileAsMultipartBody: t.Form({ file: t.File({ description: 'File' }) }),
  cancelFileUploadParams: t.Object({ upload_id: t.String() }),
  cancelFileUploadHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  completeS3FileUploadParams: t.Object({ upload_id: t.String() }),
  completeS3FileUploadHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  generatePresignedUrlsFilesParams: t.Object({ upload_id: t.String() }),
  generatePresignedUrlsFilesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestFileVersionListParams: t.Object({
    reference_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestFileVersionListQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestFileVersionListHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateFileParams: t.Object({
    file_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFileHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestRoomRescueKeyParams: t.Object({
    file_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomRescueKeyQuery: t.Object({ version: t.Optional(t.String()) }),
  requestRoomRescueKeyHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestSystemRescueKeyParams: t.Object({
    file_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestSystemRescueKeyQuery: t.Object({ version: t.Optional(t.String()) }),
  requestSystemRescueKeyHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  generateDownloadUrlParams: t.Object({
    file_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  generateDownloadUrlHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUserFileKeyParams: t.Object({
    file_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUserFileKeyQuery: t.Object({ version: t.Optional(t.String()) }),
  requestUserFileKeyHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createFolderHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateFolderParams: t.Object({
    folder_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateFolderHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestMissingFileKeysQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    room_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    file_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    use_key: t.Optional(
      t.UnionEnum(
        [
          'room_rescue_key',
          'system_rescue_key',
          'previous_user_key',
          'previous_room_rescue_key',
          'previous_system_rescue_key',
        ],
        { default: undefined },
      ),
    ),
  }),
  requestMissingFileKeysHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createRoomHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestPendingAssignmentsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestPendingAssignmentsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  changePendingAssignmentsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateRoomParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateRoomHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  configureRoomParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  configureRoomHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  encryptRoomParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  encryptRoomHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestRoomActivitiesLogAsJsonParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomActivitiesLogAsJsonQuery: t.Object({
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    date_start: t.Optional(t.String()),
    date_end: t.Optional(t.String()),
    type: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    user_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    status: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestRoomActivitiesLogAsJsonHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestRoomGroupsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomGroupsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestRoomGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateRoomGroupsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateRoomGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  revokeRoomGroupsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  revokeRoomGroupsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  addRoomGuestUsersParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addRoomGuestUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRoomRescueKeyPairParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomRescueKeyPairQuery: t.Object({ version: t.Optional(t.String()) }),
  requestRoomRescueKeyPairHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  setRoomRescueKeyPairParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setRoomRescueKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeRoomRescueKeyPairParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeRoomRescueKeyPairQuery: t.Object({ version: t.Optional(t.String()) }),
  removeRoomRescueKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRoomRescueKeyPairsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomRescueKeyPairsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestRoomRescueKeyPairsResponse200: t.Array(UserKeyPairContainerSchema),
  requestRoomRescueKeyPairsResponse204: t.Array(UserKeyPairContainerSchema),
  createAndPreserveRoomRescueKeyPairParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createAndPreserveRoomRescueKeyPairHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestRoomPoliciesParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomPoliciesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  setRoomPoliciesParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setRoomPoliciesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRoomS3TagsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomS3TagsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  setRoomS3TagsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setRoomS3TagsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRoomUsersParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRoomUsersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestRoomUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateRoomUsersParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateRoomUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  revokeRoomUsersParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  revokeRoomUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestListOfWebhooksForRoomParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestListOfWebhooksForRoomQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestListOfWebhooksForRoomHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  handleRoomWebhookAssignmentsParams: t.Object({
    room_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  handleRoomWebhookAssignmentsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  searchNodesQuery: t.Object({
    search_string: t.String(),
    depth_level: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    parent_id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  searchNodesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  generateDownloadUrlForZipArchiveHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  downloadZipArchiveHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestNodeParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestNodeHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeNodeParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeNodeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestNodeCommentsParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestNodeCommentsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    hide_deleted: t.Optional(t.Boolean()),
  }),
  requestNodeCommentsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createNodeCommentParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  createNodeCommentHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  copyNodesParams: t.Object({ node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  copyNodesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  copyNodesResponse204: t.String(),
  requestDeletedNodesSummaryParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestDeletedNodesSummaryQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestDeletedNodesSummaryHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  emptyDeletedNodesParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  emptyDeletedNodesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestDeletedNodeVersionsParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestDeletedNodeVersionsQuery: t.Object({
    type: t.String(),
    name: t.String(),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestDeletedNodeVersionsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  addFavoriteParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  addFavoriteHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeFavoriteParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeFavoriteHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  moveNodesParams: t.Object({ node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  moveNodesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  moveNodesResponse204: t.String(),
  requestNodeParentsParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestNodeParentsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestCustomersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    include_attributes: t.Optional(t.Boolean()),
  }),
  requestCustomersHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  createCustomerHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  createCustomerResponse400: t.Union([ErrorResponseSchema, PasswordPolicyViolationResponseSchema]),
  requestCustomerParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestCustomerQuery: t.Object({ include_attributes: t.Optional(t.Boolean()) }),
  requestCustomerHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  updateCustomerParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCustomerHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  removeCustomerParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeCustomerHeaders: t.Object({ 'x-sds-service-token': t.Optional(t.String()) }),
  requestCustomerAttributesParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestCustomerAttributesQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestCustomerAttributesHeaders: t.Object({ 'x-sds-service-token': t.Optional(t.String()) }),
  updateCustomerAttributesParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateCustomerAttributesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  setCustomerAttributesParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setCustomerAttributesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  removeCustomerAttributeParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    key: t.String(),
  }),
  removeCustomerAttributeHeaders: t.Object({ 'x-sds-service-token': t.Optional(t.String()) }),
  requestCustomerUsersParams: t.Object({
    customer_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestCustomerUsersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    include_attributes: t.Optional(t.Boolean()),
    include_roles: t.Optional(t.Boolean()),
    include_manageable_rooms: t.Optional(t.Boolean()),
  }),
  requestCustomerUsersHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  requestListOfTenantWebhooksQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestListOfTenantWebhooksHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  createTenantWebhookHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  requestListOfEventTypesForTenantHeaders: t.Object({
    'x-sds-service-token': t.Optional(t.String()),
  }),
  requestTenantWebhookParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestTenantWebhookHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  updateTenantWebhookParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateTenantWebhookHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  removeTenantWebhookParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeTenantWebhookHeaders: t.Object({ 'x-sds-service-token': t.Optional(t.String()) }),
  resetTenantWebhookLifetimeParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  resetTenantWebhookLifetimeHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-service-token': t.Optional(t.String()),
  }),
  requestPublicDownloadShareInfoParams: t.Object({ access_key: t.String() }),
  requestPublicDownloadShareInfoHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  generateDownloadUrlPublicParams: t.Object({ access_key: t.String() }),
  checkPublicDownloadSharePasswordParams: t.Object({ access_key: t.String() }),
  checkPublicDownloadSharePasswordQuery: t.Object({ password: t.Optional(t.String()) }),
  downloadFileViaTokenPublicParams: t.Object({ access_key: t.String(), token: t.String() }),
  downloadFileViaTokenPublicQuery: t.Object({
    generic_mimetype: t.Optional(t.Boolean()),
    inline: t.Optional(t.Boolean()),
  }),
  downloadFileViaTokenPublicHeaders: t.Object({ range: t.Optional(t.String()) }),
  downloadFileViaTokenPublic_1Params: t.Object({ access_key: t.String(), token: t.String() }),
  downloadFileViaTokenPublic_1Query: t.Object({
    generic_mimetype: t.Optional(t.Boolean()),
    inline: t.Optional(t.Boolean()),
  }),
  downloadFileViaTokenPublic_1Headers: t.Object({ range: t.Optional(t.String()) }),
  requestPublicUploadShareInfoParams: t.Object({ access_key: t.String() }),
  requestPublicUploadShareInfoHeaders: t.Object({
    'x-sds-share-password': t.Optional(t.String()),
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  createShareUploadChannelParams: t.Object({ access_key: t.String() }),
  requestUploadStatusPublicParams: t.Object({ access_key: t.String(), upload_id: t.String() }),
  completeFileUploadViaShareParams: t.Object({ access_key: t.String(), upload_id: t.String() }),
  completeFileUploadViaShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  uploadFileAsMultipartPublic_1Params: t.Object({ access_key: t.String(), upload_id: t.String() }),
  uploadFileAsMultipartPublic_1Headers: t.Object({
    'content-range': t.Optional(t.String()),
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  uploadFileAsMultipartPublic_1Body: t.Form({ file: t.File({ description: 'File' }) }),
  cancelFileUploadViaShareParams: t.Object({ access_key: t.String(), upload_id: t.String() }),
  completeS3FileUploadViaShareParams: t.Object({ access_key: t.String(), upload_id: t.String() }),
  generatePresignedUrlsPublicParams: t.Object({ access_key: t.String(), upload_id: t.String() }),
  generatePresignedUrlsPublicHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  requestThirdPartyDependenciesResponse200: t.Array(ThirdPartyDependenciesDataSchema),
  requestSoftwareVersionHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  requestSystemInfoQuery: t.Object({ is_enabled: t.Optional(t.Boolean()) }),
  requestActiveDirectoryAuthInfoQuery: t.Object({ is_global_available: t.Optional(t.Boolean()) }),
  requestOpenIdAuthInfoQuery: t.Object({ is_global_available: t.Optional(t.Boolean()) }),
  requestSystemTimeHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  requestUserAvatarParams: t.Object({
    uuid: t.String(),
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestRolesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRoleGroupsParams: t.Object({
    role_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  requestRoleGroupsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestRoleGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  addRoleGroupsParams: t.Object({
    role_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  addRoleGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  revokeRoleGroupsParams: t.Object({
    role_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  revokeRoleGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRoleUsersParams: t.Object({
    role_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  requestRoleUsersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestRoleUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  addRoleUsersParams: t.Object({
    role_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  addRoleUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  revokeRoleUsersParams: t.Object({
    role_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  revokeRoleUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestSettingsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  setSettingsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestSystemRescueKeyPairQuery: t.Object({ version: t.Optional(t.String()) }),
  requestSystemRescueKeyPairHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  setSystemRescueKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeSystemRescueKeyPairQuery: t.Object({ version: t.Optional(t.String()) }),
  removeSystemRescueKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestAllSystemRescueKeyPairsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestAllSystemRescueKeyPairsResponse200: t.Array(UserKeyPairContainerSchema),
  createAndPreserveKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestNotificationChannelsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  toggleNotificationChannelsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestListOfWebhooksQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestListOfWebhooksHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createWebhookHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestListOfEventTypesForConfigManagerHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestWebhookParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestWebhookHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateWebhookParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateWebhookHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeWebhookParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeWebhookHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  resetWebhookLifetimeParams: t.Object({
    webhook_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  resetWebhookLifetimeHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestDownloadSharesQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestDownloadSharesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateDownloadSharesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createDownloadShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createDownloadShareResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  deleteDownloadSharesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestDownloadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestDownloadShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateDownloadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateDownloadShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateDownloadShareResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  removeDownloadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeDownloadShareHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  sendDownloadShareLinkViaEmailParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendDownloadShareLinkViaEmailHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestDownloadShareQrParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestDownloadShareQrHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestUploadSharesQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  requestUploadSharesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateUploadSharesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createUploadShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createUploadShareResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  deleteUploadSharesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUploadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUploadShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateUploadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateUploadShareHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateUploadShareResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  removeUploadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeUploadShareHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  sendUploadShareLinkViaEmailParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  sendUploadShareLinkViaEmailHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUploadShareQrParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUploadShareQrHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  testAdConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  testRadiusConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestAdConfigsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createAdConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestAdConfigParams: t.Object({
    ad_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  requestAdConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateAdConfigParams: t.Object({
    ad_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  updateAdConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeAdConfigParams: t.Object({
    ad_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  removeAdConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOpenIdIdpConfigsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOpenIdIdpConfigsResponse200: t.Array(OpenIdIdpConfigSchema),
  createOpenIdIdpConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOpenIdIdpConfigParams: t.Object({
    idp_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  requestOpenIdIdpConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateOpenIdIdpConfigParams: t.Object({
    idp_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  updateOpenIdIdpConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeOpenIdIdpConfigParams: t.Object({
    idp_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  removeOpenIdIdpConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestRadiusConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateRadiusConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createRadiusConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeRadiusConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOAuthClientsQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestOAuthClientsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOAuthClientsResponse200: t.Array(OAuthClientSchema),
  createOAuthClientHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createOAuthClientResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  requestOAuthClientParams: t.Object({ client_id: t.String() }),
  requestOAuthClientHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateOAuthClientParams: t.Object({ client_id: t.String() }),
  updateOAuthClientHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateOAuthClientResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  removeOAuthClientParams: t.Object({ client_id: t.String() }),
  removeOAuthClientHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestClassificationPoliciesConfigHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  changeClassificationPoliciesConfigHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestGuestUsersPoliciesConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  changeGuestUsersPoliciesConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestMfaPoliciesConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  changeMfaPoliciesConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestPasswordPoliciesConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  changePasswordPoliciesConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  enforceLoginPasswordChangeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestPasswordPoliciesForPasswordTypeParams: t.Object({
    password_type: t.UnionEnum(['login', 'encryption', 'shares'], { default: undefined }),
  }),
  requestPasswordPoliciesForPasswordTypeHeaders: t.Object({
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestAuthConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateAuthConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestSystemDefaultsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateSystemDefaultsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestEventlogConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateEventlogConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestGeneralSettingsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateGeneralSettingsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestInfrastructurePropertiesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestSyslogConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateSyslogConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  request3ConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateS3ConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createS3ConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestS3TagListHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  createS3TagHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestS3TagParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  requestS3TagHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeS3TagParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  removeS3TagHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  completeFileUploadByTokenParams: t.Object({ token: t.String() }),
  completeFileUploadByTokenHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
  }),
  uploadFileByTokenAsMultipart_1Params: t.Object({ token: t.String() }),
  uploadFileByTokenAsMultipart_1Headers: t.Object({ 'content-range': t.Optional(t.String()) }),
  uploadFileByTokenAsMultipart_1Body: t.Form({ file: t.File({ description: 'File' }) }),
  cancelFileUploadByTokenParams: t.Object({ token: t.String() }),
  requestUserInfoQuery: t.Object({ more_info: t.Optional(t.Boolean()) }),
  requestUserInfoHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateUserAccountHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestAvatarHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  uploadAvatarAsMultipartHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  uploadAvatarAsMultipartBody: t.Form({ file: t.File({ description: 'File' }) }),
  resetAvatarHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestCustomerInfoHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  enableCustomerEncryptionHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestCustomerKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUserKeyPairQuery: t.Object({ version: t.Optional(t.String()) }),
  requestUserKeyPairHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  setUserKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeUserKeyPairQuery: t.Object({ version: t.Optional(t.String()) }),
  removeUserKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUserKeyPairsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestUserKeyPairsResponse200: t.Array(UserKeyPairContainerSchema),
  createAndPreserveUserKeyPairHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  getMfaStatusForUserHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  useEmergencyCodeQuery: t.Object({ emergency_code: t.String() }),
  useEmergencyCodeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  getTotpSetupInformationHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  confirmTotpSetupHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  deleteMfaTotpSetupParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  deleteMfaTotpSetupQuery: t.Object({ valid_otp: t.String() }),
  deleteMfaTotpSetupHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  changeUserPasswordHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  changeUserPasswordResponse400: t.Union([
    ErrorResponseSchema,
    PasswordPolicyViolationResponseSchema,
  ]),
  logoutQuery: t.Object({ everywhere: t.Optional(t.Boolean()) }),
  logoutHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestListOfNotificationConfigsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateNotificationConfigParams: t.Object({
    id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateNotificationConfigHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOAuthApprovalsQuery: t.Object({ sort: t.Optional(t.String()) }),
  requestOAuthApprovalsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestOAuthApprovalsResponse200: t.Array(OAuthApprovalSchema),
  removeOAuthApprovalParams: t.Object({ client_id: t.String() }),
  removeOAuthApprovalHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestOAuthAuthorizationsQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestOAuthAuthorizationsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestOAuthAuthorizationsResponse200: t.Array(OAuthAuthorizationSchema),
  removeOAuthAuthorizationsParams: t.Object({ client_id: t.String() }),
  removeOAuthAuthorizationsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeOAuthAuthorizationParams: t.Object({
    client_id: t.String(),
    authorization_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeOAuthAuthorizationHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  pingUserHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestProfileAttributesQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestProfileAttributesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateProfileAttributesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  setProfileAttributesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  removeProfileAttributeParams: t.Object({ key: t.String() }),
  removeProfileAttributeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  listDownloadShareSubscriptionsQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  listDownloadShareSubscriptionsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  subscribeDownloadSharesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  subscribeDownloadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  subscribeDownloadShareHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  unsubscribeDownloadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  unsubscribeDownloadShareHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  listNodeSubscriptionsQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  listNodeSubscriptionsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateNodeSubscriptionsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  subscribeNodeParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  subscribeNodeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  unsubscribeNodeParams: t.Object({
    node_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  unsubscribeNodeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  listUploadShareSubscriptionsQuery: t.Object({
    filter: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
  }),
  listUploadShareSubscriptionsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  subscribeUploadSharesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  subscribeUploadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  subscribeUploadShareHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  unsubscribeUploadShareParams: t.Object({
    share_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  unsubscribeUploadShareHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUsersQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    include_attributes: t.Optional(t.Boolean()),
    include_roles: t.Optional(t.Boolean()),
    include_manageable_rooms: t.Optional(t.Boolean()),
  }),
  requestUsersHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createUserHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  createUserResponse400: t.Union([ErrorResponseSchema, PasswordPolicyViolationResponseSchema]),
  requestUserParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUserQuery: t.Object({ effective_roles: t.Optional(t.Boolean()) }),
  requestUserHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  updateUserParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateUserHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeUserParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  removeUserHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUserGroupsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUserGroupsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestUserGroupsHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestLastAdminRoomsUsersParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestLastAdminRoomsUsersHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestEmergencyMfaCodeParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestEmergencyMfaCodeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUserRolesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUserRolesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  requestUsersRoomsParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUsersRoomsQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
  }),
  requestUsersRoomsHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  requestUserAttributesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  requestUserAttributesQuery: t.Object({
    offset: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    filter: t.Optional(t.String()),
    sort: t.Optional(t.String()),
  }),
  requestUserAttributesHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
  updateUserAttributesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  updateUserAttributesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  setUserAttributesParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
  setUserAttributesHeaders: t.Object({
    'x-sds-date-format': t.Optional(
      t.UnionEnum(['UTC', 'LOCAL', 'OFFSET', 'EPOCH', 'LEET'], { default: undefined }),
    ),
    'x-sds-auth-token': t.Optional(t.String()),
  }),
  removeUserAttributeParams: t.Object({
    user_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    key: t.String(),
  }),
  removeUserAttributeHeaders: t.Object({ 'x-sds-auth-token': t.Optional(t.String()) }),
} as const

export type V4Model = { [k in keyof typeof V4Model]: UnwrapSchema<(typeof V4Model)[k]> }
