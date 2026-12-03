import { Elysia, t } from 'elysia'
import {
  ActiveDirectorySchema,
  ActiveDirectoryAuthInfoSchema,
  ActiveDirectoryConfigSchema,
  ActiveDirectoryConfigListSchema,
  AlgorithmVersionInfoSchema,
  AlgorithmVersionInfoListSchema,
  AttributesResponseSchema,
  AuditNodeInfoSchema,
  AuditNodeInfoResponseSchema,
  AuditNodeResponseSchema,
  AuditUserPermissionSchema,
  AuthConfigSchema,
  AuthMethodSchema,
  AuthTokenRestrictionsSchema,
  AvatarSchema,
  ChangeGroupMembersRequestSchema,
  ChangeNodeCommentRequestSchema,
  ChangeUserPasswordRequestSchema,
  CharacterRulesSchema,
  ChunkUploadResponseSchema,
  ClassificationPoliciesConfigSchema,
  CommentSchema,
  CommentListSchema,
  CompleteS3FileUploadRequestSchema,
  CompleteS3ShareUploadRequestSchema,
  CompleteUploadRequestSchema,
  ConfigOptionListSchema,
  ConfigRoomRequestSchema,
  CopyNodeSchema,
  CopyNodesRequestSchema,
  CreateActiveDirectoryConfigRequestSchema,
  CreateDownloadShareRequestSchema,
  CreateFileUploadRequestSchema,
  CreateFileUploadResponseSchema,
  CreateFolderRequestSchema,
  CreateGroupRequestSchema,
  CreateKeyPairRequestSchema,
  CreateNodeCommentRequestSchema,
  CreateOAuthClientRequestSchema,
  CreateOpenIdIdpConfigRequestSchema,
  CreateRoomRequestSchema,
  CreateShareUploadChannelRequestSchema,
  CreateShareUploadChannelResponseSchema,
  CreateUploadShareRequestSchema,
  CreateUserRequestSchema,
  CreateWebhookRequestSchema,
  CustomerSchema,
  CustomerAttributesSchema,
  CustomerDataSchema,
  CustomerListSchema,
  CustomerSettingsRequestSchema,
  CustomerSettingsResponseSchema,
  DeleteDeletedNodesRequestSchema,
  DeleteDownloadSharesRequestSchema,
  DeleteNodesRequestSchema,
  DeleteUploadSharesRequestSchema,
  DeletedNodeSchema,
  DeletedNodeSummarySchema,
  DeletedNodeSummaryListSchema,
  DeletedNodeVersionsListSchema,
  DownloadShareSchema,
  DownloadShareLinkEmailSchema,
  DownloadShareListSchema,
  DownloadTokenGenerateResponseSchema,
  EmergencyMfaCodeResponseSchema,
  EnableCustomerEncryptionRequestSchema,
  EncryptRoomRequestSchema,
  EncryptionInfoSchema,
  EncryptionPasswordPoliciesSchema,
  ErrorResponseSchema,
  EventTypeSchema,
  EventTypeListSchema,
  EventlogConfigSchema,
  FailoverServerSchema,
  FeatureSchema,
  FeaturedOAuthClientSchema,
  FileFileKeysSchema,
  FileKeySchema,
  FileKeyContainerSchema,
  FileVersionSchema,
  FileVersionListSchema,
  FirstAdminUserSchema,
  GeneralSettingsSchema,
  GeneralSettingsInfoSchema,
  GeneratePresignedUrlsRequestSchema,
  GroupSchema,
  GroupIdsSchema,
  GroupInfoSchema,
  GroupListSchema,
  GroupUserSchema,
  GroupUserListSchema,
  GuestUsersPoliciesConfigSchema,
  InfrastructurePropertiesSchema,
  KeyValueEntrySchema,
  LastAdminGroupRoomSchema,
  LastAdminGroupRoomListSchema,
  LastAdminUserRoomSchema,
  LastAdminUserRoomListSchema,
  LogEventSchema,
  LogEventListSchema,
  LogOperationSchema,
  LogOperationListSchema,
  LoginPasswordPoliciesSchema,
  LoginRequestSchema,
  LoginResponseSchema,
  MfaConfigSchema,
  MfaPoliciesConfigSchema,
  MfaSetupStatusSchema,
  MfaTotpConfirmationRequestSchema,
  MissingKeysResponseSchema,
  MoveNodeSchema,
  MoveNodesRequestSchema,
  NewCustomerRequestSchema,
  NewCustomerResponseSchema,
  NodeSchema,
  NodeListSchema,
  NodeParentSchema,
  NodeParentListSchema,
  NodePermissionsSchema,
  NotificationChannelSchema,
  NotificationChannelActivationRequestSchema,
  NotificationChannelListSchema,
  NotificationConfigSchema,
  NotificationConfigChangeRequestSchema,
  NotificationConfigListSchema,
  NotificationScopeSchema,
  NotificationScopeListSchema,
  OAuthApprovalSchema,
  OAuthAuthorizationSchema,
  OAuthClientSchema,
  ObjectExpirationSchema,
  OpenIdAuthInfoSchema,
  OpenIdIdpConfigSchema,
  OpenIdProviderSchema,
  PasswordExpirationSchema,
  PasswordPoliciesConfigSchema,
  PasswordPolicyViolationResponseSchema,
  PendingAssignmentSchema,
  PendingAssignmentDataSchema,
  PendingAssignmentListSchema,
  PendingAssignmentsRequestSchema,
  PendingGroupDataSchema,
  PendingUserDataSchema,
  PresignedUrlSchema,
  PresignedUrlListSchema,
  PrivateKeyContainerSchema,
  ProductPackageResponseSchema,
  ProductPackageResponseListSchema,
  ProfileAttributesSchema,
  ProfileAttributesRequestSchema,
  PublicDownloadShareSchema,
  PublicDownloadTokenGenerateRequestSchema,
  PublicDownloadTokenGenerateResponseSchema,
  PublicKeyContainerSchema,
  PublicUploadShareSchema,
  PublicUploadedFileDataSchema,
  RadiusChallengeResponseSchema,
  RadiusConfigSchema,
  RadiusConfigCreateRequestSchema,
  RadiusConfigUpdateRequestSchema,
  RangeSchema,
  RecoverUserNameRequestSchema,
  ResetPasswordRequestSchema,
  ResetPasswordTokenValidateResponseSchema,
  ResetPasswordWithTokenRequestSchema,
  RestoreDeletedNodesRequestSchema,
  RightSchema,
  RoleSchema,
  RoleGroupSchema,
  RoleGroupListSchema,
  RoleListSchema,
  RoleUserSchema,
  RoleUserListSchema,
  RoomDataSchema,
  RoomGroupSchema,
  RoomGroupListSchema,
  RoomGroupsAddBatchRequestSchema,
  RoomGroupsAddBatchRequestItemSchema,
  RoomGroupsDeleteBatchRequestSchema,
  RoomGuestUserAddRequestSchema,
  RoomGuestUserInvitationSchema,
  RoomPoliciesSchema,
  RoomPoliciesRequestSchema,
  RoomTreeDataListSchema,
  RoomUserSchema,
  RoomUserListSchema,
  RoomUsersAddBatchRequestSchema,
  RoomUsersAddBatchRequestItemSchema,
  RoomUsersDeleteBatchRequestSchema,
  RoomWebhookSchema,
  RoomWebhookAssignmentSchema,
  RoomWebhookListSchema,
  S3ConfigSchema,
  S3ConfigCreateRequestSchema,
  S3ConfigUpdateRequestSchema,
  S3FileUploadPartSchema,
  S3FileUploadStatusSchema,
  S3ShareUploadStatusSchema,
  S3TagSchema,
  S3TagCreateRequestSchema,
  S3TagIdsSchema,
  S3TagListSchema,
  SdsServerTimeSchema,
  ShareClassificationPoliciesSchema,
  SharesPasswordPoliciesSchema,
  SoftwareVersionDataSchema,
  SubscribedDownloadShareSchema,
  SubscribedDownloadShareListSchema,
  SubscribedNodeSchema,
  SubscribedNodeListSchema,
  SubscribedUploadShareSchema,
  SubscribedUploadShareListSchema,
  SubscriptionPlanRequestSchema,
  SubscriptionPlanResponseSchema,
  SyslogConfigSchema,
  SystemDefaultsSchema,
  SystemInfoSchema,
  TestActiveDirectoryConfigRequestSchema,
  TestActiveDirectoryConfigResponseSchema,
  ThirdPartyDependenciesDataSchema,
  TotpSetupResponseSchema,
  UpdateActiveDirectoryConfigRequestSchema,
  UpdateAuthTokenRestrictionsSchema,
  UpdateClassificationPoliciesConfigSchema,
  UpdateCustomerRequestSchema,
  UpdateCustomerResponseSchema,
  UpdateDownloadShareRequestSchema,
  UpdateDownloadSharesBulkRequestSchema,
  UpdateEncryptionPasswordPoliciesSchema,
  UpdateEventlogConfigSchema,
  UpdateFavoritesBulkRequestSchema,
  UpdateFileRequestSchema,
  UpdateFilesBulkRequestSchema,
  UpdateFolderRequestSchema,
  UpdateGeneralSettingsSchema,
  UpdateGroupRequestSchema,
  UpdateGuestUsersPoliciesConfigSchema,
  UpdateLoginPasswordPoliciesSchema,
  UpdateMfaPoliciesConfigSchema,
  UpdateOAuthClientRequestSchema,
  UpdateOpenIdIdpConfigRequestSchema,
  UpdatePasswordPoliciesConfigSchema,
  UpdateRoomRequestSchema,
  UpdateRoomWebhookRequestSchema,
  UpdateSharesPasswordPoliciesSchema,
  UpdateSubscriptionsBulkRequestSchema,
  UpdateSyslogConfigSchema,
  UpdateSystemDefaultsSchema,
  UpdateUploadShareRequestSchema,
  UpdateUploadSharesBulkRequestSchema,
  UpdateUserAccountRequestSchema,
  UpdateUserRequestSchema,
  UpdateWebhookRequestSchema,
  UploadShareSchema,
  UploadShareLinkEmailSchema,
  UploadShareListSchema,
  UserAccountSchema,
  UserAttributesSchema,
  UserAuthDataSchema,
  UserAuthDataUpdateRequestSchema,
  UserAuthMethodSchema,
  UserDataSchema,
  UserFileKeySchema,
  UserFileKeyListSchema,
  UserFileKeySetBatchRequestSchema,
  UserFileKeySetRequestSchema,
  UserGroupSchema,
  UserGroupListSchema,
  UserIdFileIdItemSchema,
  UserIdsSchema,
  UserInfoSchema,
  UserItemSchema,
  UserKeyPairContainerSchema,
  UserListSchema,
  UserLockoutSchema,
  UserMfaStatusResponseSchema,
  UserUserPublicKeySchema,
  UserUserPublicKeyListSchema,
  ViolatedPasswordPolicySchema,
  WebhookSchema,
  WebhookListSchema,
  ZipDownloadRequestSchema,
} from '../../components/schemas'
import { V4Model } from './model'

export const v4 = new Elysia()
  .model({
    ActiveDirectory: ActiveDirectorySchema,
    ActiveDirectoryAuthInfo: ActiveDirectoryAuthInfoSchema,
    ActiveDirectoryConfig: ActiveDirectoryConfigSchema,
    ActiveDirectoryConfigList: ActiveDirectoryConfigListSchema,
    AlgorithmVersionInfo: AlgorithmVersionInfoSchema,
    AlgorithmVersionInfoList: AlgorithmVersionInfoListSchema,
    AttributesResponse: AttributesResponseSchema,
    AuditNodeInfo: AuditNodeInfoSchema,
    AuditNodeInfoResponse: AuditNodeInfoResponseSchema,
    AuditNodeResponse: AuditNodeResponseSchema,
    AuditUserPermission: AuditUserPermissionSchema,
    AuthConfig: AuthConfigSchema,
    AuthMethod: AuthMethodSchema,
    AuthTokenRestrictions: AuthTokenRestrictionsSchema,
    Avatar: AvatarSchema,
    ChangeGroupMembersRequest: ChangeGroupMembersRequestSchema,
    ChangeNodeCommentRequest: ChangeNodeCommentRequestSchema,
    ChangeUserPasswordRequest: ChangeUserPasswordRequestSchema,
    CharacterRules: CharacterRulesSchema,
    ChunkUploadResponse: ChunkUploadResponseSchema,
    ClassificationPoliciesConfig: ClassificationPoliciesConfigSchema,
    Comment: CommentSchema,
    CommentList: CommentListSchema,
    CompleteS3FileUploadRequest: CompleteS3FileUploadRequestSchema,
    CompleteS3ShareUploadRequest: CompleteS3ShareUploadRequestSchema,
    CompleteUploadRequest: CompleteUploadRequestSchema,
    ConfigOptionList: ConfigOptionListSchema,
    ConfigRoomRequest: ConfigRoomRequestSchema,
    CopyNode: CopyNodeSchema,
    CopyNodesRequest: CopyNodesRequestSchema,
    CreateActiveDirectoryConfigRequest: CreateActiveDirectoryConfigRequestSchema,
    CreateDownloadShareRequest: CreateDownloadShareRequestSchema,
    CreateFileUploadRequest: CreateFileUploadRequestSchema,
    CreateFileUploadResponse: CreateFileUploadResponseSchema,
    CreateFolderRequest: CreateFolderRequestSchema,
    CreateGroupRequest: CreateGroupRequestSchema,
    CreateKeyPairRequest: CreateKeyPairRequestSchema,
    CreateNodeCommentRequest: CreateNodeCommentRequestSchema,
    CreateOAuthClientRequest: CreateOAuthClientRequestSchema,
    CreateOpenIdIdpConfigRequest: CreateOpenIdIdpConfigRequestSchema,
    CreateRoomRequest: CreateRoomRequestSchema,
    CreateShareUploadChannelRequest: CreateShareUploadChannelRequestSchema,
    CreateShareUploadChannelResponse: CreateShareUploadChannelResponseSchema,
    CreateUploadShareRequest: CreateUploadShareRequestSchema,
    CreateUserRequest: CreateUserRequestSchema,
    CreateWebhookRequest: CreateWebhookRequestSchema,
    Customer: CustomerSchema,
    CustomerAttributes: CustomerAttributesSchema,
    CustomerData: CustomerDataSchema,
    CustomerList: CustomerListSchema,
    CustomerSettingsRequest: CustomerSettingsRequestSchema,
    CustomerSettingsResponse: CustomerSettingsResponseSchema,
    DeleteDeletedNodesRequest: DeleteDeletedNodesRequestSchema,
    DeleteDownloadSharesRequest: DeleteDownloadSharesRequestSchema,
    DeleteNodesRequest: DeleteNodesRequestSchema,
    DeleteUploadSharesRequest: DeleteUploadSharesRequestSchema,
    DeletedNode: DeletedNodeSchema,
    DeletedNodeSummary: DeletedNodeSummarySchema,
    DeletedNodeSummaryList: DeletedNodeSummaryListSchema,
    DeletedNodeVersionsList: DeletedNodeVersionsListSchema,
    DownloadShare: DownloadShareSchema,
    DownloadShareLinkEmail: DownloadShareLinkEmailSchema,
    DownloadShareList: DownloadShareListSchema,
    DownloadTokenGenerateResponse: DownloadTokenGenerateResponseSchema,
    EmergencyMfaCodeResponse: EmergencyMfaCodeResponseSchema,
    EnableCustomerEncryptionRequest: EnableCustomerEncryptionRequestSchema,
    EncryptRoomRequest: EncryptRoomRequestSchema,
    EncryptionInfo: EncryptionInfoSchema,
    EncryptionPasswordPolicies: EncryptionPasswordPoliciesSchema,
    ErrorResponse: ErrorResponseSchema,
    EventType: EventTypeSchema,
    EventTypeList: EventTypeListSchema,
    EventlogConfig: EventlogConfigSchema,
    FailoverServer: FailoverServerSchema,
    Feature: FeatureSchema,
    FeaturedOAuthClient: FeaturedOAuthClientSchema,
    FileFileKeys: FileFileKeysSchema,
    FileKey: FileKeySchema,
    FileKeyContainer: FileKeyContainerSchema,
    FileVersion: FileVersionSchema,
    FileVersionList: FileVersionListSchema,
    FirstAdminUser: FirstAdminUserSchema,
    GeneralSettings: GeneralSettingsSchema,
    GeneralSettingsInfo: GeneralSettingsInfoSchema,
    GeneratePresignedUrlsRequest: GeneratePresignedUrlsRequestSchema,
    Group: GroupSchema,
    GroupIds: GroupIdsSchema,
    GroupInfo: GroupInfoSchema,
    GroupList: GroupListSchema,
    GroupUser: GroupUserSchema,
    GroupUserList: GroupUserListSchema,
    GuestUsersPoliciesConfig: GuestUsersPoliciesConfigSchema,
    InfrastructureProperties: InfrastructurePropertiesSchema,
    KeyValueEntry: KeyValueEntrySchema,
    LastAdminGroupRoom: LastAdminGroupRoomSchema,
    LastAdminGroupRoomList: LastAdminGroupRoomListSchema,
    LastAdminUserRoom: LastAdminUserRoomSchema,
    LastAdminUserRoomList: LastAdminUserRoomListSchema,
    LogEvent: LogEventSchema,
    LogEventList: LogEventListSchema,
    LogOperation: LogOperationSchema,
    LogOperationList: LogOperationListSchema,
    LoginPasswordPolicies: LoginPasswordPoliciesSchema,
    LoginRequest: LoginRequestSchema,
    LoginResponse: LoginResponseSchema,
    MfaConfig: MfaConfigSchema,
    MfaPoliciesConfig: MfaPoliciesConfigSchema,
    MfaSetupStatus: MfaSetupStatusSchema,
    MfaTotpConfirmationRequest: MfaTotpConfirmationRequestSchema,
    MissingKeysResponse: MissingKeysResponseSchema,
    MoveNode: MoveNodeSchema,
    MoveNodesRequest: MoveNodesRequestSchema,
    NewCustomerRequest: NewCustomerRequestSchema,
    NewCustomerResponse: NewCustomerResponseSchema,
    Node: NodeSchema,
    NodeList: NodeListSchema,
    NodeParent: NodeParentSchema,
    NodeParentList: NodeParentListSchema,
    NodePermissions: NodePermissionsSchema,
    NotificationChannel: NotificationChannelSchema,
    NotificationChannelActivationRequest: NotificationChannelActivationRequestSchema,
    NotificationChannelList: NotificationChannelListSchema,
    NotificationConfig: NotificationConfigSchema,
    NotificationConfigChangeRequest: NotificationConfigChangeRequestSchema,
    NotificationConfigList: NotificationConfigListSchema,
    NotificationScope: NotificationScopeSchema,
    NotificationScopeList: NotificationScopeListSchema,
    OAuthApproval: OAuthApprovalSchema,
    OAuthAuthorization: OAuthAuthorizationSchema,
    OAuthClient: OAuthClientSchema,
    ObjectExpiration: ObjectExpirationSchema,
    OpenIdAuthInfo: OpenIdAuthInfoSchema,
    OpenIdIdpConfig: OpenIdIdpConfigSchema,
    OpenIdProvider: OpenIdProviderSchema,
    PasswordExpiration: PasswordExpirationSchema,
    PasswordPoliciesConfig: PasswordPoliciesConfigSchema,
    PasswordPolicyViolationResponse: PasswordPolicyViolationResponseSchema,
    PendingAssignment: PendingAssignmentSchema,
    PendingAssignmentData: PendingAssignmentDataSchema,
    PendingAssignmentList: PendingAssignmentListSchema,
    PendingAssignmentsRequest: PendingAssignmentsRequestSchema,
    PendingGroupData: PendingGroupDataSchema,
    PendingUserData: PendingUserDataSchema,
    PresignedUrl: PresignedUrlSchema,
    PresignedUrlList: PresignedUrlListSchema,
    PrivateKeyContainer: PrivateKeyContainerSchema,
    ProductPackageResponse: ProductPackageResponseSchema,
    ProductPackageResponseList: ProductPackageResponseListSchema,
    ProfileAttributes: ProfileAttributesSchema,
    ProfileAttributesRequest: ProfileAttributesRequestSchema,
    PublicDownloadShare: PublicDownloadShareSchema,
    PublicDownloadTokenGenerateRequest: PublicDownloadTokenGenerateRequestSchema,
    PublicDownloadTokenGenerateResponse: PublicDownloadTokenGenerateResponseSchema,
    PublicKeyContainer: PublicKeyContainerSchema,
    PublicUploadShare: PublicUploadShareSchema,
    PublicUploadedFileData: PublicUploadedFileDataSchema,
    RadiusChallengeResponse: RadiusChallengeResponseSchema,
    RadiusConfig: RadiusConfigSchema,
    RadiusConfigCreateRequest: RadiusConfigCreateRequestSchema,
    RadiusConfigUpdateRequest: RadiusConfigUpdateRequestSchema,
    Range: RangeSchema,
    RecoverUserNameRequest: RecoverUserNameRequestSchema,
    ResetPasswordRequest: ResetPasswordRequestSchema,
    ResetPasswordTokenValidateResponse: ResetPasswordTokenValidateResponseSchema,
    ResetPasswordWithTokenRequest: ResetPasswordWithTokenRequestSchema,
    RestoreDeletedNodesRequest: RestoreDeletedNodesRequestSchema,
    Right: RightSchema,
    Role: RoleSchema,
    RoleGroup: RoleGroupSchema,
    RoleGroupList: RoleGroupListSchema,
    RoleList: RoleListSchema,
    RoleUser: RoleUserSchema,
    RoleUserList: RoleUserListSchema,
    RoomData: RoomDataSchema,
    RoomGroup: RoomGroupSchema,
    RoomGroupList: RoomGroupListSchema,
    RoomGroupsAddBatchRequest: RoomGroupsAddBatchRequestSchema,
    RoomGroupsAddBatchRequestItem: RoomGroupsAddBatchRequestItemSchema,
    RoomGroupsDeleteBatchRequest: RoomGroupsDeleteBatchRequestSchema,
    RoomGuestUserAddRequest: RoomGuestUserAddRequestSchema,
    RoomGuestUserInvitation: RoomGuestUserInvitationSchema,
    RoomPolicies: RoomPoliciesSchema,
    RoomPoliciesRequest: RoomPoliciesRequestSchema,
    RoomTreeDataList: RoomTreeDataListSchema,
    RoomUser: RoomUserSchema,
    RoomUserList: RoomUserListSchema,
    RoomUsersAddBatchRequest: RoomUsersAddBatchRequestSchema,
    RoomUsersAddBatchRequestItem: RoomUsersAddBatchRequestItemSchema,
    RoomUsersDeleteBatchRequest: RoomUsersDeleteBatchRequestSchema,
    RoomWebhook: RoomWebhookSchema,
    RoomWebhookAssignment: RoomWebhookAssignmentSchema,
    RoomWebhookList: RoomWebhookListSchema,
    S3Config: S3ConfigSchema,
    S3ConfigCreateRequest: S3ConfigCreateRequestSchema,
    S3ConfigUpdateRequest: S3ConfigUpdateRequestSchema,
    S3FileUploadPart: S3FileUploadPartSchema,
    S3FileUploadStatus: S3FileUploadStatusSchema,
    S3ShareUploadStatus: S3ShareUploadStatusSchema,
    S3Tag: S3TagSchema,
    S3TagCreateRequest: S3TagCreateRequestSchema,
    S3TagIds: S3TagIdsSchema,
    S3TagList: S3TagListSchema,
    SdsServerTime: SdsServerTimeSchema,
    ShareClassificationPolicies: ShareClassificationPoliciesSchema,
    SharesPasswordPolicies: SharesPasswordPoliciesSchema,
    SoftwareVersionData: SoftwareVersionDataSchema,
    SubscribedDownloadShare: SubscribedDownloadShareSchema,
    SubscribedDownloadShareList: SubscribedDownloadShareListSchema,
    SubscribedNode: SubscribedNodeSchema,
    SubscribedNodeList: SubscribedNodeListSchema,
    SubscribedUploadShare: SubscribedUploadShareSchema,
    SubscribedUploadShareList: SubscribedUploadShareListSchema,
    SubscriptionPlanRequest: SubscriptionPlanRequestSchema,
    SubscriptionPlanResponse: SubscriptionPlanResponseSchema,
    SyslogConfig: SyslogConfigSchema,
    SystemDefaults: SystemDefaultsSchema,
    SystemInfo: SystemInfoSchema,
    TestActiveDirectoryConfigRequest: TestActiveDirectoryConfigRequestSchema,
    TestActiveDirectoryConfigResponse: TestActiveDirectoryConfigResponseSchema,
    ThirdPartyDependenciesData: ThirdPartyDependenciesDataSchema,
    TotpSetupResponse: TotpSetupResponseSchema,
    UpdateActiveDirectoryConfigRequest: UpdateActiveDirectoryConfigRequestSchema,
    UpdateAuthTokenRestrictions: UpdateAuthTokenRestrictionsSchema,
    UpdateClassificationPoliciesConfig: UpdateClassificationPoliciesConfigSchema,
    UpdateCustomerRequest: UpdateCustomerRequestSchema,
    UpdateCustomerResponse: UpdateCustomerResponseSchema,
    UpdateDownloadShareRequest: UpdateDownloadShareRequestSchema,
    UpdateDownloadSharesBulkRequest: UpdateDownloadSharesBulkRequestSchema,
    UpdateEncryptionPasswordPolicies: UpdateEncryptionPasswordPoliciesSchema,
    UpdateEventlogConfig: UpdateEventlogConfigSchema,
    UpdateFavoritesBulkRequest: UpdateFavoritesBulkRequestSchema,
    UpdateFileRequest: UpdateFileRequestSchema,
    UpdateFilesBulkRequest: UpdateFilesBulkRequestSchema,
    UpdateFolderRequest: UpdateFolderRequestSchema,
    UpdateGeneralSettings: UpdateGeneralSettingsSchema,
    UpdateGroupRequest: UpdateGroupRequestSchema,
    UpdateGuestUsersPoliciesConfig: UpdateGuestUsersPoliciesConfigSchema,
    UpdateLoginPasswordPolicies: UpdateLoginPasswordPoliciesSchema,
    UpdateMfaPoliciesConfig: UpdateMfaPoliciesConfigSchema,
    UpdateOAuthClientRequest: UpdateOAuthClientRequestSchema,
    UpdateOpenIdIdpConfigRequest: UpdateOpenIdIdpConfigRequestSchema,
    UpdatePasswordPoliciesConfig: UpdatePasswordPoliciesConfigSchema,
    UpdateRoomRequest: UpdateRoomRequestSchema,
    UpdateRoomWebhookRequest: UpdateRoomWebhookRequestSchema,
    UpdateSharesPasswordPolicies: UpdateSharesPasswordPoliciesSchema,
    UpdateSubscriptionsBulkRequest: UpdateSubscriptionsBulkRequestSchema,
    UpdateSyslogConfig: UpdateSyslogConfigSchema,
    UpdateSystemDefaults: UpdateSystemDefaultsSchema,
    UpdateUploadShareRequest: UpdateUploadShareRequestSchema,
    UpdateUploadSharesBulkRequest: UpdateUploadSharesBulkRequestSchema,
    UpdateUserAccountRequest: UpdateUserAccountRequestSchema,
    UpdateUserRequest: UpdateUserRequestSchema,
    UpdateWebhookRequest: UpdateWebhookRequestSchema,
    UploadShare: UploadShareSchema,
    UploadShareLinkEmail: UploadShareLinkEmailSchema,
    UploadShareList: UploadShareListSchema,
    UserAccount: UserAccountSchema,
    UserAttributes: UserAttributesSchema,
    UserAuthData: UserAuthDataSchema,
    UserAuthDataUpdateRequest: UserAuthDataUpdateRequestSchema,
    UserAuthMethod: UserAuthMethodSchema,
    UserData: UserDataSchema,
    UserFileKey: UserFileKeySchema,
    UserFileKeyList: UserFileKeyListSchema,
    UserFileKeySetBatchRequest: UserFileKeySetBatchRequestSchema,
    UserFileKeySetRequest: UserFileKeySetRequestSchema,
    UserGroup: UserGroupSchema,
    UserGroupList: UserGroupListSchema,
    UserIdFileIdItem: UserIdFileIdItemSchema,
    UserIds: UserIdsSchema,
    UserInfo: UserInfoSchema,
    UserItem: UserItemSchema,
    UserKeyPairContainer: UserKeyPairContainerSchema,
    UserList: UserListSchema,
    UserLockout: UserLockoutSchema,
    UserMfaStatusResponse: UserMfaStatusResponseSchema,
    UserUserPublicKey: UserUserPublicKeySchema,
    UserUserPublicKeyList: UserUserPublicKeyListSchema,
    ViolatedPasswordPolicy: ViolatedPasswordPolicySchema,
    Webhook: WebhookSchema,
    WebhookList: WebhookListSchema,
    ZipDownloadRequest: ZipDownloadRequestSchema,
  })
  .post('/v4/auth/login', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LoginRequest',
    response: {
      200: 'LoginResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'RadiusChallengeResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['auth'],
      summary: 'Authenticate user (Login)',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.13.0</h3>\n\n### Description:\nAuthenticates user and provides an authentication token (`X-Sds-Auth-Token`) that is required for the most operations.\n\n### Precondition:\nExisting user that is **NOT** locked.\n\n### Postcondition:\nUser is logged in.\n\n### Further Information:\nThe provided token is valid for **two hours**, every usage resets this period to two full hours again.  \nLogging off invalidates the token.  \n\n### Available authentication methods:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Authentication Method (`authType`) | Description |\n| :--- | :--- |\n| `basic` | Log in with credentials stored in the database <br>Formerly known as `sql`.|\n| `active_directory` | Log in with Active Directory credentials |\n| `radius` | Log in with RADIUS username, PIN and token password.<br>Token (request parameter) may be set, otherwise this parameter is ignored. If token is set, password is optional. |\n| `openid` | Please use `POST /auth/openid/login` API to login with OpenID Connect identity |\n\n</details>',
      operationId: 'login',
    },
  })
  .get('/v4/auth/openid/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.initiateOpenIdLoginQuery,
    response: {
      204: t.Void(),
      302: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['auth'],
      summary: 'Initiate OpenID Connect authentication',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.14.0</h3>\n\n### Description:\nThis is the first step of the OpenID Connect authentication.  \nThe user is send to the OpenID Connect identity provider to authenticate himself and retrieve an authorization code.\n\n### Precondition:\nNone.\n\n### Postcondition:\nUser is redirected to OpenID Connect identity provider to authenticate himself.\n\n### Further Information:\nNone.",
      operationId: 'initiateOpenIdLogin',
    },
  })
  .post('/v4/auth/openid/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.completeOpenIdLoginQuery,
    response: {
      200: 'LoginResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['auth'],
      summary: 'Complete OpenID Connect authentication',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.14.0</h3>\n\n### Description:  \nThis is the second step of the OpenID Connect authentication.  \nThe user hands over the authorization code and is logged in.\n\n### Precondition:\nExisting user with activated OpenID Connect authentication that is **NOT** locked.\n\n### Postcondition:\nUser is logged in.\n\n### Further Information:\nNone.",
      operationId: 'completeOpenIdLogin',
    },
  })
  .get('/v4/auth/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 406: t.Void() },
    detail: {
      tags: ['auth'],
      summary: 'Ping',
      description:
        '### Description:\nTest connection to DRACOON Core Service.\n\n### Precondition:\nNone.\n\n### Postcondition:\n`200 OK` with current date string is returned if successful.\n\n### Further Information:\nNone.',
      operationId: 'ping',
    },
  })
  .post('/v4/auth/recover_username', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'RecoverUserNameRequest',
    response: { 204: t.Void(), 400: 'ErrorResponse', 404: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['auth'],
      summary: 'Recover username',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.13.0</h3>\n\n### Description:  \nRequest an email with the user names of all accounts connected to the email.\n\n### Precondition:\nValid email address.\n\n### Postcondition:\nAn email is sent to the provided address, with a list of account user names connected to it.\n\n### Further Information:\nNone.\n",
      operationId: 'recoverUserName',
    },
  })
  .post('/v4/auth/reset_password', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ResetPasswordRequest',
    response: { 204: t.Void(), 400: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['auth'],
      summary: 'Request password reset',
      description:
        '### Description:  \nRequest an email with a password reset token for a certain user to reset password.\n\n### Precondition:\nRegistered user account.\n\n### Postcondition:\nProvided user receives email with password reset token.\n\n### Further Information:\nNone.',
      operationId: 'requestPasswordReset',
    },
  })
  .get('/v4/auth/reset_password/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.validateResetPasswordTokenParams,
    response: {
      200: 'ResetPasswordTokenValidateResponse',
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['auth'],
      summary: 'Validate information for password reset',
      description:
        '### Description:  \nRequest all information for a password change dialogue e.g. real name of user.\n\n### Precondition:\nUser received a password reset token.\n\n### Postcondition:\nContext information is returned.\n\n### Further Information:\nNone.',
      operationId: 'validateResetPasswordToken',
    },
  })
  .put('/v4/auth/reset_password/:token', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.resetPasswordParams,
    body: 'ResetPasswordWithTokenRequest',
    response: {
      204: t.Void(),
      400: V4Model.resetPasswordResponse400,
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['auth'],
      summary: 'Reset password',
      description:
        "### Description:  \nResets user's password.\n\n### Precondition:\nUser received a password reset token.\n\n### Postcondition:\nUser's password is reset to the provided password.\n\n### Further Information:\nForbidden characters in passwords: [`&`, `'`, `<`, `>`]",
      operationId: 'resetPassword',
    },
  })
  .get('/v4/config/info/defaults', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSystemDefaultsInfoHeaders,
    response: {
      200: 'SystemDefaults',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request default values',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nReturns a list of configurable system default values.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of configurable default settings is returned.\n\n### Further Information:\nNone.\n\n### Configurable default values:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `languageDefault` | Defines which language should be default. | `ISO 639-1 code` |\n| `downloadShareDefaultExpirationPeriod` | Default expiration period for Download Shares in _days_. | `Integer between 0 and 9999` |\n| `uploadShareDefaultExpirationPeriod` | Default expiration period for Upload Shares in _days_. | `Integer between 0 and 9999` |\n| `fileDefaultExpirationPeriod` | Default expiration period for all uploaded files in _days_. | `Integer between 0 and 9999` |\n| `nonmemberViewerDefault` | Defines if new users get the role _Non Member Viewer_ by default | `true or false` |\n\n</details>',
      operationId: 'requestSystemDefaultsInfo',
    },
  })
  .get('/v4/config/info/general', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestGeneralSettingsInfoHeaders,
    response: {
      200: 'GeneralSettingsInfo',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request general settings',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.6.0</h3>\n\n### Description:\nReturns a list of configurable general settings.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of configurable general settings is returned.\n\n### Further Information:\nNone.\n\n### Configurable general settings:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `sharePasswordSmsEnabled` | Determines whether sending of share passwords via SMS is allowed. | `true or false` |\n| `cryptoEnabled` | Determines whether client-side encryption is enabled.<br>Can only be enabled once; disabling is **NOT** possible. | `true or false` |\n| `emailNotificationButtonEnabled` | Determines whether email notification button is enabled. | `true or false` |\n| `eulaEnabled` | Determines whether EULA is enabled.<br>Each user has to confirm the EULA at first login. | `true or false` |\n| `useS3Storage` | Defines if S3 is used as storage backend.<br>Can only be enabled once; disabling is **NOT** possible. | `true or false` |\n| `s3TagsEnabled` | Determines whether S3 tags are enabled | `true or false` |\n| `homeRoomsActive` | Determines whether each AD user has a personal home room | `true or false` |\n| `homeRoomParentId` | Defines a node under which all personal home rooms are located. **NULL** if `homeRoomsActive` is `false` | `Long` |\n| `subscriptionPlan` | Subscription Plan. <br> 0 = Pro, 1 = Premium, 2 = Basic | `Integer` |\n\n</details>\n\n### Deprecated general settings:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| <del>`mediaServerEnabled`</del> | Determines whether media server is enabled.<br>Returns boolean value dependent on conjunction of `mediaServerConfigEnabled` AND `mediaServerEnabled` | `true or false` |\n| <del>`weakPasswordEnabled`</del> | Determines whether weak password is allowed.<br>Use `GET /system/config/policies/passwords` API to get configured password policies. | `true or false` |\n\n</details>',
      operationId: 'requestGeneralSettingsInfo',
    },
  })
  .get('/v4/config/info/infrastructure', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestInfrastructurePropertiesInfoHeaders,
    response: {
      200: 'InfrastructureProperties',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request infrastructure properties',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nReturns a list of read-only infrastructure properties.  \n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of infrastructure properties is returned.\n\n### Further Information:\nSource: `core-service.properties`\n\n### Read-only infrastructure properties:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `smsConfigEnabled` | Determines whether sending of share passwords via SMS is **system-wide** enabled. | `true or false` |\n| `mediaServerConfigEnabled` | Determines whether media server is **system-wide** enabled. | `true or false` |\n| `s3DefaultRegion` | Suggested S3 region | `Region name` |\n| `s3EnforceDirectUpload` | Enforce direct upload to S3 | `true or false` |\n| `isDracoonCloud` | Determines if the **DRACOON Core** is deployed in the cloud environment | `true or false` |\n| `tenantUuid` | Current tenant UUID | `UUID` |\n\n</details>\n',
      operationId: 'requestInfrastructurePropertiesInfo',
    },
  })
  .get('/v4/config/info/notifications/channels', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestNotificationChannelsInfoHeaders,
    response: {
      200: 'NotificationChannelList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request list of notification channels',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.20.0</h3>\n\n### Description:\nRetrieve a list of configured notification channels.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of notification channels is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestNotificationChannelsInfo',
    },
  })
  .get('/v4/config/info/policies/algorithms', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestAlgorithmsHeaders,
    response: {
      200: 'AlgorithmVersionInfoList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request algorithms',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:\nRetrieve a list of available algorithms used for encryption.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of available algorithms is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestAlgorithms',
    },
  })
  .get('/v4/config/info/policies/classifications', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestClassificationPoliciesConfigInfoHeaders,
    response: { 200: 'ClassificationPoliciesConfig', 401: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['config'],
      summary: 'Request classification policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.30.0</h3>\n\n### Description:\nRetrieve a list of classification policies:\n* `shareClassificationPolicies`\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of configured classification policies is returned.\n\n### Further Information:\n`classificationRequiresSharePassword`: When a node has this classification or higher, it cannot be shared without a password. If the node is an encrypted file this policy has no effect. `0` means no password will be enforced.\n",
      operationId: 'requestClassificationPoliciesConfigInfo',
    },
  })
  .get('/v4/config/info/policies/guest_users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestGuestUsersPoliciesConfigInfoHeaders,
    response: { 200: 'GuestUsersPoliciesConfig', 401: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['config'],
      summary: 'Request guest users policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.40.0</h3>\n\n### Description:\nRetrieve a list of guest users policies.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of configured guest users policies is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestGuestUsersPoliciesConfigInfo',
    },
  })
  .get('/v4/config/info/policies/passwords', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestPasswordPoliciesConfigInfoHeaders,
    response: { 200: 'PasswordPoliciesConfig', 401: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['config'],
      summary: 'Request password policies',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.14.0</h3>\n\n### Description:  \nRetrieve a list of configured password policies for all password types:  \n* `login`\n* `shares`\n* `encryption`\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of configured password policies is returned.\n\n### Further Information:\nNone.\n\n### Available password policies:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Value | Password Type |\n| :--- | :--- | :--- | :--- |\n| `mustContainCharacters` | Characters which a password must contain:<br><ul><li>`alpha` - at least one alphabetical character (`uppercase` **OR** `lowercase`)<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z<br>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`uppercase` - at least one uppercase character<pre>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`lowercase` - at least one lowercase character<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z</pre></li><li>`numeric` - at least one numeric character<pre>0 1 2 3 4 5 6 7 8 9</pre></li><li>`special` - at least one special character (letters and digits excluded)<pre>! " # $ % ( ) * + , - . / : ; = ? @ [ \\ ] ^ _ { &#124; } ~</pre></li><li>`none` - none of the above</li></ul> | <ul><li>`alpha`</li><li>`uppercase`</li><li>`lowercase`</li><li>`numeric`</li><li>`special`</li><li>`none`</li></ul> | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfCharacteristicsToEnforce` | Number of characteristics to enforce.<br>e.g. from `["uppercase", "lowercase", "numeric", "special"]`<br>all 4 character sets can be enforced; but also only 2 of them | `Integer between 0 and 4` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `minLength` | Minimum number of characters a password must contain. | `Integer between 1 and 1024` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectDictionaryWords` | Determines whether a password must **NOT** contain word(s) from a dictionary.<br>In `core-service.properties` a path to directory with dictionary files (`*.txt`) can be defined<br>cf. `policies.passwords.dictionary.directory`.<br><br>If this rule gets enabled `policies.passwords.dictionary.directory` must be defined and contain dictionary files.<br>Otherwise, the rule will not have any effect on password validation process. | `true or false` | <ul><li>`login`</li><li>`shares`</li></ul> |\n| `rejectUserInfo` | Determines whether a password must **NOT** contain user info.<br>Affects user\'s **first name**, **last name**, **email** and **user name**. | `true or false` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectKeyboardPatterns` | Determines whether a password must **NOT** contain keyboard patterns.<br>e.g. `qwertz`, `asdf` (min. 4 character pattern) | `true or false` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfArchivedPasswords` | Number of passwords to archive.<br>Value `0` means that password history is disabled. | `Integer between 0 and 10` | <ul><li>`login`</li></ul> |\n| `passwordExpiration.enabled` | Determines whether password expiration is enabled. | `true or false` | <ul><li>`login`</li></ul> |\n| `maxPasswordAge` | Maximum allowed password age (in **days**) | `positive Integer` | <ul><li>`login`</li></ul> |\n| `userLockout.enabled` | Determines whether user lockout is enabled. | `true or false` | <ul><li>`login`</li></ul> |\n| `maxNumberOfLoginFailures` | Maximum allowed number of failed login attempts. | `positive Integer` | <ul><li>`login`</li></ul> |\n| `lockoutPeriod` | Amount of **minutes** a user has to wait to make another login attempt<br>after `maxNumberOfLoginFailures` has been exceeded. | `positive Integer` | <ul><li>`login`</li></ul> |\n\n</details>',
      operationId: 'requestPasswordPoliciesConfigInfo',
    },
  })
  .get('/v4/config/info/product_packages', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestProductPackagesHeaders,
    response: {
      200: 'ProductPackageResponseList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request list of product packages',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.38.0</h3>\n\n### Description:  \nReturns a list of product packages.\n\n### Precondition:\nAuthenticated user\n\n### Postcondition:\nList of Product Packages is returned.\n\n### Further Information:\n",
      operationId: 'requestProductPackages',
    },
  })
  .get('/v4/config/info/product_packages/current', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestCurrentProductPackagesHeaders,
    response: {
      200: 'ProductPackageResponseList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request list of currently enabled product packages',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.38.0</h3>\n\n### Description:  \nReturns a list of currently enabled product packages.\n\n### Precondition:\nAuthenticated user\n\n### Postcondition:\nList of currently enabled Product Packages is returned.\n\n### Further Information:\n",
      operationId: 'requestCurrentProductPackages',
    },
  })
  .get('/v4/config/info/s3_tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestS3TagsInfoHeaders,
    response: {
      200: 'S3TagList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request list of configured S3 tags',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:\nRetrieve all configured S3 tags.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of configured S3 tags is returned.\n\n### Further Information:\nAn empty list is returned if no S3 tags are found / configured.",
      operationId: 'requestS3TagsInfo',
    },
  })
  .get('/v4/config/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSystemSettingsHeaders,
    response: {
      200: 'ConfigOptionList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Request system settings',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.6.0</h3>\n\n### Description:  \nReturns a list of configurable system settings.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read global config</span> required.\n\n### Postcondition:\nList of configurable settings is returned.\n\n### Further Information:\nCheck for every settings key new corresponding API and key below.\n\nIf `eula_active` is true, but **NOT** accepted yet, or password **MUST** be changed, only the following two values are returned:\n* `allow_system_global_weak_password`\n* `eula_active`\n\n### Configurable settings\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `branding_server_branding_id` | The branding UUID, which corresponds to _BRANDING-QUALIFIER_ in the new branding server.<br>cf. `GET /system/config/settings/branding` `BrandingConfig.brandingQualifier` | `String` |\n| `branding_portal_url` | Access URL to to the Branding Portal<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/branding` `BrandingConfig.brandingProviderUrl` | `String` |\n| `dblog` | Write logs to local database.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/eventlog` `EventlogConfig.enabled` | `true or false` |\n| `default_downloadshare_expiration_period` | Default expiration period for Download Shares in days<br>cf. `GET /system/config/settings/defaults` `SystemDefaults.downloadShareDefaultExpirationPeriod` | `Integer between 0 and 9999` |\n| `default_file_upload_expiration_date` | Default expiration period for all uploaded files in days<br>cf. `GET /system/config/settings/defaults` `SystemDefaults.fileDefaultExpirationPeriod` | `Integer between 0 and 9999` |\n| `default_language` | Define which language should be default.<br>cf. `GET /system/config/settings/defaults` `SystemDefaults.languageDefault` | cf. `GET /public/system/info` - `SystemInfo.languageDefault` |\n| `default_uploadshare_expiration_period` | Default expiration period for Upload Shares in days<br>cf. `GET /system/config/settings/defaults` `SystemDefaults.uploadShareDefaultExpirationPeriod` | `Integer between 0 and 9999` |\n| `enable_client_side_crypto` | Activation status of client-side encryption<br>Can only be enabled once; disabling is **NOT** possible.<br>cf. `GET /system/config/settings/general` `GeneralSettings.cryptoEnabled` | `true or false`<br>default: `false` |\n| `eula_active` | Each user has to confirm the EULA at first login.<br>cf. `GET /system/config/settings/general` `GeneralSettings.eulaEnabled` | `true or false` |\n| `eventlog_retention_period` | Retention period (in days) of event log entries<br>After that period, all entries are deleted.<br>cf. `GET /system/config/settings/eventlog` `EventlogConfig.retentionPeriod` | `Integer between 0 and 9999`<br>If set to `0`: no logs are deleted<br>Recommended value: `7` |\n| `ip_address_logging` | Determines whether a user\'s IP address is logged.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/eventlog` `EventlogConfig.logIpEnabled`<br>cf. `GET /system/config/settings/syslog` `SyslogConfig.logIpEnabled` | `true or false` |\n| `mailserver` | Email server to send emails.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.host` | `DNS name or IPv4 of an email server` |\n| `mailserver_authentication_necessary` | Set to `true` if the email server requires authentication.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.authenticationEnabled` | `true or false` |\n| `mailserver_password` | **Password is no longer returned.**<br>Check `mailserver_password_set` to determine whether password is set. |  |\n| `mailserver_password_set` | Indicates if a password is set for the mailserver (because `mailserver_password` is always returned empty).<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.passwordDefined` | `true or false` |\n| `mailserver_port` | Email server port<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.port` | `Valid port number` |\n| `mailserver_username` | User ame for email server<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.username` | `Username for authentication` |\n| `mailserver_use_ssl` | Email server requires SSL connection?<br>Only visible for _Config Manager_ of Provider Customer.<br>Requires `mailserver_use_starttls` to be `false`<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.username` | `true or false` |\n| `mailserver_use_starttls` | Email server requires StartTLS connection?<br>Only visible for _Config Manager_ of Provider Customer.<br>Requires `mailserver_use_ssl` to be `false`<br>cf. `GET /system/config/settings/mail_server` `MailServerConfig.starttlsEnabled` | `true or false` |\n| `syslog` | Write logs to a syslog interface.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/syslog` `SyslogConfig.enabled` | `true or false` |\n| `syslog_host` | Syslog server (IP or FQDN)<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/syslog` `SyslogConfig.host` | `DNS name or IPv4 of a syslog server` |\n| `syslog_port` | Syslog server port<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/syslog` `SyslogConfig.port` | `Valid port number` |\n| `syslog_protocol` | Protocol to connect to syslog server.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `GET /system/config/settings/syslog` `SyslogConfig.protocol` | `TCP or UDP` |\n| `enable_email_notification_button` | Enable mail notification button.<br>cf. `GET /system/config/settings/general` `GeneralSettings.emailNotificationButtonEnabled` | `true or false` |\n| `allow_share_password_sms` | Allow sending of share passwords via SMS.<br>cf. `GET /system/config/settings/general` `GeneralSettings.sharePasswordSmsEnabled` | `true or false` |\n| `globally_allow_share_password_sms` | Allow sending of share passwords via SMS **system-wide** (read-only).<br>cf. `GET /system/config/settings/infrastructure` `InfrastructureProperties.smsConfigEnabled` | `true or false` |\n| `use_s3_storage` | Defines if S3 is used as storage backend.<br>Can only be enabled once; disabling is **NOT** possible.<br>cf. `GET /system/config/settings/general` `GeneralSettings.useS3Storage` | `true or false` |\n| `s3_default_region` |Suggested S3 region (read-only)<br>cf. `GET /system/config/settings/infrastructure` `InfrastructureProperties.s3DefaultRegion` | `Region name` |\n\n</details>\n\n### Deprecated settings\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| <del>`allow_system_global_weak_password`</del> | Determines whether weak password (cf. _Password Policy_ below) is allowed.<br>cf. `GET /system/config/settings/general` `GeneralSettings.weakPasswordEnabled`<br>Use `GET /system/config/policies/passwords` API to get configured password policies. | `true or false` |\n| <del>`branding_server_customer`</del> | The UUID of the branding server customer, which corresponds to customer key in the branding server. | `String` |\n| <del>`branding_server_url`</del> | Access URL to to the Branding Server.<br>Only visible for _Config Manager_ of Provider Customer. | `String` |\n| <del>`email_from`</del> | Sender of system-generated emails<br>Only visible for _Config Manager_ of Provider Customer.<br>**Moved to branding** | `Valid email address` |\n| <del>`email_to_sales`</del> | Contact email address for customers to request more user licenses or data volume.<br>**Moved to branding** | `Valid email address` |\n| <del>`email_to_support`</del> | Support email address for users<br>**Moved to branding** | `Valid email address` |\n| <del>`file_size_js`</del> | Maximum file size (in bytes) for downloads of encrypted files with JavaScript.<br>Bigger files will require a JavaApplet. | `Integer`<br>Recommended value: `10485760` (=`10MB`) |\n| <del>`system_name`</del> | System name<br>**Moved to branding** use `product.title` | `Display name of the DRACOON` |\n\n</details>',
      operationId: 'requestSystemSettings',
    },
  })
  .put('/v4/config/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateSystemSettingsHeaders,
    body: 'ConfigOptionList',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['config'],
      summary: 'Update system settings',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.6.0</h3>\n\n### Description:\nUpdate configurable settings.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOne or more global settings gets changed.\n\n### Further Information:\nThis API is deprecated and will be removed in the future.  \nCheck for every settings key new corresponding API and key below.\n\n### Configurable settings:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `branding_server_branding_id` | The branding UUID, which corresponds to _BRANDING-QUALIFIER_ in the new branding server.<br>cf. `PUT /system/config/settings/branding` `BrandingConfig.brandingQualifier` | `String` |\n| `branding_portal_url` | Access URL to to the Branding Portal<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/branding` `BrandingConfig.brandingProviderUrl` | `String` |\n| `dblog` | Write logs to local database.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/eventlog` `EventlogConfig.enabled` | `true or false` |\n| `default_downloadshare_expiration_period` | Default expiration period for Download Shares in days<br>cf. `PUT /system/config/settings/defaults` `SystemDefaults.downloadShareDefaultExpirationPeriod` | `Integer between 0 and 9999`<br>Set `0` to disable. |\n| `default_file_upload_expiration_date` | Default expiration period for all uploaded files in days<br>cf. `PUT /system/config/settings/defaults` `SystemDefaults.fileDefaultExpirationPeriod` | `Integer between 0 and 9999`<br>Set `0` to disable. |\n| `default_language` | Define which language should be default.<br>cf. `PUT /system/config/settings/defaults` `SystemDefaults.languageDefault` | cf. `GET /public/system/info` - `SystemInfo.languageDefault` |\n| `default_uploadshare_expiration_period` | Default expiration period for Upload Shares in days<br>cf. `PUT /system/config/settings/defaults` `SystemDefaults.uploadShareDefaultExpirationPeriod` | `Integer between 0 and 9999`<br>Set `0` to disable. |\n| `enable_client_side_crypto` | Activation status of client-side encryption<br>Can only be enabled once; disabling is **NOT** possible.<br>cf. `PUT /system/config/settings/general` `GeneralSettings.cryptoEnabled` | `true or false`<br>default: `false` |\n| `eula_active` | Each user has to confirm the EULA at first login.<br>cf. `PUT /system/config/settings/general` `GeneralSettings.eulaEnabled` | `true or false` |\n| `eventlog_retention_period` | Retention period (in days) of event log entries<br>After that period, all entries are deleted.<br>cf. `PUT /system/config/settings/eventlog` `EventlogConfig.retentionPeriod` | `Integer between 0 and 9999`<br>If set to `0`: no logs are deleted<br>Recommended value: `7` |\n| `ip_address_logging` | Determines whether a user\'s IP address is logged.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/eventlog` `EventlogConfig.logIpEnabled`<br>cf. `PUT /system/config/settings/syslog` `SyslogConfig.logIpEnabled` | `true or false` |\n| `mailserver` | Email server to send emails.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.host` | `DNS name or IPv4 of an email server` |\n| `mailserver_authentication_necessary` | Set to `true` if the email server requires authentication.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.authenticationEnabled` | `true or false` |\n| `mailserver_password` | Password for email server<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.password` | `Password for authentication` |\n| `mailserver_port` | Email server port<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.port` | `Valid port number` |\n| `mailserver_username` | Username for email server<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.username` | `Username for authentication` |\n| `mailserver_use_ssl` | Email server requires SSL connection?<br>Only visible for _Config Manager_ of Provider Customer.<br>Requires `mailserver_use_starttls` to be `false`<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.username` | `true or false` |\n| `mailserver_use_starttls` | Email server requires StartTLS connection?<br>Only visible for _Config Manager_ of Provider Customer.<br>Requires `mailserver_use_ssl` to be `false`<br>cf. `PUT /system/config/settings/mail_server` `MailServerConfig.starttlsEnabled` | `true or false` |\n| `syslog` | Write logs to a syslog interface.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/syslog` `SyslogConfig.enabled` | `true or false` |\n| `syslog_host` | Syslog server (IP or FQDN)<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/syslog` `SyslogConfig.host` | `DNS name or IPv4 of a syslog server` |\n| `syslog_port` | Syslog server port<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/syslog` `SyslogConfig.port` | `Valid port number` |\n| `syslog_protocol` | Protocol to connect to syslog server.<br>Only visible for _Config Manager_ of Provider Customer.<br>cf. `PUT /system/config/settings/syslog` `SyslogConfig.protocol` | `TCP or UDP` |\n| `enable_email_notification_button` | Enable mail notification button.<br>cf. `PUT /system/config/settings/general` `GeneralSettings.emailNotificationButtonEnabled` | `true or false` |\n| `allow_share_password_sms` | Allow sending of share passwords via SMS.<br>cf. `PUT /system/config/settings/general` `GeneralSettings.sharePasswordSmsEnabled` | `true or false` |\n\n</details>\n\n### Deprecated settings:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| <del>`allow_system_global_weak_password`</del> | Determines whether weak password (cf. _Password Policy_ below) is allowed.<br>cf. `PUT /system/config/settings/general` `GeneralSettings.weakPasswordEnabled`<br>Use `PUT /system/config/policies/passwords` API to change configured password policies. | `true or false` |\n| <del>`branding_server_customer`</del> | The UUID of the branding server customer, which corresponds to customer key in the branding server. | `String` |\n| <del>`branding_server_url`</del> | Access URL to to the Branding Server.<br>Only visible for _Config Manager_ of Provider Customer. | `String` |\n| <del>`email_from`</del> | Sender of system-generated emails<br>Only visible for _Config Manager_ of Provider Customer.<br>**Moved to branding** | `Valid email address` |\n| <del>`email_to_sales`</del> | Contact email address for customers to request more user licenses or data volume.<br>**Moved to branding** | `Valid email address` |\n| <del>`email_to_support`</del> | Support email address for users<br>**Moved to branding** | `Valid email address` |\n| <del>`file_size_js`</del> | Maximum file size (in bytes) for downloads of encrypted files with JavaScript.<br>Bigger files will require a JavaApplet. | `Integer`<br>Recommended value: `10485760` (=`10MB`) |\n| <del>`system_name`</del> | System name<br>**Moved to branding** use `product.title` | `Display name of the DRACOON` |\n\n</details>',
      operationId: 'updateSystemSettings',
    },
  })
  .get('/v4/downloads/avatar/:user_id/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.downloadAvatarParams,
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void(), 406: t.Void() },
    detail: {
      tags: ['downloads'],
      summary: 'Download avatar',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nDownload avatar for given user ID and UUID.\n\n### Precondition:\nValid UUID.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nNone.",
      operationId: 'downloadAvatar',
    },
  })
  .get('/v4/downloads/zip/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.downloadZipArchiveViaTokenParams,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['downloads'],
      summary: 'Download ZIP archive',
      description:
        '### Description:\nDownload multiple files in a ZIP archive.\n\n### Precondition:\nValid download token.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nCreate a download token with `POST /nodes/zip` API.',
      operationId: 'downloadZipArchiveViaToken',
    },
  })
  .get('/v4/downloads/:token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.downloadFileViaTokenParams,
    query: V4Model.downloadFileViaTokenQuery,
    headers: V4Model.downloadFileViaTokenHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      416: t.Void(),
    },
    detail: {
      tags: ['downloads'],
      summary: 'Download file',
      description:
        '### Description:\nDownload a file.\n\n### Precondition:\nValid download token.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nRange requests are supported.',
      operationId: 'downloadFileViaToken',
    },
  })
  .head('/v4/downloads/:token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.downloadFileViaToken_1Params,
    query: V4Model.downloadFileViaToken_1Query,
    headers: V4Model.downloadFileViaToken_1Headers,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      416: t.Void(),
    },
    detail: {
      tags: ['downloads'],
      summary: 'Download file',
      description:
        '### Description:\nDownload a file.\n\n### Precondition:\nValid download token.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nRange requests are supported.',
      operationId: 'downloadFileViaToken_1',
    },
  })
  .get('/v4/eventlog/audits/node_info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestAuditNodeInfoQuery,
    headers: V4Model.requestAuditNodeInfoHeaders,
    response: {
      200: 'AuditNodeInfoResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['eventlog'],
      summary: 'Request nodes',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.31.0</h3>\n\n### Description: \nRetrieve a list of all nodes of type room under a certain parent.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read audit log</span> required.\n\n### Postcondition:\nList of rooms.\n\n### Further Information:\nFor rooms on root level, use parent_id = 0.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`nodeName:cn:searchString_1|nodeIsEncrypted:eq:true`  \nFilter by node name containing `searchString_1` **AND** node is encrypted .\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `nodeId` | Node ID filter | `eq` | Node ID equals value. | `positive Integer` |\n| `nodeName` | Node name filter | `cn, eq, sw` | Node name contains / equals / starts with value. | `search String` |\n| `nodeIsEncrypted` | Encrypted node filter | `eq` |  | `true or false` |\n\n</details>\n\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`nodeName:asc`  \nSort by `nodeName` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `nodeId` | Node ID |\n| `nodeName` | Node name |\n\n</details>\n',
      operationId: 'requestAuditNodeInfo',
    },
  })
  .get('/v4/eventlog/audits/nodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestAuditNodeUserDataQuery,
    headers: V4Model.requestAuditNodeUserDataHeaders,
    response: {
      200: V4Model.requestAuditNodeUserDataResponse200,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['eventlog'],
      summary: 'Request node assigned users with permissions',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.32.0</h3>\n\n### Description: \nRetrieve a list of all nodes of type room, and the room assignment users with permissions.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read audit log</span> required.\n\n### Postcondition:\nList of rooms and their assigned users is returned.\n\n### Further Information:\n\nOutput is limited to **500** entries.  \nFor more results please use filter criteria and the `limit` parameter.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nExcept for `userName`, `userFirstName` and  `userLastName` - these are connected via logical disjunction (**OR**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`userName:cn:searchString_1|userFirstName:cn:searchString_2|nodeId:eq:2`  \nFilter by user login containing `searchString_1` **OR** first name containing `searchString_2` **AND** node ID equals `2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `nodeId` | Node ID filter | `eq` | Node ID equals value. | `positive Integer` |\n| `nodeName` | Node name filter | `cn, eq` | Node name contains / equals value. | `search String` |\n| `nodeParentId` | Node parent ID filter | `eq` | Parent ID equals value. | `positive Integer`<br>Parent ID `0` is the root node. |\n| `userId` | User ID filter | `eq` | User ID equals value. | `positive Integer` |\n| `userName` | Username (login) filter | `cn, eq` | Username contains / equals value. | `search String` |\n| `userFirstName` | User first name filter | `cn, eq` | User first name contains / equals value. | `search String` |\n| `userLastName` | User last name filter | `cn, eq` | User last name contains / equals value. | `search String` |\n| `permissionsManage` | Filter the users that do (not) have `manage` permissions in this room | `eq` |  | `true or false` |\n| `nodeIsEncrypted` | Encrypted node filter | `eq` |  | `true or false` |\n| `nodeHasActivitiesLog` | Activities log filter | `eq` |  | `true or false` |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`nodeHasRecycleBin`</del> | Recycle bin filter<br>**Filter has no effect!** | `eq` |  | `true or false` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`nodeName:asc`  \nSort by `nodeName` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `nodeId` | Node ID |\n| `nodeName` | Node name |\n| `nodeParentId` | Node parent ID |\n| `nodeSize` | Node size |\n| `nodeQuota` | Node quota |\n\n</details>',
      operationId: 'requestAuditNodeUserData',
    },
  })
  .get('/v4/eventlog/events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestLogEventsAsJsonQuery,
    headers: V4Model.requestLogEventsAsJsonHeaders,
    response: {
      200: 'LogEventList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['eventlog'],
      summary: 'Request system events',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.3.0</h3>\n\n### Description: \nRetrieve eventlog (audit log) events.\n\n### Precondition:\nRole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Log Auditor</span> required.\n\n### Postcondition:\nList of audit log events is returned.\n\n### Further Information:\nOutput is limited to **500** entries.  \nFor more results please use filter criteria and paging (`offset` + `limit`). \n\nAllowed `Accept-Header`:\n* `Accept: application/json`\n* `Accept: text/csv`  \n\n---\n\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`time:desc`  \nSort by `time` descending (default sort option).\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `time` | Event timestamp |\n\n</details>',
      operationId: 'requestLogEventsAsJson',
    },
  })
  .get('/v4/eventlog/operations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestLogOperationsQuery,
    headers: V4Model.requestLogOperationsHeaders,
    response: {
      200: 'LogOperationList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['eventlog'],
      summary: 'Request allowed Log Operations',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.3.0</h3>\n\n### Description: \nRetrieve eventlog (audit log) operation IDs and the associated log operation description.\n\n### Precondition:\nRole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Log Auditor</span> required.\n\n### Postcondition:\nList of available log operations is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestLogOperations',
    },
  })
  .get('/v4/groups', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestGroupsQuery,
    headers: V4Model.requestGroupsHeaders,
    response: {
      200: 'GroupList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Request list of user groups',
      description:
        '### Description:  \nReturns a list of user groups.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read groups</span> required.\n\n### Postcondition: \nList of user groups is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:cn:searchString`  \nFilter by group name containing `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Group name filter | `cn` | Group name contains value. | `search String` |\n| `hasRole` | (**`NEW`**) Group role filter<br>For more information about roles check **`GET /roles`** API | `eq` | Group role equals value. | <ul><li>`CONFIG_MANAGER` - Manages global configuration</li><li>`USER_MANAGER` - Manages users</li><li>`GROUP_MANAGER` - Manages user groups</li><li>`ROOM_MANAGER` - Manages top level rooms</li><li>`LOG_AUDITOR` - Reads audit logs</li><li>`NONMEMBER_VIEWER` - Views users and groups when having room _"manage"_ permission</li></ul> |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:asc|expireAt:desc`  \nSort by `name` ascending **AND** by `expireAt` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Group name |\n| `createdAt` | Creation date |\n| `expireAt` | Expiration date |\n| `cntUsers` | Amount of users |\n\n</details>',
      operationId: 'requestGroups',
    },
  })
  .post('/v4/groups', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createGroupHeaders,
    body: 'CreateGroupRequest',
    response: {
      201: 'Group',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Create new user group',
      description:
        "### Description:\nCreate a new user group.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change groups</span> required.\n\n### Postcondition: \nA new user group is created.\n\n### Further Information:\n* If a group should **NOT** expire, leave `expireAt` empty.\n* Group names are limited to **150** characters\n* Forbidden characters in group name: [`<`, `>`]\n",
      operationId: 'createGroup',
    },
  })
  .get('/v4/groups/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestGroupParams,
    headers: V4Model.requestGroupHeaders,
    response: {
      200: 'Group',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Request user group',
      description:
        "### Description:  \nRetrieve detailed information about a user group.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read groups</span> required.\n\n### Postcondition: \nUser group is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestGroup',
    },
  })
  .put('/v4/groups/:group_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateGroupParams,
    headers: V4Model.updateGroupHeaders,
    body: 'UpdateGroupRequest',
    response: {
      200: 'Group',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: "Update user group's metadata",
      description:
        "### Description:  \nUpdate user group's metadata .\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change groups</span> required.\n\n### Postcondition: \nUser group's metadata is changed.\n\n### Further Information:\n* If a group should **NOT** expire, leave `expireAt` empty.\n* Group names are limited to **150** characters\n* **All** characters are allowed.",
      operationId: 'updateGroup',
    },
  })
  .delete('/v4/groups/:group_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeGroupParams,
    headers: V4Model.removeGroupHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Remove user group',
      description:
        "### Description:\nDelete a user group.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete groups</span> required.\n\n### Postcondition: \nUser group is deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeGroup',
    },
  })
  .get('/v4/groups/:group_id/last_admin_rooms', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestLastAdminRoomsGroupsParams,
    headers: V4Model.requestLastAdminRoomsGroupsHeaders,
    response: {
      200: 'LastAdminGroupRoomList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Request rooms where the group is defined as last admin group',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:  \nRetrieve a list of all rooms where the group is defined as last admin group.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change groups</span> required.\n\n### Postcondition: \nList of rooms is returned. \n\n### Further Information:\nAn empty list is returned if no rooms were found where the group is defined as last admin group.",
      operationId: 'requestLastAdminRoomsGroups',
    },
  })
  .get('/v4/groups/:group_id/roles', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestGroupRolesParams,
    headers: V4Model.requestGroupRolesHeaders,
    response: {
      200: 'RoleList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Request list of roles assigned to the group',
      description:
        "### Description:  \nRetrieve a list of all roles granted to a group.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read groups</span> required.\n\n### Postcondition: \nList of granted roles is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestGroupRoles',
    },
  })
  .get('/v4/groups/:group_id/rooms', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestGroupRoomsParams,
    query: V4Model.requestGroupRoomsQuery,
    headers: V4Model.requestGroupRoomsHeaders,
    response: {
      200: 'RoomTreeDataList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Request rooms granted to the group or / and rooms that can be granted',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.10.0</h3>\n\n### Description:  \nRetrieves a list of rooms granted to the group and / or that can be granted.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read groups</span> required.\n\n### Postcondition: \nList of rooms is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isGranted:eq:false|name:cn:searchString`  \nGet all rooms where the group is **NOT** granted **AND** whose name is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Room name filter | `cn` | Room name contains value. | `search String` |\n| `isGranted` | Filter rooms which the group is (not) granted | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n| `effectivePerm` | Filter rooms with DIRECT or DIRECT **AND** EFFECTIVE permissions<ul><li>`false`: DIRECT permissions</li><li>`true`:  DIRECT **AND** EFFECTIVE permissions</li></ul>DIRECT means: e.g. room administrator grants `read` permissions to group of users **directly** on desired room.<br>EFFECTIVE means: e.g. group of users gets `read` permissions on desired room through **inheritance**. | `eq` |  | `true or false`<br>default: `true` |\n\n</details>',
      operationId: 'requestGroupRooms',
    },
  })
  .get('/v4/groups/:group_id/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestGroupMembersParams,
    query: V4Model.requestGroupMembersQuery,
    headers: V4Model.requestGroupMembersHeaders,
    response: {
      200: 'GroupUserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Request group member users or / and users who can become a member',
      description:
        '### Description:  \nRetrieve a list of group member users or / and users who can become a member.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read groups</span> required.\n\n### Postcondition: \nList of users is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isMember:eq:false|user:cn:searchString`  \nGet all users that are **NOT** in this group **AND** whose (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `user` | User filter | `cn` | User contains value (`firstName` **OR** `lastName` **OR** `email` **OR** `username`). | `search String` |\n| `isMember` | Filter group members | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`displayName`</del> | User display name filter (use `user` filter) | `cn` | User display name contains value (`firstName` **OR** `lastName` **OR** `email`). | `search String` |\n\n</details>',
      operationId: 'requestGroupMembers',
    },
  })
  .post('/v4/groups/:group_id/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.addGroupMembersParams,
    headers: V4Model.addGroupMembersHeaders,
    body: 'ChangeGroupMembersRequest',
    response: {
      200: 'Group',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Add group members',
      description:
        "### Description:\nAdd members to a group.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change groups</span> required.\n\n### Postcondition: \nNew members are added to the group.\n\n### Further Information:\nBatch function.  \nThe newly provided members will be added to the existing ones.",
      operationId: 'addGroupMembers',
    },
  })
  .delete('/v4/groups/:group_id/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeGroupMembersParams,
    headers: V4Model.removeGroupMembersHeaders,
    body: 'ChangeGroupMembersRequest',
    response: {
      200: 'Group',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['groups'],
      summary: 'Remove group members',
      description:
        "### Description:  \nRemove group members.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change groups</span> required.\n\n### Postcondition: \nProvided users are removed from the user group.\n\n### Further Information:\nBatch function.  \nThe provided users are removed from the user group. Maximum number of users to remove in one request is 200.",
      operationId: 'removeGroupMembers',
    },
  })
  .get('/v4/internal/tenant/subscription_plan', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.internalRequestSubscriptionPlanHeaders,
    response: { 200: 'SubscriptionPlanResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['internal'],
      summary: 'Request subscription plan',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.36.0</h3>\n\n### Description:\nGet the subscription plan id of the current tenant\n\n### Precondition:\nValid `X-SDS-Service-Token` Header\n\n### Postcondition:\nReturns SubscriptionPlanResponse model that includes subscription plan id.\n\n### Further Information:\nNone.\n",
      operationId: 'internalRequestSubscriptionPlan',
    },
  })
  .put('/v4/internal/tenant/subscription_plan', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.internalSetSubscriptionPlanHeaders,
    body: 'SubscriptionPlanRequest',
    response: { 200: 'SubscriptionPlanResponse', 400: 'ErrorResponse', 401: 'ErrorResponse' },
    detail: {
      tags: ['internal'],
      summary: 'Set subscription plan',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.36.0</h3>\n\n### Description: \nChange the subscription plan id of the current tenant\n\n### Precondition:\nValid `X-SDS-Service-Token` Header\n\n### Postcondition:\nThe subscription plan of the current tenant is set to the given value.  \nReturns SubscriptionPlanResponse model that includes subscription plan id.\n\n### Further Information:\nNone.\n",
      operationId: 'internalSetSubscriptionPlan',
    },
  })
  .get('/v4/nodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestNodesQuery,
    headers: V4Model.requestNodesHeaders,
    response: {
      200: 'NodeList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of nodes',
      description:
        '### Description:  \nProvides a hierarchical list of file system nodes (rooms, folders or files) of a given parent that are accessible by the current user.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of nodes is returned.\n\n### Further Information:\n`EncryptionInfo` is **NOT** provided.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`type:eq:room:folder|perm:eq:read`  \nGet nodes where type equals (`room` **OR** `folder`) **AND** user has `read` permissions.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `type` | Node type filter | `eq` | Node type equals value.<br>Multiple values are allowed and will be connected via logical disjunction (**OR**).<br>e.g. `type:eq:room:folder` | <ul><li>`room`</li><li>`folder`</li><li>`file`</li></ul> |\n| `perm` | Permission filter | `eq` | Permission equals value.<br>Multiple values are allowed and will be connected via logical disjunction (**OR**).<br>e.g. `perm:eq:read:create:delete` | <ul><li>`manage`</li><li>`read`</li><li>`change`</li><li>`create`</li><li>`delete`</li><li>`manageDownloadShare`</li><li>`manageUploadShare`</li><li>`canReadRecycleBin`</li><li>`canRestoreRecycleBin`</li><li>`canDeleteRecycleBin`</li></ul> |\n| `childPerm` | Same as `perm`, but less restrictive (applies to child nodes only).<br>Child nodes of the parent node which do not meet the filter condition<br>are **NOT** returned. | `eq` | cf. `perm` | cf. `perm` |\n| `name` | Node name filter | `cn, eq` | Node name contains / equals value. | `search String` |\n| `encrypted` | Node encryption status filter | `eq` |  | `true or false` |\n| `branchVersion` | Node branch version filter | `ge, le` | Branch version is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `branchVersion:ge:1423280937404`&#124;`branchVersion:le:1523280937404` | `version number` |\n| `timestampCreation` | Creation timestamp filter | `ge, le` | Creation timestamp is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `timestampCreation:ge:2016-12-31T23:00:00.123`&#124;<br>`timestampCreation:le:2018-01-01T11:00:00.540` | `Date (yyyy-MM-dd)` |\n| `timestampModification` | Modification timestamp filter | `ge, le` | Modification timestamp is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `timestampModification:ge:2016-12-31T23:00:00.123`&#124;<br>`timestampModification:le:2018-01-01T11:00:00.540` | `Date (yyyy-MM-dd)` |\n| `referenceId`           | Reference ID filter               | `eq` | Reference ID equals value.   | `Integer ` |\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.  \nNodes are sorted by type first, then by sent sort string.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:desc|fileType:asc`  \nSort by `name` descending **AND** `fileType` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Node name |\n| `createdAt` | Creation date |\n| `createdBy` | Creator first name, last name |\n| `updatedAt` | Last modification date |\n| `updatedBy` | Last modifier first name, last name |\n| `fileType` | File type (extension) |\n| `classification` | Classification ID:<ul><li>1 - public</li><li>2 - internal</li><li>3 - confidential</li><li>4 - strictly confidential</li></ul> |\n| `size` | Node size |\n| `cntDeletedVersions` | Number of deleted versions of this file / folder (**NOT** recursive; for files and folders only) |\n| `timestampCreation` | Creation timestamp |\n| `timestampModification` | Modification timestamp |\n\n</details>\n\n### Deprecated sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| <del>`cntChildren`</del> | Number of direct children (**NOT** recursive; for rooms and folders only) |\n\n</details>',
      operationId: 'requestNodes',
    },
  })
  .delete('/v4/nodes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.removeNodesHeaders,
    body: 'DeleteNodesRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Remove nodes',
      description:
        "### Description:\nDelete nodes (room, folder or file).\n\n### Precondition:\nAuthenticated user with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete</span> permissions on supplied nodes (for folders or files) or on superordinated node (for rooms).\n\n### Postcondition:\nNodes are deleted.\n\n### Further Information:\nNodes **MUST** be in same parent.",
      operationId: 'removeNodes',
    },
  })
  .put('/v4/nodes/comments/:comment_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateNodeCommentParams,
    headers: V4Model.updateNodeCommentHeaders,
    body: 'ChangeNodeCommentRequest',
    response: {
      200: 'Comment',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Edit node comment',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:\nEdit the text of an existing comment for a specific node.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions on the node and is the creator of the comment.\n\n### Postcondition:\nComments text gets changed.\n\n### Further Information:\nMaximum allowed text length: **65535** characters.",
      operationId: 'updateNodeComment',
    },
  })
  .delete('/v4/nodes/comments/:comment_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeNodeCommentParams,
    headers: V4Model.removeNodeCommentHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Remove node comment',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:\nDelete an existing comment for a specific node.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions on the node and is the creator of the comment **OR** <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span> in auth parent room.\n\n### Postcondition:\nComment is deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeNodeComment',
    },
  })
  .delete('/v4/nodes/deleted_nodes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.removeDeletedNodesHeaders,
    body: 'DeleteDeletedNodesRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Remove nodes from recycle bin',
      description:
        "### Description:\nPermanently remove a list of nodes from the recycle bin.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete recycle bin</span> permissions in parent room.\n\n### Postcondition:\nAll provided nodes are removed.\n\n### Further Information:\nThe removal of deleted nodes from the recycle bin is irreversible.",
      operationId: 'removeDeletedNodes',
    },
  })
  .post('/v4/nodes/deleted_nodes/actions/restore', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.restoreNodesHeaders,
    body: 'RestoreDeletedNodesRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Restore deleted nodes',
      description:
        "### Description:  \nRestore a list of deleted nodes.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; create</span> permissions in parent room and <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; restore recycle bin</span> permissions.\n\n### Postcondition:\nThe selected files are moved from the recycle bin to the chosen productive container.\n\n### Further Information:\nIf no parent ID is provided, the node is restored to its previous location.  \nThe default resolution strategy is `autorename` that adds numbers to the file name until the conflict is solved.  \nIf an existing file is overwritten, it is moved to the recycle bin instead of the restored one.\n\nDownload share id (if exists) gets changed if:\n- node with the same name exists in the target container\n- `resolutionStrategy` is `overwrite`\n- `keepShareLinks` is `true`",
      operationId: 'restoreNodes',
    },
  })
  .get('/v4/nodes/deleted_nodes/:deleted_node_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestDeletedNodeParams,
    headers: V4Model.requestDeletedNodeHeaders,
    response: {
      200: 'DeletedNode',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request deleted node',
      description:
        "### Description:  \nGet metadata of a deleted node.\n\n### Precondition:\nUser can access parent room and has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read recycle bin</span> permissions.\n\n### Postcondition:\nRequested deleted node is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestDeletedNode',
    },
  })
  .put('/v4/nodes/favorites', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateFavoritesHeaders,
    body: 'UpdateFavoritesBulkRequest',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['nodes'],
      summary: 'Mark or unmark a list of nodes (room, folder or file) as favorite',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.25.0</h3>\n\n### Description:  \nMarks or unmarks a list of nodes (room, folder or file) as favorite.\n\n### Precondition:\nAuthenticated user is allowed to <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128065; see</span> the node (i.e. `isBrowsable = true`).\n\n### Postcondition:\nNodes gets marked as favorite.\n\n### Further Information:\nMaximum number of nodes is 200.",
      operationId: 'updateFavorites',
    },
  })
  .put('/v4/nodes/files', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateFilesHeaders,
    body: 'UpdateFilesBulkRequest',
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      409: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['nodes'],
      summary: 'Updates a list of  file’s metadata',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.25.0</h3>\n\n### Description:  \nUpdates a list of file’s metadata.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change</span> permissions in parent room.\n\n### Postcondition:\nFile's metadata is changed.\n\n### Further Information:\nMaximum number of files is 200\n",
      operationId: 'updateFiles',
    },
  })
  .post('/v4/nodes/files/keys', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.setUserFileKeysHeaders,
    body: 'UserFileKeySetBatchRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Set file keys for a list of users and files',
      description:
        "### Description:  \nSets symmetric file keys for several users and files.\n\n### Precondition:\nUser has file keys for the files.  \nOnly settable by users that own one of the following permissions: <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span>\n\n### Postcondition:\nStores new file keys for other users.\n\n### Further Information:\nOnly users with copies of the file key (encrypted with their public keys) can access a certain file.  \nThis endpoint is used for the distribution of file keys amongst an authorized user base.  \nUser can set file key for himself.  \nThe users who already have a file key are ignored and keep the distributed file key\n",
      operationId: 'setUserFileKeys',
    },
  })
  .post('/v4/nodes/files/uploads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createFileUploadChannelHeaders,
    body: 'CreateFileUploadRequest',
    response: {
      201: 'CreateFileUploadResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      504: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Create new file upload channel',
      description:
        "### Description:\nThis endpoint creates a new upload channel which is the first step in any file upload workflow.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; create</span> permissions in the parent container (room or folder).\n\n### Postcondition:\nA new upload channel for a file is created.  \nIts ID and an upload token are returned.\n\n### Further Information:\nThe upload ID is used for uploads with `X-Sds-Auth-Token` header, the upload token can be used for uploads without authentication header.\n\nPlease provide the size of the intended upload so that the quota can be checked in advanced and no data is transferred unnecessarily.\n\nNotes are limited to **255** characters.\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'createFileUploadChannel',
    },
  })
  .get('/v4/nodes/files/uploads/:upload_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUploadStatusFilesParams,
    headers: V4Model.requestUploadStatusFilesHeaders,
    response: {
      200: 'S3FileUploadStatus',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request status of S3 file upload',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.15.0</h3>\n\n### Description:\nRequest status of a S3 file upload.\n\n### Precondition:\nAn upload channel has been created and user has to be the creator of the upload channel.\n\n### Postcondition:\nStatus of S3 multipart upload request is returned.\n\n### Further Information:\nNone.\n\n### Possible errors:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Http Status | Error Code | Description |\n| :--- | :--- | :--- |\n| `400 Bad Request` | `-80000` | Mandatory fields cannot be empty |\n| `400 Bad Request` | `-80001` | Invalid positive number |\n| `400 Bad Request` | `-80002` | Invalid number |\n| `400 Bad Request` | `-40001` | (Target) room is not encrypted |\n| `400 Bad Request` | `-40755` | Bad file name |\n| `400 Bad Request` | `-40763` | File key must be set for an upload into encrypted room |\n| `400 Bad Request` | `-50506` | Exceeds the number of files for this Upload Share |\n| `403 Forbidden` |  | Access denied |\n| `404 Not Found` | `-20501` | Upload not found |\n| `404 Not Found` | `-40000` | Container not found |\n| `404 Not Found` | `-41000` | Node not found |\n| `404 Not Found` | `-70501` | User not found |\n| `409 Conflict` | `-40010` | Container cannot be overwritten |\n| `409 Conflict` |  | File cannot be overwritten |\n| `500 Internal Server Error` |  | System Error |\n| `502 Bad Gateway` |  | S3 Error |\n| `502 Insufficient Storage` | `-50504` | Exceeds the quota for this Upload Share |\n| `502 Insufficient Storage` | `-40200` | Exceeds the free node quota in room |\n| `502 Insufficient Storage` | `-90200` | Exceeds the free customer quota |\n| `502 Insufficient Storage` | `-90201` | Exceeds the free customer physical disk space |\n\n</details>',
      operationId: 'requestUploadStatusFiles',
    },
  })
  .put('/v4/nodes/files/uploads/:upload_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.completeFileUploadParams,
    headers: V4Model.completeFileUploadHeaders,
    body: 'CompleteUploadRequest',
    response: {
      201: 'Node',
      202: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Complete file upload',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.9.0</h3>\n\n### Use `uploads` API\n\n### Description:\nFinishes an upload and closes the corresponding upload channel.\n\n### Precondition:\nAn upload channel has been created and data has been transmitted.\n\n### Postcondition:\nThe upload is finished and the temporary file is moved to the productive environment.\n\n### Further Information:\nThe provided file name might be changed in accordance with the resolution strategy:  \n* **autorename**: changes the file name and adds a number to avoid conflicts.\n* **overwrite**: deletes any old file with the same file name.\n* **fail**: returns an error; in this case, another `PUT` request with a different file name may be sent.\n\nPlease ensure that all chunks have been transferred correctly before finishing the upload.  \nDownload share id (if exists) gets changed if:\n- node with the same name exists in the target container\n- `resolutionStrategy` is `overwrite`\n- `keepShareLinks` is `true`\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `",
      operationId: 'completeFileUpload',
    },
  })
  .post('/v4/nodes/files/uploads/:upload_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.uploadFileAsMultipartParams,
    headers: V4Model.uploadFileAsMultipartHeaders,
    body: V4Model.uploadFileAsMultipartBody,
    response: {
      201: 'ChunkUploadResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Upload file',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.9.0</h3>\n\n### Use `uploads` API\n\n### Description:  \nUploads a file or parts of it in an active upload channel.\n\n### Precondition:\nAn upload channel has been created.\n\n### Postcondition:\nA file or parts of it are uploaded to a temporary location.\n\n### Further Information:\nThis endpoints supports chunked upload.  \n\nFollowing `Content-Types` are supported by this API:\n* `multipart/form-data`\n* provided `Content-Type`   \n\nFor both file upload types set the correct `Content-Type` header and body.  \n\n### Examples:  \n\n* `multipart/form-data`\n```\nPOST /api/v4/nodes/files/uploads/{upload_id} HTTP/1.1\n\nHeader:\n...\nContent-Type: multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW\n...\n\nBody:\n------WebKitFormBoundary7MA4YWxkTrZu0gW\nContent-Disposition: form-data; name="file"; filename="file.txt"\nContent-Type: text/plain\n\nContent of file.txt\n------WebKitFormBoundary7MA4YWxkTrZu0gW--\n```\n\n* any other `Content-Type`  \n```\nPOST /api/v4/nodes/files/uploads/{upload_id}  HTTP/1.1\n\nHeader:\n...\nContent-Type: { ... }\n...\n\nBody:\nraw content\n```',
      operationId: 'uploadFileAsMultipart',
    },
  })
  .delete('/v4/nodes/files/uploads/:upload_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.cancelFileUploadParams,
    headers: V4Model.cancelFileUploadHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      504: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Cancel file upload',
      description:
        '### Description:\nCancel a (S3) file upload and destroy the upload channel.\n\n### Precondition:\nAn upload channel has been created and user has to be the creator of the upload channel.\n\n### Postcondition:\nThe upload channel is removed and all temporary uploaded data is purged.\n\n### Further Information:\nIt is recommended to notify the API about cancelled uploads if possible.',
      operationId: 'cancelFileUpload',
    },
  })
  .put('/v4/nodes/files/uploads/:upload_id/s3', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.completeS3FileUploadParams,
    headers: V4Model.completeS3FileUploadHeaders,
    body: 'CompleteS3FileUploadRequest',
    response: {
      202: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
      504: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Complete S3 file upload',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.15.0</h3>\n\n### Description:\nFinishes a S3 file upload and closes the corresponding upload channel.\n\n### Precondition:\nAn upload channel has been created, data has been transmitted and user has to be the creator of the upload channel\n\n### Postcondition:\nUpload channel is closed. S3 multipart upload request is completed.\n\n### Further Information:\nDownload share id (if exists) gets changed if:\n- node with the same name exists in the target container\n- `resolutionStrategy` is `overwrite`\n- `keepShareLinks` is `true`",
      operationId: 'completeS3FileUpload',
    },
  })
  .post('/v4/nodes/files/uploads/:upload_id/s3_urls', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.generatePresignedUrlsFilesParams,
    headers: V4Model.generatePresignedUrlsFilesHeaders,
    body: 'GeneratePresignedUrlsRequest',
    response: {
      201: 'PresignedUrlList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      504: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Generate presigned URLs for S3 file upload',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.15.0</h3>\n\n### Description:\nGenerate presigned URLs for S3 file upload.\n\n### Precondition:\nAn upload channel has been created and user has to be the creator of the upload channel.\n\n### Postcondition:\nList of presigned URLs is returned.\n\n### Further Information:\nThe size for each part must be >= 5 MB, except for the last part.  \nThe part number of the first part in S3 is 1 (not 0).  \nUse HTTP method `PUT` for uploading bytes via presigned URL.",
      operationId: 'generatePresignedUrlsFiles',
    },
  })
  .get('/v4/nodes/files/versions/:reference_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestFileVersionListParams,
    query: V4Model.requestFileVersionListQuery,
    headers: V4Model.requestFileVersionListHeaders,
    response: { 200: 'FileVersionList', 401: 'ErrorResponse', 412: 'ErrorResponse' },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of file versions',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:  \nRequest a list of file versions. Both nodes and deleted nodes are included, depending on the user's permissions.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read/read recycle bin</span> permissions in parent room.\n\n### Postcondition:\nList of file versions is returned.\n\n### Further Information:\nMaximum number of file versions is 500. The list is sorted by ID DESC.\n",
      operationId: 'requestFileVersionList',
    },
  })
  .put('/v4/nodes/files/:file_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateFileParams,
    headers: V4Model.updateFileHeaders,
    body: 'UpdateFileRequest',
    response: {
      200: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Updates a file’s metadata',
      description:
        "### Description:\nUpdates a list of file’s metadata.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change</span> permissions in parent room.\n\n### Postcondition:\nFile's metadata is changed.\n\n\n",
      operationId: 'updateFile',
    },
  })
  .get('/v4/nodes/files/:file_id/data_room_file_key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomRescueKeyParams,
    query: V4Model.requestRoomRescueKeyQuery,
    headers: V4Model.requestRoomRescueKeyHeaders,
    response: {
      200: 'FileKey',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request room rescue key',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.24.0</h3>\n\n### Description:  \nReturns the file key for the room emergency password / rescue key of a certain file (if available).\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in parent room.\n\n### Postcondition:\nFile key is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestRoomRescueKey',
    },
  })
  .get('/v4/nodes/files/:file_id/data_space_file_key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestSystemRescueKeyParams,
    query: V4Model.requestSystemRescueKeyQuery,
    headers: V4Model.requestSystemRescueKeyHeaders,
    response: {
      200: 'FileKey',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request system rescue key',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.24.0</h3>\n\n### Description:  \nReturns the file key for the system emergency password / rescue key of a certain file (if available).\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in parent room.\n\n### Postcondition:\nFile key is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestSystemRescueKey',
    },
  })
  .post('/v4/nodes/files/:file_id/downloads', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.generateDownloadUrlParams,
    headers: V4Model.generateDownloadUrlHeaders,
    response: {
      200: 'DownloadTokenGenerateResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Generate download URL',
      description:
        "### Description:\nCreate a download URL to retrieve a file without `X-Sds-Auth-Token` Header.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in parent room.\n\n### Postcondition:\nDownload token is generated and returned.\n\n### Further Information:\nThe token is necessary to access `downloads` ressources.",
      operationId: 'generateDownloadUrl',
    },
  })
  .get('/v4/nodes/files/:file_id/user_file_key', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUserFileKeyParams,
    query: V4Model.requestUserFileKeyQuery,
    headers: V4Model.requestUserFileKeyHeaders,
    response: {
      200: 'FileKey',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: "Request user's file key",
      description:
        "### Description:  \nReturns the file key for the current user (if available).\n\n### Precondition:\nUser with one of the following permissions in parent room: <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span>\n\n### Postcondition:\nFile key is returned.\n\n### Further Information:\nThe symmetric file key is encrypted with the user's public key.  \nFile keys are generated with the workflow _\"Generate file keys\"_ that starts at `GET /nodes/missingFileKeys`.",
      operationId: 'requestUserFileKey',
    },
  })
  .post('/v4/nodes/folders', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createFolderHeaders,
    body: 'CreateFolderRequest',
    response: {
      201: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Create new folder',
      description:
        "### Description:\nCreate a new folder.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; create</span> permissions in current room.\n\n### Postcondition:\nNew folder is created.\n\n### Further Information:\nFolders **CANNOT** be created on top level (without parent element).  \nNotes are limited to **255** characters.\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'createFolder',
    },
  })
  .put('/v4/nodes/folders/:folder_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateFolderParams,
    headers: V4Model.updateFolderHeaders,
    body: 'UpdateFolderRequest',
    response: {
      200: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Updates folder’s metadata',
      description:
        "### Description:  \nUpdates folder’s metadata.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change</span> permissions in parent room.\n\n### Postcondition:\nFolder's metadata is changed.\n\n### Further Information:\nNotes are limited to **255** characters.\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'updateFolder',
    },
  })
  .get('/v4/nodes/missingFileKeys', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestMissingFileKeysQuery,
    headers: V4Model.requestMissingFileKeysHeaders,
    response: {
      200: 'MissingKeysResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: "Request files without user's file key",
      description:
        "### Description:  \nRequests a list of missing file keys that may be generated by the current user.  \n\n### Precondition:\nUser has a key pair.  \nOnly returns users that owns one of the following permissions: <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span>\n\n### Postcondition:\nNone.\n\n### Further Information:\nClients **SHOULD** regularly request missing file keys to provide access to files for other users.  \nThe returned list is ordered by priority (emergency passwords / rescue keys are returned first).\nThere is an enforced limit of **100** items per request.\nA total value greater than limit signals that there are more entries but does not necessarily reflect the precise\nnumber of total items.\n",
      operationId: 'requestMissingFileKeys',
    },
  })
  .post('/v4/nodes/rooms', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createRoomHeaders,
    body: 'CreateRoomRequest',
    response: {
      201: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Create new room',
      description:
        "### Description:\nCreates a new room at the provided parent node.  \nCreation of top level rooms provided.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span> permissions in the parent room.\n\n### Postcondition:\nA new room is created.\n\n### Further Information:  \nRooms may only have other rooms as parent.  \nRooms on top level do **NOT** have any parent.  \nRooms may have rooms as children on n hierarchy levels.  \nIf permission inheritance is disabled, there **MUST** be at least one admin user / group (with neither the group nor the user having an expiration date).\n\nNotes are limited to **255** characters.\n\nProvided (or default) classification is taken from room when file gets uploaded without any classification.\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `",
      operationId: 'createRoom',
    },
  })
  .get('/v4/nodes/rooms/pending', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestPendingAssignmentsQuery,
    headers: V4Model.requestPendingAssignmentsHeaders,
    response: {
      200: 'PendingAssignmentList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request user-room assignments per group',
      description:
        '### Description:  \nRequests a list of user-room assignments by groups that have **NOT** been approved yet  \nThese can have the state:\n* **WAITING**  \n* **DENIED**  \n* **ACCEPTED**  \n\n**ACCEPTED** assignments are already removed from the list.\n\n### Precondition:\nNone.\n\n### Postcondition:\nList of user-room assignments is returned.\n\n### Further Information:\nRoom administrators **SHOULD** regularly request pending assingments to provide access to rooms for other users.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`state:eq:WAITING`  \nFilter assignments by state `WAITING`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `userId` | User ID filter | `eq` | User ID equals value. | `positive Integer` |\n| `groupId` | Group ID filter | `eq` | Group ID equals value. | `positive Integer` |\n| `roomId` | Room ID filter | `eq` | Room ID equals value. | `positive Integer` |\n| `state` | Assignment state | `eq` | Assignment state equals value. | `WAITING or DENIED` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`userId:desc|state:asc`  \nSort by `userId` descending **AND** `state` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `userId` | User ID |\n| `groupId` | Group ID |\n| `roomId` | Room ID |\n| `state` | State |\n\n</details>',
      operationId: 'requestPendingAssignments',
    },
  })
  .put('/v4/nodes/rooms/pending', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.changePendingAssignmentsHeaders,
    body: 'PendingAssignmentsRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Handle user-room assignments per group',
      description:
        '### Description:  \nHandles a list of user-room assignments by groups that have **NOT** been approved yet  \n**WAITING** or **DENIED** assignments can be **ACCEPTED**.\n\n### Precondition:\nNone.\n\n### Postcondition:\nUser-room assignment is approved and the user gets access to the group.\n\n### Further Information:\nRoom administrators should **SHOULD** handle pending assignments to provide access to rooms for other users.',
      operationId: 'changePendingAssignments',
    },
  })
  .put('/v4/nodes/rooms/:room_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateRoomParams,
    headers: V4Model.updateRoomHeaders,
    body: 'UpdateRoomRequest',
    response: {
      200: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Updates room’s metadata',
      description:
        "### Description:  \nUpdates room’s metadata.\n\n### Precondition:\nUser is a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span> at superordinated level.\n\n### Postcondition:\nRoom's metadata is changed.\n\n### Further Information:\nNotes are limited to **255** characters.\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `",
      operationId: 'updateRoom',
    },
  })
  .put('/v4/nodes/rooms/:room_id/config', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.configureRoomParams,
    headers: V4Model.configureRoomHeaders,
    body: 'ConfigRoomRequest',
    response: {
      200: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Configure room',
      description:
        "### Description:\nConfigure a room.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nRoom's configuration is changed.\n\n### Further Information:\nProvided (or default) classification is taken from room when file gets uploaded without any classification.  \n\nTo set `adminIds` or `adminGroupIds` the `inheritPermissions` value has to be `false`. Otherwise use:\n* `PUT /nodes/rooms/{room_id}/groups`\n* `PUT /nodes/rooms/{room_id}/users `  \n\nAPIs.",
      operationId: 'configureRoom',
    },
  })
  .put('/v4/nodes/rooms/:room_id/encrypt', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.encryptRoomParams,
    headers: V4Model.encryptRoomHeaders,
    body: 'EncryptRoomRequest',
    response: {
      200: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Encrypt room',
      description:
        "### Description:  \nActivates the client-side encryption for a room.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nEncryption of room is activated.\n\n### Further Information:\nOnly empty rooms at the top level may be encrypted.  \nThis endpoint may also be used to disable encryption of an empty room.",
      operationId: 'encryptRoom',
    },
  })
  .get('/v4/nodes/rooms/:room_id/events', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomActivitiesLogAsJsonParams,
    query: V4Model.requestRoomActivitiesLogAsJsonQuery,
    headers: V4Model.requestRoomActivitiesLogAsJsonHeaders,
    response: {
      200: 'LogEventList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request events of a room',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.3.0</h3>\n\n### Description:\nRetrieve syslog (audit log) events related to a room.\n\n### Precondition:\nRequires <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read</span> permissions on that room.\n\n### Postcondition:\nList of events is returned.\n\n### Further Information:\nOutput may be limited to a certain number of entries.  \nPlease use filter criteria and paging.\n\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`time:desc`  \nSort by `time` descending (default sort option).\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `time` | Event timestamp |\n\n</details>',
      operationId: 'requestRoomActivitiesLogAsJson',
    },
  })
  .get('/v4/nodes/rooms/:room_id/groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomGroupsParams,
    query: V4Model.requestRoomGroupsQuery,
    headers: V4Model.requestRoomGroupsHeaders,
    response: {
      200: 'RoomGroupList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request room granted group(s) or / and group(s) that can be granted',
      description:
        '### Description:  \nRetrieve a list of groups that are and / or can be granted to the room.\n\n### Precondition:\nAny permissions on target room.\n\n### Postcondition:\nList of groups is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isGranted:eq:false|name:cn:searchString`  \nGet all groups that are **NOT** granted to this room **AND** whose name is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Group name filter | `cn` | Group name contains value. | `search String` |\n| `groupId` | Group ID filter | `eq` | Group ID equals value. | `positive Integer` |\n| `isGranted` | Filter the groups that have (no) access to this room.<br>**This filter is only available for room administrators.**<br>**Other users can only look for groups in their rooms, so this filter is `true` and **CANNOT** be overridden.** | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n| `permissionsManage` | Filter the groups that do (not) have `manage` permissions in this room. | `eq` |  | `true or false` |\n| `effectivePerm` | Filter groups with DIRECT or DIRECT **AND** EFFECTIVE permissions<ul><li>`false`: DIRECT permissions</li><li>`true`: DIRECT **AND** EFFECTIVE permissions</li></ul>DIRECT means: e.g. room administrator grants `read` permissions to group of users **directly** on desired room.<br>EFFECTIVE means: e.g. group of users gets `read` permissions on desired room through **inheritance**. | `eq` |  | `true or false`<br>default: `false` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:desc`  \nSort by `name` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Group name |\n\n</details>',
      operationId: 'requestRoomGroups',
    },
  })
  .put('/v4/nodes/rooms/:room_id/groups', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateRoomGroupsParams,
    headers: V4Model.updateRoomGroupsHeaders,
    body: 'RoomGroupsAddBatchRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Add or change room granted group(s)',
      description:
        "### Description:\nAll existing group permissions will be overwritten.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>. To add new members, the user needs the right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; non-members add</span>, which is included in any role.\n\n### Postcondition:\nGroup's permissions are changed.\n\n### Further Information:\nBatch function.  \n",
      operationId: 'updateRoomGroups',
    },
  })
  .delete('/v4/nodes/rooms/:room_id/groups', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.revokeRoomGroupsParams,
    headers: V4Model.revokeRoomGroupsHeaders,
    body: 'RoomGroupsDeleteBatchRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Revoke granted group(s) from room',
      description:
        "### Description:  \nRevoke granted groups from room.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nGroup's permissions are revoked.\n\n### Further Information:\nBatch function.  ",
      operationId: 'revokeRoomGroups',
    },
  })
  .put('/v4/nodes/rooms/:room_id/guest_users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.addRoomGuestUsersParams,
    headers: V4Model.addRoomGuestUsersHeaders,
    body: 'RoomGuestUserAddRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Add guest users to a room',
      description:
        "### Description:\nAdd guest users to a room\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>. To add new members, the user needs the right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; non-members add</span>, which is included in any role.\n<span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Guest User Policy</span> needs to be enabled.\n\n\n### Postcondition:\nNew or existing Guest-Users now have guest-permissions for this room\n\n### Further Information:\nBatch function.",
      operationId: 'addRoomGuestUsers',
    },
  })
  .get('/v4/nodes/rooms/:room_id/keypair', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomRescueKeyPairParams,
    query: V4Model.requestRoomRescueKeyPairQuery,
    headers: V4Model.requestRoomRescueKeyPairHeaders,
    response: {
      200: 'UserKeyPairContainer',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request room rescue key',
      description:
        "### Description:  \nRetrieve the room rescue key pair.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in that room.\n\n### Postcondition:\nKey pair is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestRoomRescueKeyPair',
    },
  })
  .post('/v4/nodes/rooms/:room_id/keypair', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.setRoomRescueKeyPairParams,
    headers: V4Model.setRoomRescueKeyPairHeaders,
    body: 'UserKeyPairContainer',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: "Set room's rescue key pair",
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nSet room rescue key pair.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nKey pair is set.\n\n### Further Information:\nRoom rescue key pair can be used to upgrade algorithm.",
      operationId: 'setRoomRescueKeyPair',
    },
  })
  .delete('/v4/nodes/rooms/:room_id/keypair', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeRoomRescueKeyPairParams,
    query: V4Model.removeRoomRescueKeyPairQuery,
    headers: V4Model.removeRoomRescueKeyPairHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: "Remove rooms's rescue key pair",
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nDelete room rescue key pair.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nKey pair is removed (cf. further information below).\n\n### Further Information:\nPlease set a new room rescue key pair first and re-encrypt file keys with it.  \nIf no version is set, deleted key pair with lowest preference value.  \nAlthough, `version` **SHOULD** be set.\n",
      operationId: 'removeRoomRescueKeyPair',
    },
  })
  .get('/v4/nodes/rooms/:room_id/keypairs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomRescueKeyPairsParams,
    headers: V4Model.requestRoomRescueKeyPairsHeaders,
    response: {
      200: V4Model.requestRoomRescueKeyPairsResponse200,
      204: V4Model.requestRoomRescueKeyPairsResponse204,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request all room rescue key pairs',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nRetrieve all room rescue key pairs to allow migrating room-rescue-key-encrypted file keys.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in that room.\n\n### Postcondition:\nList of key pairs is returned.\n\n### Further Information:\nIn the case of an algorithm migration to a room rescue key pair, one should create the new key pair before deleting the old one. This allows re-encrypting file keys with the new key pair, using the old one.\n\nThis API allows to retrieve both key pairs, in contrast to `GET /nodes/rooms/{room_id}/keypair`, which only delivers the preferred one.\n",
      operationId: 'requestRoomRescueKeyPairs',
    },
  })
  .post('/v4/nodes/rooms/:room_id/keypairs', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.createAndPreserveRoomRescueKeyPairParams,
    headers: V4Model.createAndPreserveRoomRescueKeyPairHeaders,
    body: 'CreateKeyPairRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Create key pair and preserve copy of old private key',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nCreate room rescue key pair and preserve copy of old private key.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nRoom rescue key pair is created.  \nCopy of old private key is preserved.\n\n### Further Information:\nYou can submit your old private key, encrypted with your current password.  \nThis allows migrating file keys encrypted with your old key pair to the new one.",
      operationId: 'createAndPreserveRoomRescueKeyPair',
    },
  })
  .get('/v4/nodes/rooms/:room_id/policies', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomPoliciesParams,
    headers: V4Model.requestRoomPoliciesHeaders,
    response: {
      200: 'RoomPolicies',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request Room Policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.32.0</h3>\n\n### Description:  \nRetrieve the room policies:\n* `defaultExpirationPeriod`\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in that room.\n\n### Postcondition:\nRoom Policies returned.\n\n### Further Information:\n`defaultExpirationPeriod`: Default policy room expiration period in seconds.\nAll existing and future files in a room will have their expiration date set to this period after their respective upload.\nExisting files can be set to expire earlier afterwards.\n`0` means no default expiration policy will be enforced. \n\n\n",
      operationId: 'requestRoomPolicies',
    },
  })
  .put('/v4/nodes/rooms/:room_id/policies', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.setRoomPoliciesParams,
    headers: V4Model.setRoomPoliciesHeaders,
    body: 'RoomPoliciesRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Set room policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.32.0</h3>\n\n### Description:  \nRetrieve the room policies:\n* `defaultExpirationPeriod`\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nRoom policy is set.\n\n### Further Information:\n`defaultExpirationPeriod`: Default policy room expiration period in seconds.\nAll existing and future files in a room will have their expiration date set to this period after their respective upload.\nExisting files can be set to expire earlier afterwards.\n`0` means no default expiration policy will be enforced. This removes all expiration dates from existing files.",
      operationId: 'setRoomPolicies',
    },
  })
  .get('/v4/nodes/rooms/:room_id/s3_tags', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomS3TagsParams,
    headers: V4Model.requestRoomS3TagsHeaders,
    response: {
      200: 'S3TagList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of all assigned S3 tags to the room',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nRetrieve a list of S3 tags assigned to a room.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nList of assigned S3 tags is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestRoomS3Tags',
    },
  })
  .post('/v4/nodes/rooms/:room_id/s3_tags', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.setRoomS3TagsParams,
    headers: V4Model.setRoomS3TagsHeaders,
    body: 'S3TagIds',
    response: {
      201: 'S3TagList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Set S3 tags for a room',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nSet S3 tags to a room.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nProvided S3 tags are assigned to a room.\n\n### Further Information:\nEvery request overrides current S3 tags.  \nMandatory S3 tag IDs **MUST** be sent.",
      operationId: 'setRoomS3Tags',
    },
  })
  .get('/v4/nodes/rooms/:room_id/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoomUsersParams,
    query: V4Model.requestRoomUsersQuery,
    headers: V4Model.requestRoomUsersHeaders,
    response: {
      200: 'RoomUserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request room granted user(s) or / and user(s) that can be granted',
      description:
        '### Description:  \nRetrieve a list of users that are and / or can be granted to the room.\n\n### Precondition:\nAny permissions on target room.\n\n### Postcondition:\nNone.\n\n### Further Information:\nList of users is returned.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n> `permissionsManage:eq:true|user:cn:searchString`  \nGet all users that have `manage` permissions to this room **AND** whose (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `user` | User filter | `cn` | User contains value (`firstName` **OR** `lastName` **OR** `email` **OR** `username`). | `search String` |\n| `userId` | User ID filter | `eq` | User ID equals value. | `positive Integer` |\n| `isGranted` | Filter the users that have (no) access to this room.<br>**This filter is only available for room administrators.**<br>**Other users can only look for users in their rooms, so this filter is `true` and **CANNOT** be overridden.** | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n| `permissionsManage` | Filter the users that do (not) have `manage` permissions in this room. | `eq` |  | `true or false` |\n| `effectivePerm` | Filter users with DIRECT or DIRECT **AND** EFFECTIVE permissions<ul><li>`false`: DIRECT permissions</li><li>`true`: DIRECT **AND** EFFECTIVE permissions</li><li>`any`: DIRECT **AND** EFFECTIVE **AND** OVER GROUP permissions</li></ul>DIRECT means: e.g. room administrator grants `read` permissions to group of users **directly** on desired room.<br>EFFECTIVE means: e.g. group of users gets `read` permissions on desired room through **inheritance**.<br>OVER GROUP means: e.g. user gets `read` permissions on desired room through **group membership**. | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `false` |\n| `hasRole` | User role filter<br>For more Roles information please call `GET /roles API` | `eq`, `neq` | User role  equals value. | <ul><li>`CONFIG_MANAGER` - Manage global configs</li><li>`USER_MANAGER` - Manage Users</li><li>`GROUP_MANAGER` - Manage User-Groups</li><li>`ROOM_MANAGER` - Manage top level Data Rooms</li><li>`LOG_AUDITOR` - Read logs</li><li>`NONMEMBER_VIEWER` - View users and groups when having room manage permission</li><li>`USER` - Regular User role</li><li>`GUEST_USER` - Guest User role</li></ul> |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`displayName`</del> | User display name filter (use `user` filter) | `cn` | User display name contains value (`firstName` **OR** `lastName` **OR** `email`). | `search String` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`user:desc`  \nSort by `user` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| **`user`** | User - sort by `firstName`, `lastName`, `username`, `email` (in this order) |\n\n</details>',
      operationId: 'requestRoomUsers',
    },
  })
  .put('/v4/nodes/rooms/:room_id/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateRoomUsersParams,
    headers: V4Model.updateRoomUsersHeaders,
    body: 'RoomUsersAddBatchRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Add or change room granted user(s)',
      description:
        "### Description:\nAll existing user permissions will be overwritten.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>. To add new members, the user needs the right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; non-members add</span>, which is included in any role.\n\n### Postcondition:\nUser's permissions are changed.\n\n### Further Information:\nBatch function.",
      operationId: 'updateRoomUsers',
    },
  })
  .delete('/v4/nodes/rooms/:room_id/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.revokeRoomUsersParams,
    headers: V4Model.revokeRoomUsersHeaders,
    body: 'RoomUsersDeleteBatchRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Revoke granted user(s) from room',
      description:
        "### Description:  \nRevoke granted users from room.\n\n### Precondition:\nUser needs to be a <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nUser's permissions are revoked.\n\n### Further Information:\nBatch function.  ",
      operationId: 'revokeRoomUsers',
    },
  })
  .get('/v4/nodes/rooms/:room_id/webhooks', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestListOfWebhooksForRoomParams,
    query: V4Model.requestListOfWebhooksForRoomQuery,
    headers: V4Model.requestListOfWebhooksForRoomHeaders,
    response: {
      200: 'RoomWebhookList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of webhooks that are assigned or can be assigned to this room',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a list of webhooks for the room scope with their assignment status.\n\n### Precondition:\nUser needs to be a <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nList of webhooks is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isAssigned:eq:true`  \nGet a list of assigned webhooks to the room.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| **`isAssigned`** | Assigned/unassigned webhooks filter | `eq` |  | `true or false` |\n\n</details>',
      operationId: 'requestListOfWebhooksForRoom',
    },
  })
  .put('/v4/nodes/rooms/:room_id/webhooks', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.handleRoomWebhookAssignmentsParams,
    headers: V4Model.handleRoomWebhookAssignmentsHeaders,
    body: 'UpdateRoomWebhookRequest',
    response: {
      200: 'RoomWebhookList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Assign or unassign webhooks to room',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nHandle room webhook assignments.\n\n### Precondition:\nUser needs to be a <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Room Administrator</span>.\n\n### Postcondition:\nList of webhooks is returned.\n\n### Further Information:\nNone.\n\n### Available event types:\n\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Scope |\n| :--- | :--- | :--- |\n| **`downloadshare.created`** | Triggered when a new download share is created in affected room | Node Webhook |\n| **`downloadshare.deleted`** | Triggered when a download share is deleted in affected room | Node Webhook |\n| **`downloadshare.used`** | Triggered when a download share is utilized in affected room | Node Webhook |\n| **`uploadshare.created`** | Triggered when a new upload share is created in affected room | Node Webhook |\n| **`uploadshare.deleted`** | Triggered when a upload share is deleted in affected room | Node Webhook |\n| **`uploadshare.used`** | Triggered when a new file is uploaded via the upload share in affected room | Node Webhook |\n| **`file.created`** | Triggered when a new file is uploaded in affected room | Node Webhook |\n| **`folder.created`** | Triggered when a new folder is created in affected room | Node Webhook |\n| **`room.created`** | Triggered when a new room is created (in affected room) | Node Webhook |\n| **`file.deleted`** | Triggered when a file is deleted in affected room | Node Webhook |\n| **`folder.deleted`** | Triggered when a folder is deleted in affected room | Node Webhook |\n| **`room.deleted`** | Triggered when a room is deleted in affected room | Node Webhook |\n\n</details>',
      operationId: 'handleRoomWebhookAssignments',
    },
  })
  .get('/v4/nodes/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.searchNodesQuery,
    headers: V4Model.searchNodesHeaders,
    response: {
      200: 'NodeList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Search nodes',
      description:
        '### Description:  \nProvides a flat list of file system nodes (rooms, folders or files) of a given parent that are accessible by the current user.\n\n### Precondition:\nAuthenticated user is allowed to <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128065; see</span> nodes (i.e. `isBrowsable = true`).\n\n### Postcondition:\nList of nodes is returned.\n\n### Further Information:  \nOutput is limited to **500** entries.  \nFor more results please use filter criteria and paging (`offset` + `limit`).  \n`EncryptionInfo` is **NOT** provided.  \nWildcard character is the asterisk character: `*`\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`type:eq:file|createdAt:ge:2015-01-01`  \nGet nodes where type equals `file` **AND** file creation date is **>=** `2015-01-01`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME`            | Filter Description                | `OPERATOR` | Operator Description                                                                                                                                                                                                                                                                | `VALUE` |\n|:------------------------|:----------------------------------| :--- |:------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------| :--- |\n| `type`                  | Node type filter                  | `eq` | Node type equals value.<br>Multiple values are allowed and will be connected via logical disjunction (**OR**).<br>e.g. `type:eq:room:folder`                                                                                                                                        | <ul><li>`room`</li><li>`folder`</li><li>`file`</li></ul> |\n| `fileType`              | File type filter (file extension) | `cn, eq` | File type contains / equals value.                                                                                                                                                                                                                                                  | `search String` |\n| `classification`        | Classification filter             | `eq` | Classification equals value.                                                                                                                                                                                                                                                        | <ul><li>`1` - public</li><li>`2` - internal</li><li>`3` - confidential</li><li>`4` - strictly confidential</li></ul> |\n| `createdBy`             | Creator login filter              | `cn, eq` | Creator login contains / equals value (`firstName` **OR** `lastName` **OR** `email` **OR** `username`).                                                                                                                                                                             | `search String` |\n| `createdById`           | Creator ID filter                 | `eq` | Creator ID equals value.                                                                                                                                                                                                                                                            | `positive Integer  or -1 for external user` |\n| `createdAt`             | Creation date filter              | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01`                                                                | `Date (yyyy-MM-dd)` |\n| `updatedBy`             | Last modifier login filter        | `cn, eq` | Last modifier login contains / equals value (`firstName` **OR** `lastName` **OR** `email` **OR** `username`).                                                                                                                                                                       | `search String` |\n| `updatedById`           | Last modifier ID filter           | `eq` | Modifier ID equals value.                                                                                                                                                                                                                                                           | `positive Integer or -1 for external user` |\n| `updatedAt`             | Last modification date filter     | `ge, le` | Last modification date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `updatedAt:ge:2016-12-31`&#124;`updatedAt:le:2018-01-01`                                                       | `Date (yyyy-MM-dd)` |\n| `expireAt`              | Expiration date filter            | `ge, le` | Expiration date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `expireAt:ge:2016-12-31`&#124;`expireAt:le:2018-01-01`                                                                | `Date (yyyy-MM-dd)` |\n| `size`                  | Node size filter                  | `ge, le` | Node size is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `size:ge:5`&#124;`size:le:10`                                                                                               | `size in bytes` |\n| `isFavorite`            | Favorite filter                   | `eq` |                                                                                                                                                                                                                                                                                     | `true or false` |\n| `branchVersion`         | Node branch version filter        | `ge, le` | Branch version is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `branchVersion:ge:1423280937404`&#124;`branchVersion:le:1523280937404`                                                 | `version number` |\n| `parentPath`            | Parent path                       | `cn, eq` | Parent path contains / equals  value.                                                                                                                                                                                                                                               | `search String` |\n| `timestampCreation`     | Creation timestamp filter         | `ge, le` | Creation timestamp is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `timestampCreation:ge:2016-12-31T23:00:00.123`&#124;<br>`timestampCreation:le:2018-01-01T11:00:00.540`             | `Date (yyyy-MM-dd)` |\n| `timestampModification` | Modification timestamp filter     | `ge, le` | Modification timestamp is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `timestampModification:ge:2016-12-31T23:00:00.123`&#124;<br>`timestampModification:le:2018-01-01T11:00:00.540` | `Date (yyyy-MM-dd)` |\n| `referenceId`           | Reference ID filter               | `eq` | Reference ID equals value.                                                                                                                                                                                                                                                          | `Integer ` |\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:desc|size:asc`  \nSort by `name` descending **AND** `size` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Node name |\n| `createdAt` | Creation date |\n| `createdBy` | Creator first name, last name |\n| `updatedAt` | Last modification date |\n| `updatedBy` | Last modifier first name, last name |\n| `fileType` | File type (extension) |\n| `classification` | Classification ID:<ul><li>1 - public</li><li>2 - internal</li><li>3 - confidential</li><li>4 - strictly confidential</li></ul> |\n| `size` | Node size |\n| `cntDeletedVersions` | Number of deleted versions of this file / folder (**NOT** recursive; for files and folders only) |\n| `type` | Node type (room, folder, file) |\n| `parentPath` | Parent path |\n| `timestampCreation` | Creation timestamp |\n| `timestampModification` | Modification timestamp |\n\n</details>\n\n### Deprecated sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| <del>`cntChildren`</del> | Number of direct children (**NOT** recursive; for rooms and folders only) |\n\n</details>',
      operationId: 'searchNodes',
    },
  })
  .post('/v4/nodes/zip', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.generateDownloadUrlForZipArchiveHeaders,
    body: 'ZipDownloadRequest',
    response: {
      200: 'DownloadTokenGenerateResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Generate download URL for ZIP download',
      description:
        "### Description:  \nCreate a download URL to retrieve several files in one ZIP archive.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in parent room.\n\n### Postcondition:\nDownload URL is generated and returned.\n\n### Further Information:\nThe token is necessary to access `downloads` resources.  \nZIP download is only available for files and folders.",
      operationId: 'generateDownloadUrlForZipArchive',
    },
  })
  .post('/v4/nodes/zip/download', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.downloadZipArchiveHeaders,
    body: 'ZipDownloadRequest',
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['nodes'],
      summary: 'Download files / folders as ZIP archive',
      description:
        "### Description:  \nDownload multiple files in a ZIP archive.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in auth parent room.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nNone.",
      operationId: 'downloadZipArchive',
    },
  })
  .get('/v4/nodes/:node_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestNodeParams,
    headers: V4Model.requestNodeHeaders,
    response: {
      200: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request node',
      description:
        "### Description:  \nGet node (room, folder or file).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in auth parent room.\n\n### Postcondition:\nRequested node is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestNode',
    },
  })
  .delete('/v4/nodes/:node_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeNodeParams,
    headers: V4Model.removeNodeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Remove node',
      description:
        "### Description:\nDelete node (room, folder or file).\n\n### Precondition:\nAuthenticated user with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete</span> permissions on supplied nodes (for folders or files) or on superordinated node (for rooms).\n\n### Postcondition:\nNode gets deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeNode',
    },
  })
  .get('/v4/nodes/:node_id/comments', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestNodeCommentsParams,
    query: V4Model.requestNodeCommentsQuery,
    headers: V4Model.requestNodeCommentsHeaders,
    response: {
      200: 'CommentList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of node comments',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:\nGet comments for a specific node.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions on the node.\n\n### Postcondition:\nList with comments (sorted by `createdAt` timestamp) is returned.\n\n### Further Information:\nAn empty list is returned if no comments were found.  \nOutput is limited to **500** entries.  \nFor more results please use filter criteria and paging (`offset` + `limit`). \n",
      operationId: 'requestNodeComments',
    },
  })
  .post('/v4/nodes/:node_id/comments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.createNodeCommentParams,
    headers: V4Model.createNodeCommentHeaders,
    body: 'CreateNodeCommentRequest',
    response: {
      201: 'Comment',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Create node comment',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:\nCreate a comment for a specific node.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions on the node.\n\n### Postcondition:\nComment is created.\n\n### Further Information:\nMaximum allowed text length: **65535** characters.",
      operationId: 'createNodeComment',
    },
  })
  .post('/v4/nodes/:node_id/copy_to', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.copyNodesParams,
    headers: V4Model.copyNodesHeaders,
    body: 'CopyNodesRequest',
    response: {
      201: 'Node',
      204: V4Model.copyNodesResponse204,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Copy node(s)',
      description:
        "### Description:\nCopies nodes (folder, file) to another parent.\n\n### Precondition:\nAuthenticated user with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> permissions in the source parent and <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; create</span> permissions in the target parent node.\n\n### Postcondition:\nNodes are copied to target parent.\n\n### Further Information:\nNodes **MUST** be in same source parent.  \n**Rooms **CANNOT** be copied.**\n\nDownload share id (if exists) gets changed if:\n- node with the same name exists in the target container\n- `resolutionStrategy` is `overwrite`\n- `keepShareLinks` is `true`\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'copyNodes',
    },
  })
  .get('/v4/nodes/:node_id/deleted_nodes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestDeletedNodesSummaryParams,
    query: V4Model.requestDeletedNodesSummaryQuery,
    headers: V4Model.requestDeletedNodesSummaryHeaders,
    response: {
      200: 'DeletedNodeSummaryList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of deleted nodes',
      description:
        '### Description:  \nRetrieve a list of deleted nodes in a recycle bin.\n\n### Precondition:\nUser can access parent room and has <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read recycle bin</span> permissions.\n\n### Postcondition:\nList of deleted nodes is returned.\n\n### Further Information:\nOnly room IDs are accepted as parent ID since only rooms may have a recycle bin.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`type:eq:file:folder|name:cn:searchString_1|parentPath:cn:searchString_2`  \nGet deleted nodes where type equals (`file` **OR** `folder`) **AND** deleted node name containing `searchString_1` **AND** deleted node parent path containing `searchString 2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `type` | Node type filter | `eq` | Node type equals value(s).<br>Multiple values are allowed and will be connected via logical disjunction (**OR**).<br>e.g. `type:eq:folder:file` | <ul><li>`folder`</li><li>`file`</li></ul> |\n| `name` | Node name filter | `cn` | Node name contains value. | `search String` |\n| `parentPath` | Parent path filter | `cn` | Parent path contains value. | `search String` |\n| `timestampCreation` | Creation timestamp filter | `ge, le` | Creation timestamp is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `timestampCreation:ge:2016-12-31`&#124;<br>`timestampCreation:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `timestampModification` | Modification timestamp filter | `ge, le` | Modification timestamp is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `timestampModification:ge:2016-12-31T23:00:00.123`&#124;<br>`timestampModification:le:2018-01-01T11:00:00.540` | `Date (yyyy-MM-dd)` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.  \nNodes are sorted by type first, then by sent sort string.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:desc|timestampCreation:asc`  \nSort by `name` descending **AND** `timestampCreation` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Node name |\n| `cntVersions` | Number of deleted versions of this file |\n| `firstDeletedAt` | First deleted version |\n| `lastDeletedAt` | Last deleted version |\n| `parentPath` | Parent path of deleted node |\n| `timestampCreation` | Creation timestamp |\n| `timestampModification` | Modification timestamp |\n\n</details>',
      operationId: 'requestDeletedNodesSummary',
    },
  })
  .delete('/v4/nodes/:node_id/deleted_nodes', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.emptyDeletedNodesParams,
    headers: V4Model.emptyDeletedNodesHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Empty recycle bin',
      description:
        "### Description:  \nEmpty a recycle bin.\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete recycle bin</span> permissions in parent room.\n\n### Postcondition:\nAll files in the recycle bin are permanently removed.\n\n### Further Information:\nActually removes the previously deleted files from the system.  \n**This action is irreversible.**",
      operationId: 'emptyDeletedNodes',
    },
  })
  .get('/v4/nodes/:node_id/deleted_nodes/versions', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestDeletedNodeVersionsParams,
    query: V4Model.requestDeletedNodeVersionsQuery,
    headers: V4Model.requestDeletedNodeVersionsHeaders,
    response: {
      200: 'DeletedNodeVersionsList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request deleted versions of nodes',
      description:
        '### Description:  \nRetrieve all deleted versions of a node.\n\n### Precondition:\nUser can access parent room and has <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read recycle bin</span> permissions.\n\n### Postcondition:\nList of deleted versions of a node is returned.\n\n### Further Information:\nThe node is identified by three parameters:\n* parent ID\n* name\n* type (file, folder).\n\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`expireAt:desc|size:asc`  \nSort by `expireAt` descending **AND** `size` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `expireAt` | Expiration date |\n| `accessedAt` | Last access date |\n| `size` | Node size |\n| `classification` | Classification ID:<ul><li>1 - public</li><li>2 - internal</li><li>3 - confidential</li><li>4 - strictly confidential</li></ul> |\n| `createdAt` | Creation date |\n| `createdBy` | Creator first name, last name |\n| `updatedAt` | Last modification date |\n| `updatedBy` | Last modifier first name, last name |\n| `deletedAt` | Deleted date |\n| `deletedBy` | Deleter first name, last name |\n\n</details>',
      operationId: 'requestDeletedNodeVersions',
    },
  })
  .post('/v4/nodes/:node_id/favorite', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.addFavoriteParams,
    headers: V4Model.addFavoriteHeaders,
    response: {
      201: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Mark a node (room, folder or file) as favorite',
      description:
        "### Description:  \nMarks a node (room, folder or file) as favorite.\n\n### Precondition:\nAuthenticated user is allowed to <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128065; see</span> the node (i.e. `isBrowsable = true`).\n\n### Postcondition:\nA node gets marked as favorite.\n\n### Further Information:\nNone.",
      operationId: 'addFavorite',
    },
  })
  .delete('/v4/nodes/:node_id/favorite', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeFavoriteParams,
    headers: V4Model.removeFavoriteHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Unmark a node (room, folder or file) as favorite',
      description:
        "### Description:\nUnmarks a node (room, folder or file) as favorite.\n\n### Precondition:\nAuthenticated user is allowed to <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128065; see</span> the node (i.e. `isBrowsable = true`).\n\n### Postcondition:\nA node gets unmarked as favorite.\n\n### Further Information:\nNone.",
      operationId: 'removeFavorite',
    },
  })
  .post('/v4/nodes/:node_id/move_to', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.moveNodesParams,
    headers: V4Model.moveNodesHeaders,
    body: 'MoveNodesRequest',
    response: {
      200: 'Node',
      204: V4Model.moveNodesResponse204,
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Move node(s)',
      description:
        "### Description:  \nMoves nodes (folder, file) to another parent.\n\n### Precondition:\nAuthenticated user with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span> and <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete</span> permissions in the source parent and <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; create</span> permissions in the target parent node.\n\n### Postcondition:\nNodes are moved to target parent.\n\n### Further Information:\nNodes **MUST** be in same source parent.  \n**Rooms **CANNOT** be moved.**\n\nDownload share id (if exists) gets changed if:\n- node with the same name exists in the target container\n- `resolutionStrategy` is `overwrite`\n- `keepShareLinks` is `true`\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'moveNodes',
    },
  })
  .get('/v4/nodes/:node_id/parents', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestNodeParentsParams,
    headers: V4Model.requestNodeParentsHeaders,
    response: {
      200: 'NodeParentList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['nodes'],
      summary: 'Request list of parent nodes',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:  \nRequests a list of node ancestors, sorted from root node to the node's direct parent node.\n\n### Precondition:\nUser is allowed to browse through the node tree until the requested node.\n\n### Postcondition:\nList of parent nodes is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestNodeParents',
    },
  })
  .get('/v4/provisioning/customers', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestCustomersQuery,
    headers: V4Model.requestCustomersHeaders,
    response: {
      200: 'CustomerList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Request list of customers',
      description:
        '### Description:  \nReceive a list of customers.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.\n\n### Postcondition:\nList of customers is returned.\n\n### Further Information:\nThis list returns a maximum of **1000** entries.  \n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`trialDaysLeft:le:10|userMax:le:100`  \nGet all customers with `10` trial days left **AND** user maximum **<=** `100`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `id` | Customer ID filter | `eq` | Customer ID equals value. | `positive Integer` |\n| `companyName` | Company name filter | `cn` | Company name contains value. | `search String` |\n| `customerContractType` | Customer contract type filter | `eq` | Customer contract type equals value. | <ul><li>`demo`</li><li>`free`</li><li>`pay`</li></ul> |\n| `trialDaysLeft` | Left trial days filter | `ge, le` | Left trial days are greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `trialDaysLeft:ge:5`&#124;`trialDaysLeft:le:10` |\n| `providerCustomerId` | Provider Customer ID filter | `cn, eq` | Provider Customer ID contains / equals value. | `search String` |\n| `quotaMax` | Maximum quota filter | `ge, le` | Maximum quota is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `quotaMax:ge:1024`&#124;`quotaMax:le:1073741824` | `positive Integer` |\n| `quotaUsed` | Used quota filter | `ge, le` | Used quota is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `quotaUsed:ge:1024`&#124;`quotaUsed:le:1073741824` | `positive Integer` |\n| `userMax` | User maximum filter | `ge, le` | User maxiumum is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `userMax:ge:10`&#124;`userMax:le:100` | `positive Integer` |\n| `userUsed` | Number of registered users filter | `ge, le` | Number of registered users is is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `userUsed:ge:10`&#124;`userUsed:le:100` | `positive Integer` |\n| `isLocked` | Lock status filter | `eq` |  | `true or false` |\n| `createdAt` | Creation date filter | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `updatedAt` | Last modification date filter | `ge, le` | Last modification date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `updatedAt:ge:2016-12-31`&#124;`updatedAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `lastLoginAt` | Last login date filter | `ge, le` | Last login date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `lastLoginAt:ge:2016-12-31`&#124;`lastLoginAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `userLogin` | User login filter | `eq` | User login name equals value.<br>Search user all logins e.g. `basic`, `active_directory`, `radius`. | `search String` |\n| `attributeKey` | Customer attribute key filter | `eq`, `nex` | Customer attribute key equals value / Customer attribute does **NOT** exist at customer | `search String` |\n| `attributeValue` | Customer attribute value filter | `eq` | Customer attribute value equals value. | `search String` |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`activationCode`</del> | Activation code filter | `cn, eq` | Activation code contains / equals value. | `search String` |\n| <del>`lockStatus`</del> | Lock status filter | `eq` |  | <ul><li>`0` - unlocked</li><li>`1` - locked</li></ul> |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`companyName:desc|userUsed:asc`  \nSort by `companyName` descending **AND** `userUsed` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `companyName` | Company name |\n| `customerContractType` | Customer contract type |\n| `trialDaysLeft` | Number of remaining trial days (demo customers) |\n| `providerCustomerId` | Provider Customer ID |\n| `quotaMax` | Maximum quota |\n| `quotaUsed` | Currently used quota |\n| `userMax` | Maximum user number |\n| `userUsed` | Number of registered users |\n| `isLocked` | Lock status of customer |\n| `createdAt` | Creation date |\n| `updatedAt` | Last modification date |\n| `lastLoginAt` | Last login date of any user of this customer |\n\n</details>\n\n### Deprecated sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| <del>`lockStatus`</del> | Lock status of customer |\n\n</details>',
      operationId: 'requestCustomers',
    },
  })
  .post('/v4/provisioning/customers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createCustomerHeaders,
    body: 'NewCustomerRequest',
    response: {
      201: 'NewCustomerResponse',
      400: V4Model.createCustomerResponse400,
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Create customer',
      description:
        '### Description:\nCreate a new customer.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.  \n\n### Postcondition:\nA new customer is created.\n\n### Further Information:\nIf no company name is set, first letter of the first name separated by dot followed by last name of the first administrator is used (e.g. `J.Doe`).  \nMax quota has to be at least `1 MB` (= `1.048.576 B`).\n\nIf `basic` authentication is enabled, the first administrator will get `basic` authentication by default.  \nTo create a first administrator without `basic` authentication it **MUST** be disabled explicitly.  \n\nForbidden characters in passwords: [`&`, `\'`, `<`, `>`]\n\n### Authentication Method Options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Authentication Method | Option Key | Option Value |\n| :--- | :--- | :--- |\n| `basic` / `sql` | `username` | Unique user identifier |\n| `active_directory` | `ad_config_id` (optional) | Active Directory configuration ID |\n|  | `username` | Active Directory username according to authentication setting `userFilter` |\n| `radius` | `username` | RADIUS username |\n| `openid` | `openid_config_id` (optional) | OpenID Connect configuration ID |\n|  | `username` | OpenID Connect username according to authentication setting `mappingClaim` |\n\n</details>\n',
      operationId: 'createCustomer',
    },
  })
  .get('/v4/provisioning/customers/:customer_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestCustomerParams,
    query: V4Model.requestCustomerQuery,
    headers: V4Model.requestCustomerHeaders,
    response: {
      200: 'Customer',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Get customer',
      description:
        '### Description:  \nReceive details of a selected customer.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.\n\n### Postcondition:\nCustomer details are returned.\n\n### Further Information:\nNone.',
      operationId: 'requestCustomer',
    },
  })
  .put('/v4/provisioning/customers/:customer_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateCustomerParams,
    headers: V4Model.updateCustomerHeaders,
    body: 'UpdateCustomerRequest',
    response: {
      200: 'UpdateCustomerResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Update customer',
      description:
        '### Description:  \nChange selected attributes of a customer.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.\n\n### Postcondition:\nSelected attributes of customer are updated.\n\n### Further Information:\nNone.',
      operationId: 'updateCustomer',
    },
  })
  .delete('/v4/provisioning/customers/:customer_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeCustomerParams,
    headers: V4Model.removeCustomerHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Remove customer',
      description:
        '### Description:\nDelete a customer.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.\n\n### Postcondition:\nCustomer is deleted.\n\n### Further Information:\nNone.',
      operationId: 'removeCustomer',
    },
  })
  .get(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: V4Model.requestCustomerAttributesParams,
      query: V4Model.requestCustomerAttributesQuery,
      headers: V4Model.requestCustomerAttributesHeaders,
      response: {
        200: 'AttributesResponse',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        406: 'ErrorResponse',
      },
      detail: {
        tags: ['provisioning'],
        summary: 'Request customer attributes',
        description:
          '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.4.0</h3>\n\n### Description:  \nRetrieve a list of customer attributes.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.  \nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read all customers</span> required.\n\n### Postcondition:\nList of attributes is returned.\n\n### Further Information:\n\n### Filtering:\nFilters are case insensitive.  \nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`key:cn:searchString_1|value:cn:searchString_2`  \nFilter by attribute key contains `searchString_1` **AND** attribute value contains `searchString_2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `key` | Customer attribute key filter | `cn, eq, sw` | Attribute key contains / equals / starts with value. | `search String` |\n| `value` | Customer attribute value filter | `cn, eq, sw` | Attribute value contains / equals / starts with value. | `search String` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`key:asc|value:desc`  \nSort by `key` ascending **AND** by `value` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `key` | Customer attribute key |\n| `value` | Customer attribute value |\n\n</details>',
        operationId: 'requestCustomerAttributes',
      },
    },
  )
  .put(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V4Model.updateCustomerAttributesParams,
      headers: V4Model.updateCustomerAttributesHeaders,
      body: 'CustomerAttributes',
      response: {
        200: 'Customer',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        406: 'ErrorResponse',
      },
      detail: {
        tags: ['provisioning'],
        summary: 'Add or edit customer attributes',
        description:
          "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.4.0</h3>\n\n### Description:  \nAdd or edit custom customer attributes.\n<br/><br/><span style=\"font-weight: bold; color: red;\"> &#128679; **Warning: Please note that the response with HTTP status code 200 (OK) is deprecated and will be replaced with HTTP status code 204 (No content)!**</span><br/>\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> required.\n\n### Postcondition:\nCustom customer attributes get added or edited.\n\n### Further Information:\nBatch function.  \nIf an entry exists before, it will be overwritten.  \n\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**.",
        operationId: 'updateCustomerAttributes',
      },
    },
  )
  .post(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V4Model.setCustomerAttributesParams,
      headers: V4Model.setCustomerAttributesHeaders,
      body: 'CustomerAttributes',
      response: {
        201: 'Customer',
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        406: 'ErrorResponse',
      },
      detail: {
        tags: ['provisioning'],
        summary: 'Set customer attributes',
        description:
          "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.28.0</h3>\n\n### Description:  \nSet custom customer attributes.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> required.\n\n### Postcondition:\nCustom customer attributes gets set.\n\n### Further Information:\nBatch function.  \nAll existing customer attributes will be deleted.  \n\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**.\n",
        operationId: 'setCustomerAttributes',
      },
    },
  )
  .delete(
    '/v4/provisioning/customers/:customer_id/customerAttributes/:key',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V4Model.removeCustomerAttributeParams,
      headers: V4Model.removeCustomerAttributeHeaders,
      response: {
        204: t.Void(),
        400: 'ErrorResponse',
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        406: 'ErrorResponse',
      },
      detail: {
        tags: ['provisioning'],
        summary: 'Remove customer attribute',
        description:
          "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.4.0</h3>\n\n### Description:\nDelete a custom customer attribute.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> required.\n\n### Postcondition:\nCustom customer attribute gets deleted.\n\n### Further Information:\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**.",
        operationId: 'removeCustomerAttribute',
      },
    },
  )
  .get('/v4/provisioning/customers/:customer_id/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestCustomerUsersParams,
    query: V4Model.requestCustomerUsersQuery,
    headers: V4Model.requestCustomerUsersHeaders,
    response: {
      200: 'UserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Request list of customer users',
      description:
        '### Description:  \nReceive a list of users associated with a certain customer.\n\n### Precondition:\nAuthentication with `X-Sds-Service-Token` required.\n\n### Postcondition:\nList of customer users is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nExcept for `login`, `firstName` and  `lastName` - these are connected via logical disjunction (**OR**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`login:cn:searchString_1|firstName:cn:searchString_2|lockStatus:eq:2`  \nFilter users by login contains `searchString_1` **OR** firstName contains `searchString_2` **AND** those who are **NOT** locked.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `email` | Email filter | `eq`, `cn` | Email contains value. | `search String` |\n| `userName` | User name filter | `eq`, `cn` | UserName contains value. | `search String` |\n| `firstName` | User first name filter | `cn` | User first name contains value. | `search String` |\n| `lastName` | User last name filter | `cn` | User last name contains value. | `search String` |\n| `isLocked` | User lock status filter | `eq` |  | `true or false` |\n| `effectiveRoles` | Filter users with DIRECT or DIRECT **AND** EFFECTIVE roles<ul><li>`false`: DIRECT roles</li><li>`true`: DIRECT **AND** EFFECTIVE roles</li></ul>DIRECT means: e.g. user gets role **directly** granted from someone with _grant permission_ right.<br>EFFECTIVE means: e.g. user gets role through **group membership**. | `eq` |  | `true or false`<br>default: `false` |\n| `createdAt` | Creation date filter | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `phone` | Phone filter | `eq` | Phone equals value. | `search String` |\n| `isEncryptionEnabled` | Encryption status filter<ul><li>client-side encryption</li><li>private key possession</li></ul> | `eq` |  | `true or false` |\n| `hasRole` | (**`NEW`**) User role filter<br>Depends on **effectiveRoles**.<br>For more information about roles check **`GET /roles`** API | `eq`, `neq` | User role equals value. | <ul><li>`CONFIG_MANAGER` - Manages global configuration</li><li>`USER_MANAGER` - Manages users</li><li>`GROUP_MANAGER` - Manages user groups</li><li>`ROOM_MANAGER` - Manages top level rooms</li><li>`LOG_AUDITOR` - Reads audit logs</li><li>`NONMEMBER_VIEWER` - Views users and groups when having room _"manage"_ permission</li><li>`USER` - Regular User role</li><li>`GUEST_USER` - Guest User role</li></ul> |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`lockStatus`</del> | User lock status filter | `eq` | User lock status equals value. | <ul><li>`0` - Locked</li><li>`1` - Web access allowed</li><li>`2` - Web and mobile access allowed</li></ul> |\n| <del>`login`</del> |  User login filter | `cn` | User login contains value. | `search String` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`firstName:asc|lastLoginSuccessAt:desc`  \nSort by `firstName` ascending **AND** by `lastLoginSuccessAt` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `userName` | User name |\n| `email` | User email |\n| `firstName` | User first name |\n| `lastName` | User last name |\n| `isLocked` | User lock status |\n| `lastLoginSuccessAt` | Last successful login date |\n| `expireAt` | Expiration date |\n| `createdAt` | Creation date |\n\n</details>\n\n### Deprecated sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| <del>`gender`</del> | Gender |\n| <del>`lockStatus`</del> | User lock status |\n| <del>`login`</del> | User login |\n\n</details>',
      operationId: 'requestCustomerUsers',
    },
  })
  .get('/v4/provisioning/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestListOfTenantWebhooksQuery,
    headers: V4Model.requestListOfTenantWebhooksHeaders,
    response: {
      200: 'WebhookList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Request list of tenant webhooks',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a list of webhooks for the tenant scope.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nList of webhooks is returned.\n\n### Further Information:  \nOutput is limited to **500** entries.  \nFor more results please use filter criteria and paging (`offset` + `limit`).  \n`EncryptionInfo` is **NOT** provided.  \nWildcard character is the asterisk character: **`*`**\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:cn:goo|createdAt:ge:2015-01-01`  \nGet webhooks where name contains `goo` **AND** webhook creation date is **>=** `2015-01-01`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| **`id`** | Webhook id filter | `eq` | Webhook id equals value.<br>Multiple values are allowed and will be connected via logical disjunction (**OR**). |`positive number`|\n| **`name`** | Webhook type name| `cn, eq` | Webhook name contains / equals value. | `search String` |\n| **`isEnabled`** | Webhook isEnabled filter | `eq` |  | `true or false` |\n| **`createdAt`** | Creation date filter | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| **`updatedAt`** | Last modification date filter | `ge, le` | Last modification date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `updatedAt:ge:2016-12-31`&#124;`updatedAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| **`expiration`** | Expiration date filter | `ge, le, eq` | Expiration date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `expiration:ge:2016-12-31`&#124;`expiration:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| **`lastFailStatus`** | Failure status filter | `eq` | Last HTTP status code. Set when a webhook is auto-disabled due to repeated delivery failures |`positive number`|\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:desc|isEnabled:asc`  \nSort by `name` descending and `isEnabled` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| **`id`** | Webhook id |\n| **`name`** | Webhook name |\n| **`isEnabled`** | Webhook isEnabled |\n| **`createdAt`** | Creation date |\n| **`updatedAt`** | Last modification date |\n| **`expiration`** | Expiration date |\n\n</details>\n',
      operationId: 'requestListOfTenantWebhooks',
    },
  })
  .post('/v4/provisioning/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createTenantWebhookHeaders,
    body: 'CreateWebhookRequest',
    response: {
      201: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Create tenant webhook',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nCreate a new webhook for the tenant scope.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nWebhook is created for given event types.\n\n### Further Information:\nURL must begin with the `HTTPS` scheme.\nWebhook names are limited to 150 characters.\n\n### Available event types:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Scope |\n| :--- | :--- | :--- |\n| **`customer.created`** | Triggered when a new customer is created | Tenant Webhook |\n| **`customer.deleted`** | Triggered when a user is deleted | Tenant Webhook |\n| **`webhook.expiring`** | Triggered 30/20/10/1 days before a webhook expires |  Tenant Webhook |\n\n</details>',
      operationId: 'createTenantWebhook',
    },
  })
  .get('/v4/provisioning/webhooks/event_types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestListOfEventTypesForTenantHeaders,
    response: {
      200: 'EventTypeList',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Request list of event types',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a list of available event types.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nList of available event types is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestListOfEventTypesForTenant',
    },
  })
  .get('/v4/provisioning/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestTenantWebhookParams,
    headers: V4Model.requestTenantWebhookHeaders,
    response: {
      200: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Request tenant webhook',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a specific webhook for the tenant scope.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nWebhook is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestTenantWebhook',
    },
  })
  .put('/v4/provisioning/webhooks/:webhook_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateTenantWebhookParams,
    headers: V4Model.updateTenantWebhookHeaders,
    body: 'UpdateWebhookRequest',
    response: {
      200: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Update tenant webhook',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nUpdate an existing webhook for the tenant scope.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nWebhook is updated.\n\n### Further Information:\nURL must begin with the `HTTPS` scheme.\nWebhook names are limited to 150 characters.\n\n### Available event types:\n\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Scope |\n| :--- | :--- | :--- |\n| **`customer.created`** | Triggered when a new customer is created | Tenant Webhook |\n| **`customer.deleted`** | Triggered when a user is deleted | Tenant Webhook |\n| **`webhook.expiring`** | Triggered 30/20/10/1 days before a webhook expires |  Tenant Webhook |\n\n</details>',
      operationId: 'updateTenantWebhook',
    },
  })
  .delete('/v4/provisioning/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeTenantWebhookParams,
    headers: V4Model.removeTenantWebhookHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Remove tenant webhook',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nDelete a webhook for the tenant scope.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nWebhook is deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeTenantWebhook',
    },
  })
  .post('/v4/provisioning/webhooks/:webhook_id/reset_lifetime', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.resetTenantWebhookLifetimeParams,
    headers: V4Model.resetTenantWebhookLifetimeHeaders,
    response: {
      200: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['provisioning'],
      summary: 'Reset tenant webhook lifetime',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nReset the lifetime of a webhook for the tenant scope.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage webhook</span> required.\n\n### Postcondition:\nLifetime of the webhook is reset.\n\n### Further Information:\nNone.",
      operationId: 'resetTenantWebhookLifetime',
    },
  })
  .get('/v4/public/shares/downloads/:access_key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestPublicDownloadShareInfoParams,
    headers: V4Model.requestPublicDownloadShareInfoHeaders,
    response: {
      200: 'PublicDownloadShare',
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Request public Download Share information',
      description:
        '### Description:  \nRetrieve the public information of a Download Share.\n\n### Precondition:\nNone.\n\n### Postcondition:\nDownload Share information is returned.\n\n### Further Information:\nNone.',
      operationId: 'requestPublicDownloadShareInfo',
    },
  })
  .post('/v4/public/shares/downloads/:access_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.generateDownloadUrlPublicParams,
    body: 'PublicDownloadTokenGenerateRequest',
    response: {
      201: 'PublicDownloadTokenGenerateResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Generate download URL',
      description:
        '### Description:\nGenerate a download URL to retrieve a shared file.\n\n### Precondition:\nNone.\n\n### Postcondition:\nDownload URL and token are generated and returned.\n\n### Further Information:\nUse `downloadUrl` the download `token` is deprecated.',
      operationId: 'generateDownloadUrlPublic',
    },
  })
  .head('/v4/public/shares/downloads/:access_key', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V4Model.checkPublicDownloadSharePasswordParams,
    query: V4Model.checkPublicDownloadSharePasswordQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
    },
    detail: {
      tags: ['public'],
      summary: 'Check public Download Share password',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.36.0</h3>\n\n### Description:\nCheck password for a public Download Share\n\n### Precondition:\nNone.\n\n### Postcondition:\nNone.\n\n### Further Information:\nNone.",
      operationId: 'checkPublicDownloadSharePassword',
    },
  })
  .get('/v4/public/shares/downloads/:access_key/:token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.downloadFileViaTokenPublicParams,
    query: V4Model.downloadFileViaTokenPublicQuery,
    headers: V4Model.downloadFileViaTokenPublicHeaders,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: t.Void(),
      404: t.Void(),
      406: t.Void(),
      416: t.Void(),
    },
    detail: {
      tags: ['public'],
      summary: 'Download file with token',
      description:
        '### Description:  \nDownload a file (or zip archive if target is a folder or room).\n\n### Precondition:\nValid download token.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nRange requests are supported.  \nRange requests are illegal for zip archive download.',
      operationId: 'downloadFileViaTokenPublic',
    },
  })
  .head('/v4/public/shares/downloads/:access_key/:token', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.downloadFileViaTokenPublic_1Params,
    query: V4Model.downloadFileViaTokenPublic_1Query,
    headers: V4Model.downloadFileViaTokenPublic_1Headers,
    response: {
      200: t.Void(),
      206: t.Void(),
      400: t.Void(),
      404: t.Void(),
      406: t.Void(),
      416: t.Void(),
    },
    detail: {
      tags: ['public'],
      summary: 'Download file with token',
      description:
        '### Description:  \nDownload a file (or zip archive if target is a folder or room).\n\n### Precondition:\nValid download token.\n\n### Postcondition:\nStream is returned.\n\n### Further Information:\nRange requests are supported.  \nRange requests are illegal for zip archive download.',
      operationId: 'downloadFileViaTokenPublic_1',
    },
  })
  .get('/v4/public/shares/uploads/:access_key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestPublicUploadShareInfoParams,
    headers: V4Model.requestPublicUploadShareInfoHeaders,
    response: {
      200: 'PublicUploadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Request public Upload Share information',
      description:
        "### Description:  \nProvides information about the desired Upload Share.\n\n### Precondition:\nOnly `userUserPublicKeyList` is returned to the users who owns one of the following permissions: <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span>\n\n### Postcondition:\nNone.\n\n### Further Information:\nIf no password is set, the returned information is reduced to the following attributes (if available):\n\n* `name`\n* `createdAt`\n* `isProtected`\n* `isEncrypted`\n* `showUploadedFiles`\n* `userUserPublicKeyList` (if parent is end-to-end encrypted)\n\nOnly if the password is transmitted as `X-Sds-Share-Password` header, all values are returned.\n",
      operationId: 'requestPublicUploadShareInfo',
    },
  })
  .post('/v4/public/shares/uploads/:access_key', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.createShareUploadChannelParams,
    body: 'CreateShareUploadChannelRequest',
    response: {
      201: 'CreateShareUploadChannelResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      504: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Create new file upload channel',
      description:
        "### Description:  \nCreate a new upload channel.\n\n### Precondition:\nNone.\n\n### Postcondition:\nUpload channel is created and corresponding upload URL, token & upload ID are returned.\n\n### Further Information:\nUse `uploadUrl` the upload `token` is deprecated.  \n\nPlease provide the size of the intended upload so that the quota can be checked in advanced and no data is transferred unnecessarily.\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'createShareUploadChannel',
    },
  })
  .get('/v4/public/shares/uploads/:access_key/:upload_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUploadStatusPublicParams,
    response: {
      200: 'S3ShareUploadStatus',
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Request status of S3 file upload',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.15.0</h3>\n\n### Description:\nRequest status of a S3 file upload.\n\n### Precondition:\nAn upload channel has been created and the user has <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; create</span> permissions in the parent container (room or folder).\n\n### Postcondition:\nStatus of S3 multipart upload request is returned.\n\n### Further Information:\nNone.\n\n### Possible errors:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Http Status | Error Code | Description |\n| :--- | :--- | :--- |\n| `400 Bad Request` | `-80000` | Mandatory fields cannot be empty |\n| `400 Bad Request` | `-80001` | Invalid positive number |\n| `400 Bad Request` | `-80002` | Invalid number |\n| `400 Bad Request` | `-40001` | (Target) room is not encrypted |\n| `400 Bad Request` | `-40755` | Bad file name |\n| `400 Bad Request` | `-40763` | File key must be set for an upload into encrypted room |\n| `400 Bad Request` | `-50506` | Exceeds the number of files for this Upload Share |\n| `403 Forbidden` |  | Access denied |\n| `404 Not Found` | `-20501` | Upload not found |\n| `404 Not Found` | `-40000` | Container not found |\n| `404 Not Found` | `-41000` | Node not found |\n| `404 Not Found` | `-70501` | User not found |\n| `409 Conflict` | `-40010` | Container cannot be overwritten |\n| `409 Conflict` |  | File cannot be overwritten |\n| `500 Internal Server Error` |  | System Error |\n| `502 Bad Gateway` |  | S3 Error |\n| `502 Insufficient Storage` | `-50504` | Exceeds the quota for this Upload Share |\n| `502 Insufficient Storage` | `-40200` | Exceeds the free node quota in room |\n| `502 Insufficient Storage` | `-90200` | Exceeds the free customer quota |\n| `502 Insufficient Storage` | `-90201` | Exceeds the free customer physical disk space |\n\n</details>',
      operationId: 'requestUploadStatusPublic',
    },
  })
  .put('/v4/public/shares/uploads/:access_key/:upload_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.completeFileUploadViaShareParams,
    headers: V4Model.completeFileUploadViaShareHeaders,
    body: 'UserFileKeyList',
    response: {
      201: 'PublicUploadedFileData',
      202: 'PublicUploadedFileData',
      400: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      504: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Complete file upload',
      description:
        "### Description:\nFinalize (chunked) upload via Upload Share.\n\n### Precondition:\nValid upload ID.  \nOnly returns users that owns one of the following permissions: <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span>\n\n### Postcondition:\nFinalizes upload.\n\n### Further Information:\nChunked uploads (range requests) are supported.  \n\nPlease ensure that all chunks have been transferred correctly before finishing the upload.  \nIf file hash has been created in time a `201 Created` will be responded and hash will be part of response, otherwise it will be a `202 Accepted` without it.\n",
      operationId: 'completeFileUploadViaShare',
    },
  })
  .post('/v4/public/shares/uploads/:access_key/:upload_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.uploadFileAsMultipartPublic_1Params,
    headers: V4Model.uploadFileAsMultipartPublic_1Headers,
    body: V4Model.uploadFileAsMultipartPublic_1Body,
    response: {
      200: 'ChunkUploadResponse',
      201: 'ChunkUploadResponse',
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Upload file',
      description:
        '### Description:  \nChunked upload of files via Upload Share.\n\n### Precondition:\nValid upload ID.\n\n### Postcondition:\nChunk of file is uploaded.\n\n### Further Information:\nChunked uploads (range requests) are supported.\n\nFollowing `Content-Types` are supported by this API:\n* `multipart/form-data`\n* provided `Content-Type`  \n\nFor both file upload types set the correct `Content-Type` header and body.  \n\n### Examples:  \n\n* `multipart/form-data`\n```\nPOST /api/v4/public/shares/uploads/{access_key}{upload_id} HTTP/1.1\n\nHeader:\n...\nContent-Type: multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW\n...\n\nBody:\n------WebKitFormBoundary7MA4YWxkTrZu0gW\nContent-Disposition: form-data; name="file"; filename="file.txt"\nContent-Type: text/plain\n\nContent of file.txt\n------WebKitFormBoundary7MA4YWxkTrZu0gW--\n```\n\n* any other `Content-Type`  \n```\nPOST /api/v4/public/shares/uploads/{access_key}{upload_id} HTTP/1.1\n\nHeader:\n...\nContent-Type: { ... }\n...\n\nBody:\nraw content\n```',
      operationId: 'uploadFileAsMultipartPublic_1',
    },
  })
  .delete('/v4/public/shares/uploads/:access_key/:upload_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.cancelFileUploadViaShareParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      504: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Cancel file upload',
      description:
        '### Description:\nAbort (chunked) upload via Upload Share.\n\n### Precondition:\nValid Upload ID.\n\n### Postcondition:\nAborts upload and invalidates upload ID / token.\n\n### Further Information:\nNone.',
      operationId: 'cancelFileUploadViaShare',
    },
  })
  .put('/v4/public/shares/uploads/:access_key/:upload_id/s3', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.completeS3FileUploadViaShareParams,
    body: 'CompleteS3ShareUploadRequest',
    response: {
      202: t.Void(),
      400: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['public'],
      summary: 'Complete S3 file upload',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.15.0</h3>\n\n### Description:\nFinishes a S3 file upload and closes the corresponding upload channel.\n\n### Precondition:\nValid upload ID.  \nOnly returns users that owns one of the following permissions: <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span>, <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span>\n\n### Postcondition:\nUpload channel is closed. S3 multipart upload request is completed.\n\n### Further Information:\nNone.\n",
      operationId: 'completeS3FileUploadViaShare',
    },
  })
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3_urls',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: V4Model.generatePresignedUrlsPublicParams,
      headers: V4Model.generatePresignedUrlsPublicHeaders,
      body: 'GeneratePresignedUrlsRequest',
      response: {
        201: 'PresignedUrlList',
        400: 'ErrorResponse',
        403: 'ErrorResponse',
        404: 'ErrorResponse',
        406: 'ErrorResponse',
        412: 'ErrorResponse',
        504: 'ErrorResponse',
        507: 'ErrorResponse',
      },
      detail: {
        tags: ['public'],
        summary: 'Generate presigned URLs for S3 file upload',
        description:
          "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.15.0</h3>\n\n### Description:\nGenerate presigned URLs for S3 file upload.\n\n### Precondition:\nValid upload ID\n\n### Postcondition:\nList of presigned URLs is returned.\n\n### Further Information:\nThe size for each part must be >= 5 MB, except for the last part.  \nThe part number of the first part in S3 is 1 (not 0).  \nUse HTTP method `PUT` for uploading bytes via presigned URL.",
        operationId: 'generatePresignedUrlsPublic',
      },
    },
  )
  .get('/v4/public/software/third_party_dependencies', () => { throw new Error('Not implemented') }, {
    response: { 200: V4Model.requestThirdPartyDependenciesResponse200, 406: 'ErrorResponse' },
    detail: {
      tags: ['public'],
      summary: 'Request third-party software dependencies',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nProvides information about used third-party software dependencies.\n\n### Precondition:\nNone.\n\n### Postcondition:\nList of the third-party software dependencies used by **DRACOON Core** (referred to as _"Server"_) is returned.\n\n### Further Information:\nNone.\n\n',
      operationId: 'requestThirdPartyDependencies',
    },
  })
  .get('/v4/public/software/version', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSoftwareVersionHeaders,
    response: { 200: 'SoftwareVersionData', 406: 'ErrorResponse' },
    detail: {
      tags: ['public'],
      summary: 'Request software version information',
      description:
        '### Description:  \nPublic software version information.\n\n### Precondition:\nNone.\n\n### Postcondition:\nSofware version information is returned.\n\n### Further Information:\nThe version of DRACOON Server consists of two components:\n* **API**\n* **Core** (referred to as _"Server"_)\n\nwhich are versioned individually.',
      operationId: 'requestSoftwareVersion',
    },
  })
  .get('/v4/public/system/info', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestSystemInfoQuery,
    response: { 200: 'SystemInfo', 400: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['public'],
      summary: 'Request system information',
      description:
        '### Description:  \nProvides information about system.\n\n### Precondition:\nNone.\n\n### Postcondition:\nSystem information is returned.\n\n### Further Information:\nAuthentication methods are sorted by **priority** attribute.  \nSmaller values have higher priority.  \nAuthentication method with highest priority is considered as default.\n\n### System information:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `languageDefault` | Defines which language should be default. | `ISO 639-1 code` |\n| `hideLoginInputFields` | Defines if login fields should be hidden. | `true or false` |\n| `s3Hosts` | List of available S3 hosts. | `String array` |\n| `s3EnforceDirectUpload` | Determines whether S3 direct upload is enforced or not. | `true or false` |\n| `useS3Storage` | Determines whether S3 Storage enabled and used. | `true or false` |\n\n</details>\n\n### Authentication methods:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Authentication Method | Description |\n| :--- | :--- |\n| `basic` | **Basic** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their credentials stored in the database.<br>Formerly known as `sql`. |\n| `active_directory` | **Active Directory** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their Active Directory credentials. |\n| `radius` | **RADIUS** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their RADIUS username, their PIN and a token password. |\n| `openid` | **OpenID Connect** authentication globally allowed.This option **MUST** be activated to allow users to log in with their OpenID Connect identity. |\n| `hideLoginInputFields` | Determines whether input fields for login should be enabled | `true or false` |\n\n</details>',
      operationId: 'requestSystemInfo',
    },
  })
  .get('/v4/public/system/info/auth/ad', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestActiveDirectoryAuthInfoQuery,
    response: { 200: 'ActiveDirectoryAuthInfo', 400: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['public'],
      summary: 'Request Active Directory authentication information',
      description:
        '### Description:  \nProvides information about Active Directory authentication options.\n\n### Precondition:\nNone.\n\n### Postcondition:\nActive Directory authentication options information is returned.\n\n### Further Information:\nNone.',
      operationId: 'requestActiveDirectoryAuthInfo',
    },
  })
  .get('/v4/public/system/info/auth/openid', ({ query }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestOpenIdAuthInfoQuery,
    response: { 200: 'OpenIdAuthInfo', 400: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['public'],
      summary: 'Request OpenID Connect provider authentication information',
      description:
        '### Description:  \nProvides information about OpenID Connect authentication options.\n\n### Precondition:\nNone.\n\n### Postcondition:\nOpenID Connect authentication options information is returned.\n\n### Further Information:\nNone.',
      operationId: 'requestOpenIdAuthInfo',
    },
  })
  .get('/v4/public/time', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSystemTimeHeaders,
    response: { 200: 'SdsServerTime', 406: 'ErrorResponse' },
    detail: {
      tags: ['public'],
      summary: 'Request system time',
      description:
        '### Description:  \nRetrieve the actual server time.\n\n### Precondition:\nNone.\n\n### Postcondition:\nServer time is returned.\n\n### Further Information:\nNone.',
      operationId: 'requestSystemTime',
    },
  })
  .get('/v4/resources/user/notifications/scopes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationScopeList', 406: 'ErrorResponse' },
    detail: {
      tags: ['resources'],
      summary: 'Request list of subscription scopes',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.20.0</h3>\n\n### Description:\nRetrieve a list of subscription scopes.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of scopes is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestSubscriptionScopes',
    },
  })
  .get('/v4/resources/users/:user_id/avatar/:uuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUserAvatarParams,
    response: { 200: 'Avatar', 400: 'ErrorResponse', 404: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['resources'],
      summary: 'Request user avatar',
      description:
        '### Description:\nGet user avatar.\n\n### Precondition:\nValid user ID and avatar UUID\n\n### Postcondition:\nAvatar is returned.\n\n### Further Information:\nNone.',
      operationId: 'requestUserAvatar',
    },
  })
  .get('/v4/roles', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestRolesHeaders,
    response: {
      200: 'RoleList',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Request all roles with assigned rights',
      description:
        "### Description:  \nRetrieve a list of all roles with assigned rights.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read users</span> required.\n\n### Postcondition:\nList of roles with assigned rights is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestRoles',
    },
  })
  .get('/v4/roles/:role_id/groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoleGroupsParams,
    query: V4Model.requestRoleGroupsQuery,
    headers: V4Model.requestRoleGroupsHeaders,
    response: {
      200: 'RoleGroupList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Request groups with specific role',
      description:
        '### Description:  \nGet all groups with a specific role.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read groups</span> required.\n\n### Postcondition:\nList of to the role assigned groups is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isMember:eq:false|name:cn:searchString`  \nGet all groups that are **NOT** a member of that role **AND** whose name contains `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `isMember` | Filter the groups which are (not) member of that role | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n| `name` | Group name filter | `cn` | Group name contains value. | `search String` |\n\n</details>',
      operationId: 'requestRoleGroups',
    },
  })
  .post('/v4/roles/:role_id/groups', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.addRoleGroupsParams,
    headers: V4Model.addRoleGroupsHeaders,
    body: 'GroupIds',
    response: {
      200: 'RoleGroupList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Assign group(s) to the role',
      description:
        "### Description:\nAssign group(s) to a role.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; grant permission on desired role</span> required.\n\n### Postcondition:\nOne or more groups will be added to a role.\n\n### Further Information:\nNone.",
      operationId: 'addRoleGroups',
    },
  })
  .delete('/v4/roles/:role_id/groups', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.revokeRoleGroupsParams,
    headers: V4Model.revokeRoleGroupsHeaders,
    body: 'GroupIds',
    response: {
      200: 'RoleGroupList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Revoke granted role from group(s)',
      description:
        "### Description:  \nRevoke granted group(s) from a role.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; grant permission on desired role</span> required.  \nFor each role, at least one non-expiring user **MUST** remain who may grant the role.\n\n### Postcondition:\nOne or more groups will be removed from a role.\n\n### Further Information:\nNone.",
      operationId: 'revokeRoleGroups',
    },
  })
  .get('/v4/roles/:role_id/users', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestRoleUsersParams,
    query: V4Model.requestRoleUsersQuery,
    headers: V4Model.requestRoleUsersHeaders,
    response: {
      200: 'RoleUserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Request users with specific role',
      description:
        '### Description:  \nGet all users with a specific role.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read users</span> required.\n\n### Postcondition:\nList of users is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isMember:eq:false|user:cn:searchString`  \nGet all users that are **NOT** member of that role **AND** whose (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `user` | User filter | `cn` | User contains value (`firstName` **OR** `lastName` **OR** `email` **OR** `username`). | `search String` |\n| `isMember` | Filter the users which are (not) member of that role | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`displayName`</del> | User display name filter (use `user` filter) | `cn` | User display name contains value (`firstName` **OR** `lastName` **OR** `email`). | `search String` |\n\n</details>',
      operationId: 'requestRoleUsers',
    },
  })
  .post('/v4/roles/:role_id/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.addRoleUsersParams,
    headers: V4Model.addRoleUsersHeaders,
    body: 'UserIds',
    response: {
      200: 'RoleUserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Assign user(s) to the role',
      description:
        "### Description:\nAssign user(s) to a role.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; grant permission on desired role</span> required.\n\n### Postcondition:\nOne or more users will be added to a role.\n\n### Further Information:\nNone.",
      operationId: 'addRoleUsers',
    },
  })
  .delete('/v4/roles/:role_id/users', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.revokeRoleUsersParams,
    headers: V4Model.revokeRoleUsersHeaders,
    body: 'UserIds',
    response: {
      200: 'RoleUserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['roles'],
      summary: 'Revoke granted role from user(s)',
      description:
        "### Description:  \nRevoke granted user(s) from a role.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; grant permission on desired role</span> required.  \nFor each role, at least one non-expiring user **MUST** remain who may grant the role.\n\n### Postcondition:\nOne or more users will be removed from a role.\n\n### Further Information:\nNone.",
      operationId: 'revokeRoleUsers',
    },
  })
  .get('/v4/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSettingsHeaders,
    response: {
      200: 'CustomerSettingsResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request customer settings',
      description:
        '### Description:  \nRetrieve customer related settings. \n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read config</span> required.\n\n### Postcondition:\nList of available settings is returned.\n\n### Further Information:\nNone.\n\n### Configurable customer settings:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description                                                                                                                                                           | Value |\n| :--- |:----------------------------------------------------------------------------------------------------------------------------------------------------------------------| :--- |\n| `homeRoomParentName` | Name of the container in which all user\'s home rooms are located.<br>`null` if `homeRoomsActive` is `false`.                                                          | `String` |\n| `homeRoomQuota` | Refers to the quota of each single user\'s home room.<br>`0` represents no quota.<br>`null` if `homeRoomsActive` is `false`.                                           | `positive Long` |\n| `homeRoomsActive` | If set to `true`, every user with an Active Directory account or OpenID Connect account gets a personal homeroom.<br>Once activated, this **CANNOT** be deactivated. | `true or false` |\n\n\n</details>',
      operationId: 'requestSettings',
    },
  })
  .put('/v4/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.setSettingsHeaders,
    body: 'CustomerSettingsRequest',
    response: {
      200: 'CustomerSettingsResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Set customer settings',
      description:
        "### Description:  \nSet customer related settings.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> required.\n\n### Postcondition:\nProvided settings are updated.\n\n### Further Information:\nNone.\n\n### Configurable customer settings\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description                                                                                                                                                          | Value |\n| :--- |:---------------------------------------------------------------------------------------------------------------------------------------------------------------------| :--- |\n| `homeRoomParentName` | Name of the container in which all user's home rooms are located.<br>`null` if `homeRoomsActive` is `false`.                                                         | `String` |\n| `homeRoomQuota` | Refers to the quota of each single user's home room.<br>`0` represents no quota.<br>`null` if `homeRoomsActive` is `false`.                                          | `positive Long` |\n| `homeRoomsActive` | If set to `true`, every user with an Active Directory account or OpenID Connect account gets a personal homeroom.<br>Once activated, this **CANNOT** be deactivated. | `true or false` |\n\n</details>\n\n### Node naming convention:\n* Node (room, folder, file) names are limited to **150** characters.\n* Illegal names:  \n`'CON', 'PRN', 'AUX', 'NUL', 'COM1', 'COM2', 'COM3', 'COM4', 'COM5', 'COM6', 'COM7', 'COM8', 'COM9', 'LPT1', 'LPT2', 'LPT3', 'LPT4', 'LPT5', 'LPT6', 'LPT7', 'LPT8', 'LPT9', (and any of those with an extension)`\n* Illegal characters in names:  \n`'\\\\', '<','>', ':', '\\\"', '|', '?', '*', '/', leading '-', trailing '.' `\n",
      operationId: 'setSettings',
    },
  })
  .get('/v4/settings/keypair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestSystemRescueKeyPairQuery,
    headers: V4Model.requestSystemRescueKeyPairHeaders,
    response: {
      200: 'UserKeyPairContainer',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request system rescue key pair',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nRetrieve the system rescue key pair.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span>\n\n### Postcondition:\nKey pair is returned.\n\n### Further Information:\nIf more than one key pair exists the one with highest preference value is returned.\n",
      operationId: 'requestSystemRescueKeyPair',
    },
  })
  .post('/v4/settings/keypair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.setSystemRescueKeyPairHeaders,
    body: 'UserKeyPairContainer',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Activate client-side encryption for customer',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nSet the system rescue key pair and activate client-side encryption for according customer.\n\n### Precondition:\n* Right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span>\n* Existence of own key pair\n\n### Postcondition:\nSystem rescue key pair is set and client-side encryption is enabled.\n\n### Further Information:\nSets the ability for this customer to encrypt rooms.  \nOnce enabled on customer level, it **CANNOT** be unset.  \nOn activation, a customer rescue key pair **MUST** be set.\n",
      operationId: 'setSystemRescueKeyPair',
    },
  })
  .delete('/v4/settings/keypair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.removeSystemRescueKeyPairQuery,
    headers: V4Model.removeSystemRescueKeyPairHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Remove system rescue key pair',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nRemove the system rescue key pair.\n\n### Precondition:\n* Right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span>\n* Existence of own key pair\n\n### Postcondition:\nKey pair is removed (cf. further information below).\n\n### Further Information:\nPlease set a new system rescue key pair first and re-encrypt file keys with it.  \nIf no version is set, deleted key pair with lowest preference value.  \nAlthough, `version` **SHOULD** be set.\n",
      operationId: 'removeSystemRescueKeyPair',
    },
  })
  .get('/v4/settings/keypairs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestAllSystemRescueKeyPairsHeaders,
    response: {
      200: V4Model.requestAllSystemRescueKeyPairsResponse200,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request all system rescue key pairs',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nRetrieve all system rescue key pairs to allow migrating system-rescue-key-encrypted file keys.\n\n### Precondition:\n* Right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span>\n* Existence of own key pair\n\n### Postcondition:\nList of key pairs is returned.\n\n### Further Information:\nIn the case of an algorithm migration of a system rescue key, one should create the new key pair before deleting the old one.  \nThis allows re-encrypting file keys with the new key pair, using the old one.  \n\nThis API allows to retrieve both key pairs, in contrast to `GET /settings/keypair`, which only delivers the preferred one.\n",
      operationId: 'requestAllSystemRescueKeyPairs',
    },
  })
  .post('/v4/settings/keypairs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createAndPreserveKeyPairHeaders,
    body: 'CreateKeyPairRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Create system rescue key pair and preserve copy of old private key',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nCreate system rescue key pair and preserve copy of old private key.\n\n### Precondition:\n* Right <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span>\n* Existence of own key pair\n\n### Postcondition:\nSystem rescue key pair is created.  \nCopy of old private key is preserved.\n\n### Further Information:\nYou can submit your old private key, encrypted with your current password.  \nThis allows migrating file keys encrypted with your old key pair to the new one.\n",
      operationId: 'createAndPreserveKeyPair',
    },
  })
  .get('/v4/settings/notifications/channels', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestNotificationChannelsHeaders,
    response: {
      200: 'NotificationChannelList',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request list of notification channels',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nRetrieve a list of configured notification channels.\n\n### Precondition:\nRight _"change config"_ required.\n\n### Postcondition:\nList of notification channels is returned.\n\n### Further Information:\nNone.\n',
      operationId: 'requestNotificationChannels',
    },
  })
  .put('/v4/settings/notifications/channels', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.toggleNotificationChannelsHeaders,
    body: 'NotificationChannelActivationRequest',
    response: {
      200: 'NotificationChannelList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Toggle notification channels',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nToggle configured notification channels.\n\n### Precondition:\nRight _"change config"_ required.\n\n### Postcondition:\nChannel status is switched.\n\n### Further Information:\nNone.\n',
      operationId: 'toggleNotificationChannels',
    },
  })
  .get('/v4/settings/webhooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestListOfWebhooksQuery,
    headers: V4Model.requestListOfWebhooksHeaders,
    response: {
      200: 'WebhookList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request list of webhooks',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a list of webhooks for the customer scope.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change config</span> required.\n\n### Postcondition:\nList of webhooks is returned.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:cn:goo|createdAt:ge:2015-01-01`  \nGet webhooks where name contains `goo` **AND** webhook creation date is **>=** `2015-01-01`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| **`id`** | Webhook id filter | `eq` | Webhook id equals value.<br>Multiple values are allowed and will be connected via logical disjunction (**OR**). |`positive number`|\n| **`name`** | Webhook type name| `cn, eq` | Webhook name contains / equals value. | `search String` |\n| **`isEnabled`** | Webhook isEnabled filter | `eq` |  | `true or false` |\n| **`createdAt`** | Creation date filter | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| **`updatedAt`** | Last modification date filter | `ge, le` | Last modification date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `updatedAt:ge:2016-12-31`&#124;`updatedAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| **`expiration`** | Expiration date filter | `ge, le, eq` | Expiration date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `expiration:ge:2016-12-31`&#124;`expiration:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| **`lastFailStatus`** | Failure status filter | `eq` | Last HTTP status code. Set when a webhook is auto-disabled due to repeated delivery failures |`positive number`|\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:desc|isEnabled:asc`  \nSort by `name` descending and `isEnabled` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| **`id`** | Webhook id |\n| **`name`** | Webhook name |\n| **`isEnabled`** | Webhook isEnabled |\n| **`createdAt`** | Creation date |\n| **`updatedAt`** | Last modification date |\n| **`expiration`** | Expiration date |\n\n</details>\n',
      operationId: 'requestListOfWebhooks',
    },
  })
  .post('/v4/settings/webhooks', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createWebhookHeaders,
    body: 'CreateWebhookRequest',
    response: {
      201: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Create webhook',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nCreate a new webhook for the customer scope.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change config</span> required.\n\n### Postcondition:\nWebhook is created for given event types.\n\n### Further Information:\nURL must begin with the `HTTPS` scheme.  \nWebhook names are limited to 150 characters.\n\n### Available event types:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Scope |\n| :--- | :--- | :--- |\n| **`user.created`** | Triggered when a new user is created | Customer Admin Webhook |\n| **`user.deleted`** | Triggered when a user is deleted | Customer Admin Webhook |\n| **`user.locked`** | Triggered when a user gets locked | Customer Admin Webhook |\n|  |  |  |\n| **`webhook.expiring`** | Triggered 30/20/10/1 days before a webhook expires |  Customer Admin Webhook |\n|  |  |  |\n| **`downloadshare.created`** | Triggered when a new download share is created in affected room | Node Webhook |\n| **`downloadshare.deleted`** | Triggered when a download share is deleted in affected room | Node Webhook |\n| **`downloadshare.used`** | Triggered when a download share is utilized in affected room | Node Webhook |\n| **`uploadshare.created`** | Triggered when a new upload share is created in affected room | Node Webhook |\n| **`uploadshare.deleted`** | Triggered when a upload share is deleted in affected room | Node Webhook |\n| **`uploadshare.used`** | Triggered when a new file is uploaded via the upload share in affected room | Node Webhook |\n| **`file.created`** | Triggered when a new file is uploaded in affected room | Node Webhook |\n| **`folder.created`** | Triggered when a new folder is created in affected room | Node Webhook |\n| **`room.created`** | Triggered when a new room is created (in affected room) | Node Webhook |\n| **`file.deleted`** | Triggered when a file is deleted in affected room | Node Webhook |\n| **`folder.deleted`** | Triggered when a folder is deleted in affected room | Node Webhook |\n| **`room.deleted`** | Triggered when a room is deleted in affected room | Node Webhook |\n\n</details>',
      operationId: 'createWebhook',
    },
  })
  .get('/v4/settings/webhooks/event_types', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestListOfEventTypesForConfigManagerHeaders,
    response: {
      200: 'EventTypeList',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request list of event types',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a list of available (for <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span>) event types.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span> required.\n\n### Postcondition:\nList of available event types is returned.\n\n### Further Information:\nNone.\n",
      operationId: 'requestListOfEventTypesForConfigManager',
    },
  })
  .get('/v4/settings/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestWebhookParams,
    headers: V4Model.requestWebhookHeaders,
    response: {
      200: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Request webhook',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nGet a specific webhook for the customer scope.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span> required.\n\n### Postcondition:\nWebhook is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestWebhook',
    },
  })
  .put('/v4/settings/webhooks/:webhook_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateWebhookParams,
    headers: V4Model.updateWebhookHeaders,
    body: 'UpdateWebhookRequest',
    response: {
      200: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Update webhook',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nUpdate an existing webhook for the customer scope.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change config</span> required.\n\n### Postcondition:\nWebhook is updated.\n\n### Further Information:\nURL must begin with the `HTTPS` scheme.\nWebhook names are limited to 150 characters.\nWebhook event types can not be changed from Customer Admin Webhook types to Node Webhook types and vice versa  \n\n### Available event types:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Scope |\n| :--- | :--- | :--- |\n| **`user.created`** | Triggered when a new user is created | Customer Admin Webhook |\n| **`user.deleted`** | Triggered when a user is deleted | Customer Admin Webhook |\n| **`user.locked`** | Triggered when a user gets locked | Customer Admin Webhook |\n|  |  |  |\n| **`webhook.expiring`** | Triggered 30/20/10/1 days before a webhook expires |  Customer Admin Webhook |\n|  |  |  |\n| **`downloadshare.created`** | Triggered when a new download share is created in affected room | Node Webhook |\n| **`downloadshare.deleted`** | Triggered when a download share is deleted in affected room | Node Webhook |\n| **`downloadshare.used`** | Triggered when a download share is utilized in affected room | Node Webhook |\n| **`uploadshare.created`** | Triggered when a new upload share is created in affected room | Node Webhook |\n| **`uploadshare.deleted`** | Triggered when a upload share is deleted in affected room | Node Webhook |\n| **`uploadshare.used`** | Triggered when a new file is uploaded via the upload share in affected room | Node Webhook |\n| **`file.created`** | Triggered when a new file is uploaded in affected room | Node Webhook |\n| **`folder.created`** | Triggered when a new folder is created in affected room | Node Webhook |\n| **`room.created`** | Triggered when a new room is created (in affected room) | Node Webhook |\n| **`file.deleted`** | Triggered when a file is deleted in affected room | Node Webhook |\n| **`folder.deleted`** | Triggered when a folder is deleted in affected room | Node Webhook |\n| **`room.deleted`** | Triggered when a room is deleted in affected room | Node Webhook |\n\n</details>',
      operationId: 'updateWebhook',
    },
  })
  .delete('/v4/settings/webhooks/:webhook_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeWebhookParams,
    headers: V4Model.removeWebhookHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Remove webhook',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nDelete a webhook for the customer scope.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span> required.\n\n### Postcondition:\nWebhook is deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeWebhook',
    },
  })
  .post('/v4/settings/webhooks/:webhook_id/reset_lifetime', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.resetWebhookLifetimeParams,
    headers: V4Model.resetWebhookLifetimeHeaders,
    response: {
      200: 'Webhook',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['settings'],
      summary: 'Reset webhook lifetime',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.19.0</h3>\n\n### Description:  \nReset the lifetime of a webhook for the customer scope.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span> required.\n\n### Postcondition:\nLifetime of the webhook is reset.\n\n### Further Information:\nNone.",
      operationId: 'resetWebhookLifetime',
    },
  })
  .get('/v4/shares/downloads', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestDownloadSharesQuery,
    headers: V4Model.requestDownloadSharesHeaders,
    response: {
      200: 'DownloadShareList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Request list of Download Shares',
      description:
        '### Description:  \nRetrieve a list of Download Shares.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of available Download Shares is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical (**AND**). createdBy and updatedBy searches several user-related attributes.\n\nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:cn:searchString_1|createdBy:cn:searchString_2`\nFilter by file name contains `searchString_1` **AND** creator info (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) contains `searchString_2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Alias or node name filter | `cn` | Alias or node name contains value. | `search String` |\n| `createdAt` | Creation date filter | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `createdBy` | Creator info filter | `cn, eq` | Creator info (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) contains value. | `search String` |\n| `createdById` | Creator ID filter | `eq` | Creator ID equals value. | `positive Integer` |\n| `accessKey` | Share access key filter | `cn` | Share access key contains values. | `search String` |\n| `nodeId` | Source node ID | `eq` | Source node (room, folder, file) ID equals value. | `positive Integer` |\n| `updatedBy` | Modifier info filter | `cn, eq` | Modifier info (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) contains value. | `search String` |\n| `updatedById` | Modifier ID filter | `eq` | Modifier ID equals value. | `positive Integer` |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`userId`</del>  | Creator user ID | `eq` | Creator user ID equals value. Use `createdById` instead | `positive Integer` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:asc|expireAt:desc`  \nSort by `name` ascending **AND** by `expireAt` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Alias or node name |\n| `notifyCreator` | Notify creator on every download |\n| `expireAt` | Expiration date |\n| `createdAt` | Creation date |\n| `createdBy` | Creator first name, last name |\n| `classification` | Classification ID:<ul><li>1 - public</li><li>2 - internal</li><li>3 - confidential</li><li>4 - strictly confidential</li></ul> |\n\n</details>\n',
      operationId: 'requestDownloadShares',
    },
  })
  .put('/v4/shares/downloads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateDownloadSharesHeaders,
    body: 'UpdateDownloadSharesBulkRequest',
    response: {
      200: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
      502: t.Void(),
    },
    detail: {
      tags: ['shares'],
      summary: 'Update a list of Download Shares',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.25.0</h3>\n\n### Description:\nUpdate a list of existing Download Shares.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Shares are successfully updated.\n\n### Further Information:\nMaximum number of shares is 200",
      operationId: 'updateDownloadShares',
    },
  })
  .post('/v4/shares/downloads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createDownloadShareHeaders,
    body: 'CreateDownloadShareRequest',
    response: {
      201: 'DownloadShare',
      400: V4Model.createDownloadShareResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Create new Download Share',
      description:
        "### Description:\nCreate a new Download Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Share is created.\n\n### Further Information:\n\nIf the target node is a room: subordinary rooms are excluded from a Download Share.\n\n* `name` is limited to **150** characters.\n* `notes` are limited to **255** characters.\n* `password` is limited to **1024** characters.\n\nUse `POST /shares/downloads/{share_id}/email` API for sending emails.  \n\nForbidden characters in passwords: [`&`, `'`, `<`, `>`]\n\nPlease keep in mind that due to various restrictions of different telecommunication providers, non-ASCII characters\nmay not be displayed correctly in short messages (SMS).",
      operationId: 'createDownloadShare',
    },
  })
  .delete('/v4/shares/downloads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.deleteDownloadSharesHeaders,
    body: 'DeleteDownloadSharesRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Remove Download Shares',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.21.0</h3>\n\n### Functional Description:\nDelete multiple Download Shares.\n\n### Precondition:\nUser with _"manage download share"_ permissions on target nodes.\n\n### Postcondition:\nDownload Shares are deleted.\n\n### Further Information:\nOnly the Download Shares are removed; the referenced files or containers persists.',
      operationId: 'deleteDownloadShares',
    },
  })
  .get('/v4/shares/downloads/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestDownloadShareParams,
    headers: V4Model.requestDownloadShareHeaders,
    response: {
      200: 'DownloadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Request Download Share',
      description:
        "### Description:  \nRetrieve detailed information about one Download Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Share is returned\n\n### Further Information:\nNone.",
      operationId: 'requestDownloadShare',
    },
  })
  .put('/v4/shares/downloads/:share_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateDownloadShareParams,
    headers: V4Model.updateDownloadShareHeaders,
    body: 'UpdateDownloadShareRequest',
    response: {
      200: 'DownloadShare',
      400: V4Model.updateDownloadShareResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Update Download Share',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nUpdate an existing Download Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Share is successfully updated.\n\n### Further Information:\n* `name` is limited to **150** characters.\n* `notes` are limited to **255** characters.\n* `password` is limited to **1024** characters.\n\nForbidden characters in passwords: [`&`, `'`, `<`, `>`]\n\nPlease keep in mind that due to various restrictions of different telecommunication providers, non-ASCII characters\nmay not be displayed correctly in short messages (SMS).",
      operationId: 'updateDownloadShare',
    },
  })
  .delete('/v4/shares/downloads/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeDownloadShareParams,
    headers: V4Model.removeDownloadShareHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Remove Download Share',
      description:
        "### Description:\nDelete a Download Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Share is deleted.\n\n### Further Information:\nOnly the Download Share is removed; the referenced file or container persists.",
      operationId: 'removeDownloadShare',
    },
  })
  .post('/v4/shares/downloads/:share_id/email', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.sendDownloadShareLinkViaEmailParams,
    headers: V4Model.sendDownloadShareLinkViaEmailHeaders,
    body: 'DownloadShareLinkEmail',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Send an existing Download Share link via email',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nSend an email to specific recipients for existing Download Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Share link successfully sent.\n\n### Further Information:\n\n* Forbidden characters in the email body: [`<`, `>`]\n",
      operationId: 'sendDownloadShareLinkViaEmail',
    },
  })
  .get('/v4/shares/downloads/:share_id/qr', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestDownloadShareQrParams,
    headers: V4Model.requestDownloadShareQrHeaders,
    response: {
      200: 'DownloadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Request Download Share via QR Code',
      description:
        "### Description:  \nRetrieve detailed information about one Download Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage download share</span> permissions on target node.\n\n### Postcondition:\nDownload Share is returned\n\n### Further Information:\nNone.",
      operationId: 'requestDownloadShareQr',
    },
  })
  .get('/v4/shares/uploads', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestUploadSharesQuery,
    headers: V4Model.requestUploadSharesHeaders,
    response: {
      200: 'UploadShareList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Request list of Upload Shares',
      description:
        '### Description:  \nRetrieve a list of Upload Shares (aka File Requests).\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of available Upload Shares is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical (**AND**). createdBy and updatedBy searches several user-related attributes.\nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:cn:searchString_1|createdBy:cn:searchString_2`  \nFilter by alias name contains `searchString_1` **AND** creator info (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) contains `searchString_2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Alias name filter | `cn` | Alias name contains value. | `search String` |\n| `createdAt` | Creation date filter | `ge, le` | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)` |\n| `createdBy` | Creator info filter | `cn, eq` | Creator info (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) contains value. | `search String` |\n| `createdById` | Creator ID filter | `eq` | Creator ID equals value. | `positive Integer` |\n| `accessKey` | Share access key filter | `cn` | Share access key contains values. | `search String` |\n| `userId` | Creator user ID | `eq` | Creator user ID equals value. | `positive Integer` |\n| `targetId` | Target node ID | `eq` | Target node (room, folder) ID equals value. | `positive Integer` |\n| `updatedBy` | Modifier info filter | `cn, eq` | Modifier info (`firstName` **OR** `lastName` **OR** `email` **OR** `username`) contains value. | `search String` |\n| `updatedById` | Modifier ID filter | `eq` | Modifier ID equals value. | `positive Integer` |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`targetId`</del> | Target node ID | `cn` | Target node (room, folder) ID equals value. | `positive Integer` |\n| <del>`userId` </del>| Creator user ID | `eq` | Creator user ID equals value. Use `createdById` instead. | `positive Integer` |\n\n</details>\n\n---\n\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`name:asc|expireAt:desc`  \nSort by `name` ascending **AND** by `expireAt` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `name` | Alias name |\n| `notifyCreator` | Notify creator on every upload |\n| `expireAt` | Expiration date |\n| `createdAt` | Creation date |\n| `createdBy` | Creator first name, last name |\n\n</details>',
      operationId: 'requestUploadShares',
    },
  })
  .put('/v4/shares/uploads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateUploadSharesHeaders,
    body: 'UpdateUploadSharesBulkRequest',
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
      502: t.Void(),
    },
    detail: {
      tags: ['shares'],
      summary: 'Update List of Upload Shares',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.25.0</h3>\n\n### Description:\nUpdate a list of existing Upload Shares (aka File Request).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Shares successfully updated.\n\n### Further Information:\nMaximum number of shares is 200",
      operationId: 'updateUploadShares',
    },
  })
  .post('/v4/shares/uploads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createUploadShareHeaders,
    body: 'CreateUploadShareRequest',
    response: {
      201: 'UploadShare',
      400: V4Model.createUploadShareResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Create new Upload Share',
      description:
        "### Description:\nCreate a new Upload Share (aka File Request).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Share is created.\n\n### Further Information:\n\n* `name` is limited to **150** characters.\n* `notes` are limited to **255** characters.\n* `password` is limited to **1024** characters.\n\nForbidden characters in passwords: [`&`, `'`, `<`, `>`]  \n\nUse `POST /shares/uploads/{share_id}/email` API for sending emails.\n\nPlease keep in mind that due to various restrictions of different telecommunication providers, non-ASCII characters\nmay not be displayed correctly in short messages (SMS).",
      operationId: 'createUploadShare',
    },
  })
  .delete('/v4/shares/uploads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.deleteUploadSharesHeaders,
    body: 'DeleteUploadSharesRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Remove Upload Shares',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.21.0</h3>\n\n### Functional Description:\nDelete multiple Upload Shares (aka Upload Accounts).\n\n### Precondition:\nUser has _"manage upload share"_ permissions on target containers.\n\n### Postcondition:\nUpload Shares are deleted.\n\n### Further Information:\nOnly the Upload Shares are removed; already uploaded files and the target container persist.',
      operationId: 'deleteUploadShares',
    },
  })
  .get('/v4/shares/uploads/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUploadShareParams,
    headers: V4Model.requestUploadShareHeaders,
    response: {
      200: 'UploadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Request Upload Share',
      description:
        "### Description:  \nRetrieve detailed information about one Upload Share (aka File Request).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Share is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestUploadShare',
    },
  })
  .put('/v4/shares/uploads/:share_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateUploadShareParams,
    headers: V4Model.updateUploadShareHeaders,
    body: 'UpdateUploadShareRequest',
    response: {
      200: 'UploadShare',
      400: V4Model.updateUploadShareResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Update Upload Share',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nUpdate existing Upload Share (aka File Request).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Share successfully updated.\n\n### Further Information:\n\n* `name` is limited to **150** characters.\n* `notes` are limited to **255** characters.\n* `password` is limited to **1024** characters.\n\nForbidden characters in passwords: [`&`, `'`, `<`, `>`]\n\nPlease keep in mind that due to various restrictions of different telecommunication providers, non-ASCII characters\nmay not be displayed correctly in short messages (SMS).",
      operationId: 'updateUploadShare',
    },
  })
  .delete('/v4/shares/uploads/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeUploadShareParams,
    headers: V4Model.removeUploadShareHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Remove Upload Share',
      description:
        "### Description:\nDelete an Upload Share (aka File Request).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Share is deleted.\n\n### Further Information:\nOnly the Upload Share is removed; already uploaded files and the target container persist.",
      operationId: 'removeUploadShare',
    },
  })
  .post('/v4/shares/uploads/:share_id/email', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.sendUploadShareLinkViaEmailParams,
    headers: V4Model.sendUploadShareLinkViaEmailHeaders,
    body: 'UploadShareLinkEmail',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Send an existing Upload Share link via email',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nSend an email to specific recipients for existing Upload Share.\n\n### Precondition:\nUser with <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Share link successfully sent.\n\n### Further Information:\n\n* Forbidden characters in the email body: [`<`, `>`]\n",
      operationId: 'sendUploadShareLinkViaEmail',
    },
  })
  .get('/v4/shares/uploads/:share_id/qr', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUploadShareQrParams,
    headers: V4Model.requestUploadShareQrHeaders,
    response: {
      200: 'UploadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['shares'],
      summary: 'Request Upload Share via QR Code',
      description:
        "### Description:  \nRetrieve detailed information about one Upload Share (aka File Request).\n\n### Precondition:\nUser has <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; manage upload share</span> permissions on target container.\n\n### Postcondition:\nUpload Share is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestUploadShareQr',
    },
  })
  .post('/v4/system/config/actions/test/ad', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.testAdConfigHeaders,
    body: 'TestActiveDirectoryConfigRequest',
    response: {
      200: 'TestActiveDirectoryConfigResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Test Active Directory configuration',
      description:
        "### Description:  \nTest Active Directory configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> of the Provider Customer required.\n\n### Postcondition:\nActive Directory configuration is returned if successful.\n\n### Further Information:\nDRACOON tries to establish a connection with the provided information.",
      operationId: 'testAdConfig',
    },
  })
  .post('/v4/system/config/actions/test/radius', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.testRadiusConfigHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
      502: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Test RADIUS server availability',
      description:
        "### Description:  \nTest RADIUS configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> of the Provider Customer required.\n\n### Postcondition:\nRADIUS configuration is returned if successful.\n\n### Further Information:\nDRACOON tries to establish a connection with the provided information.",
      operationId: 'testRadiusConfig',
    },
  })
  .get('/v4/system/config/auth/ads', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestAdConfigsHeaders,
    response: {
      200: 'ActiveDirectoryConfigList',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request list of Active Directory configurations',
      description:
        "### Description:  \nRetrieve a list of configured Active Directories.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> of the Provider Customer required.\n\n### Postcondition:\nList of Active Directory configurations is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestAdConfigs',
    },
  })
  .post('/v4/system/config/auth/ads', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createAdConfigHeaders,
    body: 'CreateActiveDirectoryConfigRequest',
    response: {
      201: 'ActiveDirectoryConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Create Active Directory configuration',
      description:
        "### Description:\nCreate a new Active Directory configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> of the Provider Customer required.\n\n### Postcondition:\nNew Active Directory configuration created.\n\n### Further Information:\nNone.",
      operationId: 'createAdConfig',
    },
  })
  .get('/v4/system/config/auth/ads/:ad_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestAdConfigParams,
    headers: V4Model.requestAdConfigHeaders,
    response: {
      200: 'ActiveDirectoryConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request Active Directory configuration',
      description:
        "### Description:  \nRetrieve the configuration of an Active Directory.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> of the Provider Customer required.\n\n### Postcondition:\nActive Directory configuration is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestAdConfig',
    },
  })
  .put('/v4/system/config/auth/ads/:ad_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateAdConfigParams,
    headers: V4Model.updateAdConfigHeaders,
    body: 'UpdateActiveDirectoryConfigRequest',
    response: {
      200: 'ActiveDirectoryConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Update Active Directory configuration',
      description:
        "### Description:  \nUpdate an existing Active Directory configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> of the Provider Customer required.\n\n### Postcondition:\nActive Directory configuration updated.\n\n### Further Information:\nNone.",
      operationId: 'updateAdConfig',
    },
  })
  .delete('/v4/system/config/auth/ads/:ad_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeAdConfigParams,
    headers: V4Model.removeAdConfigHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Remove Active Directory configuration',
      description:
        "### Description:\nDelete an existing Active Directory configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> of the Provider Customer required.\n\n### Postcondition:\nActive Directory configuration is removed.\n\n### Further Information:\nNone.",
      operationId: 'removeAdConfig',
    },
  })
  .get('/v4/system/config/auth/openid/idps', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestOpenIdIdpConfigsHeaders,
    response: {
      200: V4Model.requestOpenIdIdpConfigsResponse200,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request list of OpenID Connect IDP configurations',
      description:
        "### Description:  \nRetrieve a list of configured OpenID Connect IDPs.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nList of OpenID Connect IDP configurations is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestOpenIdIdpConfigs',
    },
  })
  .post('/v4/system/config/auth/openid/idps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createOpenIdIdpConfigHeaders,
    body: 'CreateOpenIdIdpConfigRequest',
    response: {
      201: 'OpenIdIdpConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Create OpenID Connect IDP configuration',
      description:
        "### Description:\nCreate new OpenID Connect IDP configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nNew OpenID Connect IDP configuration is created.\n\n### Further Information:\nNone.",
      operationId: 'createOpenIdIdpConfig',
    },
  })
  .get('/v4/system/config/auth/openid/idps/:idp_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestOpenIdIdpConfigParams,
    headers: V4Model.requestOpenIdIdpConfigHeaders,
    response: {
      200: 'OpenIdIdpConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request OpenID Connect IDP configuration',
      description:
        "### Description:  \nRetrieve an OpenID Connect IDP configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOpenID Connect IDP configuration is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestOpenIdIdpConfig',
    },
  })
  .put('/v4/system/config/auth/openid/idps/:idp_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateOpenIdIdpConfigParams,
    headers: V4Model.updateOpenIdIdpConfigHeaders,
    body: 'UpdateOpenIdIdpConfigRequest',
    response: {
      200: 'OpenIdIdpConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Update OpenID Connect IDP configuration',
      description:
        "### Description:  \nUpdate an existing OpenID Connect IDP configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOpenID Connect IDP configuration is updated.\n\n### Further Information:\nNone.",
      operationId: 'updateOpenIdIdpConfig',
    },
  })
  .delete('/v4/system/config/auth/openid/idps/:idp_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeOpenIdIdpConfigParams,
    headers: V4Model.removeOpenIdIdpConfigHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Remove OpenID Connect IDP configuration',
      description:
        "### Description:\nDelete an existing OpenID Connect IDP configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOpenID Connect IDP configuration is removed.\n\n### Further Information:\nNone.",
      operationId: 'removeOpenIdIdpConfig',
    },
  })
  .get('/v4/system/config/auth/radius', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestRadiusConfigHeaders,
    response: {
      200: 'RadiusConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request RADIUS configuration',
      description:
        "### Description:  \nRetrieve a RADIUS configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nRADIUS configuration is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestRadiusConfig',
    },
  })
  .put('/v4/system/config/auth/radius', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateRadiusConfigHeaders,
    body: 'RadiusConfigUpdateRequest',
    response: {
      200: 'RadiusConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Update RADIUS configuration',
      description:
        "### Description:  \nUpdate existing RADIUS configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nRADIUS configuration is updated.\n\n### Further Information:\nNone.",
      operationId: 'updateRadiusConfig',
    },
  })
  .post('/v4/system/config/auth/radius', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createRadiusConfigHeaders,
    body: 'RadiusConfigCreateRequest',
    response: {
      201: 'RadiusConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Create RADIUS configuration',
      description:
        "### Description:  \nCreate new RADIUS configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nNew RADIUS configuration is created.\n\n### Further Information:\nNone.",
      operationId: 'createRadiusConfig',
    },
  })
  .delete('/v4/system/config/auth/radius', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.removeRadiusConfigHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Remove RADIUS configuration',
      description:
        "### Description:  \nDelete existing RADIUS configuration.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nRADIUS configuration is deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeRadiusConfig',
    },
  })
  .get('/v4/system/config/oauth/clients', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestOAuthClientsQuery,
    headers: V4Model.requestOAuthClientsHeaders,
    response: {
      200: V4Model.requestOAuthClientsResponse200,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request list of OAuth clients',
      description:
        '### Description:  \nRetrieve a list of configured OAuth clients.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nList of OAuth clients is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isStandard:eq:true`  \nGet standard OAuth clients.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `isStandard` | Standard client filter | `eq` |  | `true or false` |\n| `isExternal` | External client filter | `eq` |  | `true or false` |\n| `isEnabled` | Enabled/disabled clients filter | `eq` |  | `true or false` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`clientName:desc|isStandard:asc`  \nSort by `clientName` descending **AND** `isStandard` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `clientName` | Client name |\n| `isStandard` | Is a standard client |\n| `isExternal` | Is a external client |\n| `isEnabled` | Is a enabled client |\n\n</details>',
      operationId: 'requestOAuthClients',
    },
  })
  .post('/v4/system/config/oauth/clients', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createOAuthClientHeaders,
    body: 'CreateOAuthClientRequest',
    response: {
      201: 'OAuthClient',
      400: V4Model.createOAuthClientResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Create OAuth client',
      description:
        "### Description:\nCreate a new OAuth client.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nNew OAuth client created.\n\n### Further Information:  \nClient secret **MUST** have:  \n* at least 12 characters, at most 32 characters  \n* only lower case characters, upper case characters and digits  \n* at least 1 lower case character, 1 upper case character and 1 digit  \n\nThe client secret is optional and will be generated if it is left empty.  \n\nValid grant types are:  \n* `authorization_code`  \n* `implicit`  \n* `password`  \n* `client_credentials`  \n* `refresh_token`  \n\nGrant type `client_credentials` is currently **NOT** permitted!\n\nAllowed characters for client ID are: `[a-zA-Z0-9_-]`\n\nIf grant types `authorization_code` or `implicit` are used, a\nredirect URI **MUST** be provided!\n\nDefault access token validity: **8 hours**  \nDefault refresh token validity: **30 days**\nDefault approval validity: **½ year**",
      operationId: 'createOAuthClient',
    },
  })
  .get('/v4/system/config/oauth/clients/:client_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestOAuthClientParams,
    headers: V4Model.requestOAuthClientHeaders,
    response: {
      200: 'OAuthClient',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Request OAuth client',
      description:
        "### Description:  \nRetrieve the configuration of an OAuth client.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOAuth client is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestOAuthClient',
    },
  })
  .put('/v4/system/config/oauth/clients/:client_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateOAuthClientParams,
    headers: V4Model.updateOAuthClientHeaders,
    body: 'UpdateOAuthClientRequest',
    response: {
      200: 'OAuthClient',
      400: V4Model.updateOAuthClientResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Update OAuth client',
      description:
        "### Description:  \nUpdate an existing OAuth client.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOAuth client updated.\n\n### Further Information:  \nClient secret **MUST** have:  \n* at least 12 characters, at most 32 characters  \n* only lower case characters, upper case characters and digits  \n* at least 1 lower case character, 1 upper case character and 1 digit  \n\nThe client secret is optional and will be generated if it is left empty.  \n\nValid grant types are:  \n* `authorization_code`  \n* `implicit`  \n* `password`  \n* `client_credentials`  \n* `refresh_token`  \n\nGrant type `client_credentials` is currently **NOT** permitted!\n\nIf grant types `authorization_code` or `implicit` are used, a\nredirect URI **MUST** be provided!\n",
      operationId: 'updateOAuthClient',
    },
  })
  .delete('/v4/system/config/oauth/clients/:client_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeOAuthClientParams,
    headers: V4Model.removeOAuthClientHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-auth-config'],
      summary: 'Remove OAuth client',
      description:
        "### Description:\nDelete an existing OAuth client.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOAuth client is removed.\n\n### Further Information:\nNone.",
      operationId: 'removeOAuthClient',
    },
  })
  .get('/v4/system/config/policies/classifications', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestClassificationPoliciesConfigHeaders,
    response: {
      200: 'ClassificationPoliciesConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Request classification policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.30.0</h3>\n\n### Description:  \nRetrieve a list of classification policies:\n* `shareClassificationPolicies`\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nList of configured classification policies is returned.\n\n### Further Information:\n`classificationRequiresSharePassword`: When a node has this classification or higher, it cannot be shared without a password. If the node is an encrypted file this policy has no effect. `0` means no password will be enforced.\n",
      operationId: 'requestClassificationPoliciesConfig',
    },
  })
  .put('/v4/system/config/policies/classifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.changeClassificationPoliciesConfigHeaders,
    body: 'UpdateClassificationPoliciesConfig',
    response: {
      200: 'ClassificationPoliciesConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Change classification policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.30.0</h3>\n\n### Description:\nChange current classification policies:\n* `shareClassificationPolicies`\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nClassification policies are changed.\n\n### Further Information:\n`classificationRequiresSharePassword`: When a node has this classification or higher, it cannot be shared without a password. If the node is an encrypted file this policy has no effect. `0` means no password will be enforced.\n\n",
      operationId: 'changeClassificationPoliciesConfig',
    },
  })
  .get('/v4/system/config/policies/guest_users', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestGuestUsersPoliciesConfigHeaders,
    response: {
      200: 'GuestUsersPoliciesConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Request guest user policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.40.0</h3>\n\n### Description:  \nRetrieve guest user policies.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> of the Provider Customer required.\n\n### Postcondition:\nGuest user policies are returned.\n\n### Further Information:\nNone.",
      operationId: 'requestGuestUsersPoliciesConfig',
    },
  })
  .put('/v4/system/config/policies/guest_users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.changeGuestUsersPoliciesConfigHeaders,
    body: 'UpdateGuestUsersPoliciesConfig',
    response: {
      200: 'GuestUsersPoliciesConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Change guest user policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.40.0</h3>\n\n### Description:\nChange current guest user policies.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nGuest user policies are changed.  \n\n### Further Information:\nNone.",
      operationId: 'changeGuestUsersPoliciesConfig',
    },
  })
  .get('/v4/system/config/policies/mfa', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestMfaPoliciesConfigHeaders,
    response: {
      200: 'MfaPoliciesConfig',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Request MFA policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:  \nRetrieve a list of multi-factor authentication policies.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> of the Provider Customer required.\n\n### Postcondition:\nList of configured multi-factor authentication policies is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestMfaPoliciesConfig',
    },
  })
  .put('/v4/system/config/policies/mfa', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.changeMfaPoliciesConfigHeaders,
    body: 'UpdateMfaPoliciesConfig',
    response: {
      200: 'MfaPoliciesConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Change MFA policies',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:\nChange current multi-factor authentication policies.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nMulti-factor authentication policies are changed.  \n\n### Further Information:\nNone.",
      operationId: 'changeMfaPoliciesConfig',
    },
  })
  .get('/v4/system/config/policies/passwords', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestPasswordPoliciesConfigHeaders,
    response: {
      200: 'PasswordPoliciesConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Request password policies',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.14.0</h3>\n\n### Description:  \nRetrieve a list of configured password policies for all password types:  \n* `login`\n* `shares`\n* `encryption`\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nList of configured password policies is returned.\n\n### Further Information:\nNone.\n\n### Available password policies:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Value | Password Type |\n| :--- | :--- | :--- | :--- |\n| `mustContainCharacters` | Characters which a password must contain:<br><ul><li>`alpha` - at least one alphabetical character (`uppercase` **OR** `lowercase`)<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z<br>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`uppercase` - at least one uppercase character<pre>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`lowercase` - at least one lowercase character<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z</pre></li><li>`numeric` - at least one numeric character<pre>0 1 2 3 4 5 6 7 8 9</pre></li><li>`special` - at least one special character (letters and digits excluded)<pre>! " # $ % ( ) * + , - . / : ; = ? @ [ \\ ] ^ _ { &#124; } ~</pre></li><li>`none` - none of the above</li></ul> | <ul><li>`alpha`</li><li>`uppercase`</li><li>`lowercase`</li><li>`numeric`</li><li>`special`</li><li>`none`</li></ul> | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfCharacteristicsToEnforce` | Number of characteristics to enforce.<br>e.g. from `["uppercase", "lowercase", "numeric", "special"]`<br>all 4 character sets can be enforced; but also only 2 of them | `Integer between 0 and 4` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `minLength` | Minimum number of characters a password must contain. | `Integer between 1 and 1024` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectDictionaryWords` | Determines whether a password must **NOT** contain word(s) from a dictionary.<br>In `core-service.properties` a path to directory with dictionary files (`*.txt`) can be defined<br>cf. `policies.passwords.dictionary.directory`.<br><br>If this rule gets enabled `policies.passwords.dictionary.directory` must be defined and contain dictionary files.<br>Otherwise, the rule will not have any effect on password validation process. | `true or false` | <ul><li>`login`</li><li>`shares`</li></ul> |\n| `rejectUserInfo` | Determines whether a password must **NOT** contain user info.<br>Affects user\'s **first name**, **last name**, **email** and **user name**. | `true or false` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectKeyboardPatterns` | Determines whether a password must **NOT** contain keyboard patterns.<br>e.g. `qwertz`, `asdf` (min. 4 character pattern) | `true or false` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfArchivedPasswords` | Number of passwords to archive.<br>Value `0` means that password history is disabled. | `Integer between 0 and 10` | <ul><li>`login`</li></ul> |\n| `passwordExpiration.enabled` | Determines whether password expiration is enabled. | `true or false` | <ul><li>`login`</li></ul> |\n| `maxPasswordAge` | Maximum allowed password age (in **days**) | `positive Integer` | <ul><li>`login`</li></ul> |\n| `userLockout.enabled` | Determines whether user lockout is enabled. | `true or false` | <ul><li>`login`</li></ul> |\n| `maxNumberOfLoginFailures` | Maximum allowed number of failed login attempts. | `positive Integer` | <ul><li>`login`</li></ul> |\n| `lockoutPeriod` | Amount of **minutes** a user has to wait to make another login attempt<br>after `maxNumberOfLoginFailures` has been exceeded. | `positive Integer` | <ul><li>`login`</li></ul> |\n\n</details>',
      operationId: 'requestPasswordPoliciesConfig',
    },
  })
  .put('/v4/system/config/policies/passwords', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.changePasswordPoliciesConfigHeaders,
    body: 'UpdatePasswordPoliciesConfig',
    response: {
      200: 'PasswordPoliciesConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Change password policies',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.14.0</h3>\n\n### Description:  \nChange current password policies for any password types:  \n* `login`\n* `shares`\n* `encryption`\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nPassword policies get changed.\n\n### Further Information:\nNone.\n\n### Available password policies:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Value | Recommended Value | Password Type |\n| :--- | :--- | :--- | :--- | :--- |\n| `mustContainCharacters` | Characters which a password must contain:<br><ul><li>`alpha` - at least one alphabetical character (`uppercase` **OR** `lowercase`)<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z<br>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`uppercase` - at least one uppercase character<pre>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`lowercase` - at least one lowercase character<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z</pre></li><li>`numeric` - at least one numeric character<pre>0 1 2 3 4 5 6 7 8 9</pre></li><li>`special` - at least one special character (letters and digits excluded)<pre>! " # $ % ( ) * + , - . / : ; = ? @ [ \\ ] ^ _ { &#124; } ~</pre></li><li>`none` - none of the above</li><li>`all` - combination of `uppercase`, `lowercase`, `numeric` and `special`</li></ul> | <ul><li>`alpha`</li><li>`uppercase`</li><li>`lowercase`</li><li>`numeric`</li><li>`special`</li><li>`none`</li><li>`all`</li></ul> | <ul><li>`uppercase`</li><li>`lowercase`</li><li>`numeric`</li></ul>  | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfCharacteristicsToEnforce` | Number of characteristics to enforce.<br>e.g. from `["uppercase", "lowercase", "numeric", "special"]`<br>all 4 character sets can be enforced; but also only 2 of them | `Integer between 0 and 4`<br><br>default:<ul><li>`none` - `0`</li><li>`all` - `4`</li><li>otherwise - amount of distinct values<br>cf. `mustContainCharacters` matrix</li></ul> | `3` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `minLength` | Minimum number of characters a password must contain. | `Integer between 1 and 1024` | <ul><li>`login`: `12`</li><li>`shares`: `12`</li><li>`encryption`: `14`</li></ul> | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectDictionaryWords` | Determines whether a password must **NOT** contain word(s) from a dictionary.<br>In `core-service.properties` a path to directory with dictionary files (`*.txt`) can be defined<br>cf. `policies.passwords.dictionary.directory`.<br><br>If this rule gets enabled `policies.passwords.dictionary.directory` must be defined and contain dictionary files.<br>Otherwise, the rule will not have any effect on password validation process. | `true or false` | `true` | <ul><li>`login`</li><li>`shares`</li></ul> |\n| `rejectUserInfo` | Determines whether a password must **NOT** contain user info.<br>Affects user\'s **first name**, **last name**, **email** and **user name**. | `true or false` | `true` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectKeyboardPatterns` | Determines whether a password must **NOT** contain keyboard patterns.<br>e.g. `qwertz`, `asdf` (min. 4 character pattern) | `true or false` | `true` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfArchivedPasswords` | Number of passwords to archive. | `Integer between 0 and 10`<br>Set `0` to disable password history. | `3` | <ul><li>`login`</li></ul> |\n| `passwordExpiration.enabled` | Determines whether password expiration is enabled.<br>Password expiration policy can only be enabled in context with `enforceLoginPasswordChange`. | `true or false` | `false` | <ul><li>`login`</li></ul> |\n| `maxPasswordAge` | Maximum allowed password age (in **days**) | `positive Integer` |  | <ul><li>`login`</li></ul> |\n| `userLockout.enabled` | Determines whether user lockout is enabled. | `true or false` | `true` | <ul><li>`login`</li></ul> |\n| `maxNumberOfLoginFailures` | Maximum allowed number of failed login attempts. | `positive Integer` | `5` | <ul><li>`login`</li></ul> |\n| `lockoutPeriod` | Amount of **minutes** a user has to wait to make another login attempt<br>after `maxNumberOfLoginFailures` has been exceeded. | `positive Integer` | `10` | <ul><li>`login`</li></ul> |\n\n</details>\n\n### Deprecated password policies:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Value | Recommended Value | Password Type |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`enforceLoginPasswordChange`</del> | Determines whether a login password change should be enforced for all users.<br>Only takes effect, if login password policies get stricter.<br>Use `POST /system/config/policies/passwords/enforce_change` API to enforce a login password change. | `true or false`<br>default: `false` |  | <ul><li>`login`</li></ul> |\n\n</details>\n\n### `mustContainCharacters` matrix:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n|  | `alpha` | `uppercase` | `lowercase` | `numeric` | `special` | `all` | `none` |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| `alpha` | `alpha` | `uppercase` | `lowercase` | `alpha`<br>`numeric` | `alpha`<br>`special` | `all` | `none` |\n| `uppercase` | `uppercase` | `uppercase` | `uppercase`<br>`lowercase` | `uppercase`<br>`numeric` | `uppercase`<br>`special` | `all` | `none` |\n| `lowercase` | `lowercase` | `uppercase`<br>`lowercase` | `lowercase` | `lowercase`<br>`numeric` | `lowercase`<br>`special` | `all` | `none` |\n| `numeric` | `alpha`<br>`numeric` | `uppercase`<br>`numeric` | `lowercase`<br>`numeric` | `numeric` | `numeric`<br>`special` | `all` | `none` |\n| `special` | `alpha`<br>`special` | `uppercase`<br>`special` | `lowercase`<br>`special` | `numeric`<br>`special` | `special` | `all` | `none` |\n| `all` | `all` | `all` | `all` | `all` | `all` | `all` | `none` |\n| `none` | `none` | `none` |  `none` | `none` | `none` | `none` | `none` |\n\n</details>',
      operationId: 'changePasswordPoliciesConfig',
    },
  })
  .post('/v4/system/config/policies/passwords/enforce_change', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.enforceLoginPasswordChangeHeaders,
    response: {
      200: t.Void(),
      204: t.Void(),
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Enforce login password change for all users',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nEnforce login password change for all users.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nLogin password change is enforced.\nEvery user has to change their login password at next login.\n\n### Further Information:\nNone.",
      operationId: 'enforceLoginPasswordChange',
    },
  })
  .get('/v4/system/config/policies/passwords/:password_type', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestPasswordPoliciesForPasswordTypeParams,
    headers: V4Model.requestPasswordPoliciesForPasswordTypeHeaders,
    response: {
      200: 'PasswordPoliciesConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-policies-config'],
      summary: 'Request password policies for a certain password type',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.14.0</h3>\n\n### Description:  \nRetrieve a list of configured password policies for a certain password type:  \n* `login`\n* `shares`\n* `encryption`\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nList of configured password policies is returned.\n\n### Further Information:\nNone.\n\n### Available password policies:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Name | Description | Value | Password Type |\n| :--- | :--- | :--- | :--- |\n| `mustContainCharacters` | Characters which a password must contain:<br><ul><li>`alpha` - at least one alphabetical character (`uppercase` **OR** `lowercase`)<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z<br>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`uppercase` - at least one uppercase character<pre>A B C D E F G H I J K L M N O P Q R S T U V W X Y Z</pre></li><li>`lowercase` - at least one lowercase character<pre>a b c d e f g h i j k l m n o p q r s t u v w x y z</pre></li><li>`numeric` - at least one numeric character<pre>0 1 2 3 4 5 6 7 8 9</pre></li><li>`special` - at least one special character (letters and digits excluded)<pre>! " # $ % ( ) * + , - . / : ; = ? @ [ \\ ] ^ _ { &#124; } ~</pre></li><li>`none` - none of the above</li></ul> | <ul><li>`alpha`</li><li>`uppercase`</li><li>`lowercase`</li><li>`numeric`</li><li>`special`</li><li>`none`</li></ul> | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfCharacteristicsToEnforce` | Number of characteristics to enforce.<br>e.g. from `["uppercase", "lowercase", "numeric", "special"]`<br>all 4 character sets can be enforced; but also only 2 of them | `Integer between 0 and 4` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `minLength` | Minimum number of characters a password must contain. | `Integer between 1 and 1024` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectDictionaryWords` | Determines whether a password must **NOT** contain word(s) from a dictionary.<br>In `core-service.properties` a path to directory with dictionary files (`*.txt`) can be defined<br>cf. `policies.passwords.dictionary.directory`.<br><br>If this rule gets enabled `policies.passwords.dictionary.directory` must be defined and contain dictionary files.<br>Otherwise, the rule will not have any effect on password validation process. | `true or false` | <ul><li>`login`</li><li>`shares`</li></ul> |\n| `rejectUserInfo` | Determines whether a password must **NOT** contain user info.<br>Affects user\'s **first name**, **last name**, **email** and **user name**. | `true or false` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `rejectKeyboardPatterns` | Determines whether a password must **NOT** contain keyboard patterns.<br>e.g. `qwertz`, `asdf` (min. 4 character pattern) | `true or false` | <ul><li>`login`</li><li>`shares`</li><li>`encryption`</li></ul> |\n| `numberOfArchivedPasswords` | Number of passwords to archive.<br>Value `0` means that password history is disabled. | `Integer between 0 and 10` | <ul><li>`login`</li></ul> |\n| `passwordExpiration.enabled` | Determines whether password expiration is enabled. | `true or false` | <ul><li>`login`</li></ul> |\n| `maxPasswordAge` | Maximum allowed password age (in **days**) | `positive Integer` | <ul><li>`login`</li></ul> |\n| `userLockout.enabled` | Determines whether user lockout is enabled. | `true or false` | <ul><li>`login`</li></ul> |\n| `maxNumberOfLoginFailures` | Maximum allowed number of failed login attempts. | `positive Integer` | <ul><li>`login`</li></ul> |\n| `lockoutPeriod` | Amount of **minutes** a user has to wait to make another login attempt<br>after `maxNumberOfLoginFailures` has been exceeded. | `positive Integer` | <ul><li>`login`</li></ul> |\n\n</details>',
      operationId: 'requestPasswordPoliciesForPasswordType',
    },
  })
  .get('/v4/system/config/settings/auth', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestAuthConfigHeaders,
    response: {
      200: 'AuthConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Request authentication settings',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON authentication configuration entry point.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nReturns a list of configurable authentication methods.\n\n### Further Information:\nAuthentication methods are sorted by priority attribute.  \nSmaller values have higher priority.  \nAuthentication method with highest priority is considered as default.  \nPriority **MUST** be a positive value.\n\n### Configurable authentication settings:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Authentication Method | Description |\n| :--- | :--- |\n| `basic` | **Basic** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their credentials stored in the database.<br>Formerly known as `sql`. |\n| `active_directory` | **Active Directory** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their Active Directory credentials. |\n| `radius` | **RADIUS** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their RADIUS username, their PIN and a token password. |\n| `openid` | **OpenID Connect** authentication globally allowed.This option **MUST** be activated to allow users to log in with their OpenID Connect identity. |\n\n</details>",
      operationId: 'requestAuthConfig',
    },
  })
  .put('/v4/system/config/settings/auth', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateAuthConfigHeaders,
    body: 'AuthConfig',
    response: {
      200: 'AuthConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Update authentication settings',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON authentication configuration entry point.  \nChange configurable authentication settings.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOne or more authentication methods gets changed.\n\n### Further Information:\nAuthentication methods are sorted by priority attribute.  \nSmaller values have higher priority.  \nAuthentication method with highest priority is considered as default.  \nPriority **MUST** be a positive value.\n\n### Configurable authentication settings:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Authentication Method | Description |\n| :--- | :--- |\n| `basic` | **Basic** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their credentials stored in the database.<br>Formerly known as `sql`. |\n| `active_directory` | **Active Directory** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their Active Directory credentials. |\n| `radius` | **RADIUS** authentication globally allowed.<br>This option **MUST** be activated to allow users to log in with their RADIUS username, their PIN and a token password. |\n| `openid` | **OpenID Connect** authentication globally allowed.This option **MUST** be activated to allow users to log in with their OpenID Connect identity. |\n\n</details>",
      operationId: 'updateAuthConfig',
    },
  })
  .get('/v4/system/config/settings/defaults', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSystemDefaultsHeaders,
    response: {
      200: 'SystemDefaults',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Request system defaults',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON system defaults configuration entry point.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nReturns a list of configurable system default values.\n\n### Further Information:\nNone.\n\n### Configurable default values\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `languageDefault` | Defines which language should be default. | `ISO 639-1 code` |\n| `downloadShareDefaultExpirationPeriod` | Default expiration period for Download Shares in _days_. | `Integer between 0 and 9999` |\n| `uploadShareDefaultExpirationPeriod` | Default expiration period for Upload Shares in _days_. | `Integer between 0 and 9999` |\n| `fileDefaultExpirationPeriod` | Default expiration period for all uploaded files in _days_. | `Integer between 0 and 9999` |\n| `nonmemberViewerDefault` | Defines if new users get the role _Non Member Viewer_ by default | `true or false` |\n\n</details>",
      operationId: 'requestSystemDefaults',
    },
  })
  .put('/v4/system/config/settings/defaults', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateSystemDefaultsHeaders,
    body: 'UpdateSystemDefaults',
    response: {
      200: 'SystemDefaults',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Update system defaults',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON system defaults configuration entry point.  \nChange configurable system default values.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOne or more system default values gets changed.\n\n### Further Information:\nNone.\n\n### Configurable default values\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `languageDefault` | Defines which language should be default. | `ISO 639-1 code` |\n| `downloadShareDefaultExpirationPeriod` | Default expiration period for Download Shares in _days_. | `Integer between 0 and 9999`<br>Set `0` to disable. |\n| `uploadShareDefaultExpirationPeriod` | Default expiration period for Upload Shares in _days_. | `Integer between 0 and 9999`<br>Set `0` to disable. |\n| `fileDefaultExpirationPeriod` | Default expiration period for all uploaded files in _days_. | `Integer between 0 and 9999`<br>Set `0` to disable. |\n| `nonmemberViewerDefault` | Defines if new users get the role _Non Member Viewer_ by default | `true or false` |\n\n</details>",
      operationId: 'updateSystemDefaults',
    },
  })
  .get('/v4/system/config/settings/eventlog', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestEventlogConfigHeaders,
    response: {
      200: 'EventlogConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Request eventlog settings',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON eventlog configuration entry point.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nReturns a list of configurable eventlog settings.\n\n### Further Information:\nNone.\n\n### Configurable eventlog settings:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `enabled` | Determines whether eventlog is enabled. | `true or false` |\n| `retentionPeriod` | Retention period (in _days_) of eventlog entries.<br>After that period, all entries are deleted. | `Integer between 0 and 9999`<br>If set to `0`: no logs are deleted |\n| `logIpEnabled` | Determines whether user’s IP address is logged. | `true or false` |\n\n</details>",
      operationId: 'requestEventlogConfig',
    },
  })
  .put('/v4/system/config/settings/eventlog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateEventlogConfigHeaders,
    body: 'UpdateEventlogConfig',
    response: {
      200: 'EventlogConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Update eventlog settings',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON eventlog configuration entry point.  \nChange configurable eventlog settings.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOne or more eventlog settings gets changed.\n\n### Further Information:\nNone.\n\n### Configurable eventlog settings:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `enabled` | Determines whether eventlog is enabled. | `true or false` |\n| `retentionPeriod` | Retention period (in _days_) of eventlog entries.<br>After that period, all entries are deleted. | `Integer between 0 and 9999`<br>If set to `0`: no logs are deleted<br>Recommended value: 7 |\n| `logIpEnabled` | Determines whether user’s IP address is logged. | `true or false` |\n\n</details>",
      operationId: 'updateEventlogConfig',
    },
  })
  .get('/v4/system/config/settings/general', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestGeneralSettingsHeaders,
    response: {
      200: 'GeneralSettings',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Request general settings',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON general settings configuration entry point.  \n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nReturns a list of configurable general settings.\n\n### Further Information:\n\n### Auth token restrictions:\n\nA restriction is a lower bound for a token timeout and defines a duration after which a token is invalidated when it wasn\'t used.  \nThe access/refresh token validity duration of the client is the upper bound. A token is invalidated - in any case - when it has passed.  \n\nAuth token restrictions are enabled by default.\n\n* Default access token validity: **2 hours**  \n* Default refresh token validity: **30 days**\n\n### Configurable general settings:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `sharePasswordSmsEnabled` | Determines whether sending of share passwords via SMS is allowed. | `true or false` |\n| `cryptoEnabled` | Determines whether client-side encryption is enabled.<br>Can only be enabled once; disabling is **NOT** possible. | `true or false` |\n| `emailNotificationButtonEnabled` | Determines whether email notification button is enabled. | `true or false` |\n| `eulaEnabled` | Determines whether EULA is enabled.<br>Each user has to confirm the EULA at first login. | `true or false` |\n| `useS3Storage` | Defines if S3 is used as storage backend.<br>Can only be enabled once; disabling is **NOT** possible. | `true or false` |\n| `s3TagsEnabled` | Determines whether S3 tags are enabled | `true or false` |\n| `authTokenRestrictions` | Determines auth token restrictions. (e.g. restricted access token validity) | `object` |\n\n</details>\n\n### Deprecated configurable general settings:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting                           | Description | Value |\n|:----------------------------------| :--- | :--- |\n| <del>`mediaServerEnabled`</del>   | Determines whether media server is enabled.<br>Returns boolean value dependent on conjunction of `mediaServerConfigEnabled` AND `mediaServerEnabled` | `true or false` |\n| <del>`weakPasswordEnabled`</del>  | Determines whether weak password is allowed.<br>Use `GET /system/config/policies/passwords` API to get configured password policies. | `true or false` |\n| <del>`hideLoginInputFields`</del> | Determines whether input fields for login should be enabled | `true or false` |\n\n</details>',
      operationId: 'requestGeneralSettings',
    },
  })
  .put('/v4/system/config/settings/general', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateGeneralSettingsHeaders,
    body: 'UpdateGeneralSettings',
    response: {
      200: 'GeneralSettings',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Update general settings',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON general settings configuration entry point.  \nChange configurable general settings.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOne or more general settings gets changed.\n\n### Further Information:\nAuth token restrictions are enabled by default.\n    \n* Default access token validity: **2 hours**  \n* Default refresh token validity: **30 days**\n\n### Configurable general settings:\n<details open style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `sharePasswordSmsEnabled` | Determines whether sending of share passwords via SMS is allowed. | `true or false` |\n| `cryptoEnabled` | Determines whether client-side encryption is enabled.<br>Can only be enabled once; disabling is **NOT** possible. | `true or false` |\n| `emailNotificationButtonEnabled` | Determines whether email notification button is enabled. | `true or false` |\n| `eulaEnabled` | Determines whether EULA is enabled.<br>Each user has to confirm the EULA at first login. | `true or false` |\n| `s3TagsEnabled` | Determines whether S3 tags are enabled | `true or false` |\n| `authTokenRestrictions` | Determines auth token restrictions. (e.g. restricted access token validity) | `object` |\n\n</details>\n\n### Deprecated configurable general settings:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Setting                           | Description | Value |\n|:----------------------------------| :--- | :--- |\n| <del>`mediaServerEnabled`</del>   | Determines whether media server is enabled.<br>**CANNOT** be enabled if media server configuration is disabled in `core-service.properties`.<br>Check `mediaServerConfigEnabled` with `GET /system/config/settings/infrastructure`. | `true or false` |\n| <del>`weakPasswordEnabled`</del>  | Determines whether weak password is allowed.<br>Use `PUT /system/config/policies/passwords` API to change configured password policies. | `true or false` |\n| <del>`hideLoginInputFields`</del> | Determines whether input fields for login should be enabled | `true or false` |\n\n</details>',
      operationId: 'updateGeneralSettings',
    },
  })
  .get('/v4/system/config/settings/infrastructure', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestInfrastructurePropertiesHeaders,
    response: {
      200: 'InfrastructureProperties',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Request infrastructure properties',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON infrastructure properties entry point.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nReturns a list of read-only infrastructure properties.\n\n### Further Information:\nSource: `core-service.properties`\n\n### Read-only infrastructure properties:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `smsConfigEnabled` | Determines whether sending of share passwords via SMS is **system-wide** enabled. | `true or false` |\n| `mediaServerConfigEnabled` | Determines whether media server is **system-wide** enabled. | `true or false` |\n| `s3DefaultRegion` | Suggested S3 region | `Region name` |\n| `s3EnforceDirectUpload` | Enforce direct upload to S3 | `true or false` |\n| `dracoonCloud` | Determines if the **DRACOON Core** is deployed in the cloud environment | `true or false` |\n| `tenantUuid` | Current tenant UUID | `UUID` |\n\n</details>",
      operationId: 'requestInfrastructureProperties',
    },
  })
  .get('/v4/system/config/settings/syslog', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestSyslogConfigHeaders,
    response: {
      200: 'SyslogConfig',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Request syslog settings',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON syslog configuration entry point.  \n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nReturns a list of configurable syslog settings.\n\n### Further Information:\nNone.\n\n### Configurable syslog settings:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `enabled` | Determines whether syslog is enabled. | `true or false` |\n| `host` | Syslog server (IP or FQDN) | `DNS name or IPv4 of a syslog server` |\n| `port` | Syslog server port | `Valid port number` |\n| `protocol` | Protocol to connect to syslog server | `TCP or UDP` |\n| `logIpEnabled` | Determines whether user’s IP address is logged. | `true or false` |\n\n</details>",
      operationId: 'requestSyslogConfig',
    },
  })
  .put('/v4/system/config/settings/syslog', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateSyslogConfigHeaders,
    body: 'UpdateSyslogConfig',
    response: {
      200: 'SyslogConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-settings-config'],
      summary: 'Update syslog settings',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.6.0</h3>\n\n### Description:  \nDRACOON syslog configuration entry point.  \nChange configurable syslog settings.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nOne or more syslog settings gets changed.\n\n### Further Information:\nNone.\n\n### Configurable syslog settings:\n<details open style=\"padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;\">\n<summary style=\"cursor: pointer; outline: none\"><strong>Expand</strong></summary>\n\n| Setting | Description | Value |\n| :--- | :--- | :--- |\n| `enabled` | Set `true` to enable syslog. | `true or false` |\n| `host` | Syslog server (IP or FQDN) | `DNS name or IPv4 of a syslog server` |\n| `port` | Syslog server port | `Valid port number` |\n| `protocol` | Protocol to connect to syslog server | `TCP or UDP` |\n| `logIpEnabled` | Determines whether user’s IP address is logged. | `true or false` |\n\n</details>",
      operationId: 'updateSyslogConfig',
    },
  })
  .get('/v4/system/config/storage/s3', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.request3ConfigHeaders,
    response: {
      200: 'S3Config',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Request S3 storage configuration',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.3.0</h3>\n\n### Description:  \nRetrieve S3 configuration.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nS3 configuration is returned.\n\n### Further Information:\nNone.\n\n### Virtual hosted style access\n\nExample: https://<span style="color:red;">bucket-name</span>.s3.<span style="color:red;">region</span>.amazonaws.com/<span style="color:red;">key-name</span>\n',
      operationId: 'request3Config',
    },
  })
  .put('/v4/system/config/storage/s3', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateS3ConfigHeaders,
    body: 'S3ConfigUpdateRequest',
    response: {
      200: 'S3Config',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Update S3 storage configuration',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.3.0</h3>\n\n### Description:  \nUpdate existing S3 configuration.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nS3 configuration is updated.\n\n### Further Information:\nForbidden characters in bucket names: [`.`]  \n`bucketName` and `endpointUrl` are deprecated, use `bucketUrl` instead.\n\n### Virtual hosted style access\n\nExample: https://<span style="color:red;">bucket-name</span>.s3.<span style="color:red;">region</span>.amazonaws.com/<span style="color:red;">key-name</span>\n',
      operationId: 'updateS3Config',
    },
  })
  .post('/v4/system/config/storage/s3', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createS3ConfigHeaders,
    body: 'S3ConfigCreateRequest',
    response: {
      201: 'S3Config',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Create S3 storage configuration',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.3.0</h3>\n\n### Description:  \nCreate new S3 configuration.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change global config</span> and\nrole <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nNew S3 configuration is created.\n\n### Further Information:\nForbidden characters in bucket names: [`.`]  \n`bucketName` and `endpointUrl` are deprecated, use `bucketUrl` instead.\n\n### Virtual hosted style access\n\nExample: https://<span style="color:red;">bucket-name</span>.s3.<span style="color:red;">region</span>.amazonaws.com/<span style="color:red;">key-name</span>\n',
      operationId: 'createS3Config',
    },
  })
  .get('/v4/system/config/storage/s3/tags', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestS3TagListHeaders,
    response: {
      200: 'S3TagList',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Request list of configured S3 tags',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nRetrieve all configured S3 tags.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nS3 tags are returned.\n\n### Further Information:\nAn empty list is returned if no S3 tags are found / configured.",
      operationId: 'requestS3TagList',
    },
  })
  .post('/v4/system/config/storage/s3/tags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createS3TagHeaders,
    body: 'S3TagCreateRequest',
    response: {
      201: 'S3Tag',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Create S3 tag',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nCreate new S3 tag.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nNew S3 tag is created.\n\n### Further Information:\n* Maximum key length: **128** characters.  \n* Maximum value length: **256** characters.  \n* Both S3 tag key and value are **case-sensitive** strings.  \n* Maximum of **20 mandatory S3 tags** is allowed.",
      operationId: 'createS3Tag',
    },
  })
  .get('/v4/system/config/storage/s3/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestS3TagParams,
    headers: V4Model.requestS3TagHeaders,
    response: {
      200: 'S3Tag',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Request S3 tag',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nRetrieve single S3 tag.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nS3 tag is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestS3Tag',
    },
  })
  .delete('/v4/system/config/storage/s3/tags/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeS3TagParams,
    headers: V4Model.removeS3TagHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['system-storage-config'],
      summary: 'Remove S3 tag',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.9.0</h3>\n\n### Description:  \nDelete S3 tag.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change global config</span> and\nrole <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128100; Config Manager</span> of the Provider Customer required.\n\n### Postcondition:\nS3 tag gets deleted.\n\n### Further Information:\nNone.",
      operationId: 'removeS3Tag',
    },
  })
  .put('/v4/uploads/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.completeFileUploadByTokenParams,
    headers: V4Model.completeFileUploadByTokenHeaders,
    body: 'CompleteUploadRequest',
    response: {
      201: 'Node',
      202: 'Node',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['uploads'],
      summary: 'Complete file upload',
      description:
        '### Description:\nFinish uploading a file.\n\n### Precondition:\nValid upload token.\n\n### Postcondition:\nFile created.\n\n### Further Information:\nThe provided file name might be changed in accordance with the resolution strategy:\n\n* **autorename**: changes the file name and adds a number to avoid conflicts.\n* **overwrite**: deletes any old file with the same file name.\n* **fail**: returns an error; in this case, another `PUT` request with a different file name may be sent.\n\nPlease ensure that all chunks have been transferred correctly before finishing the upload.\n\nDownload share id (if exists) gets changed if:\n- node with the same name exists in the target container\n- `resolutionStrategy` is `overwrite`\n- `keepShareLinks` is `true`',
      operationId: 'completeFileUploadByToken',
    },
  })
  .post('/v4/uploads/:token', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.uploadFileByTokenAsMultipart_1Params,
    headers: V4Model.uploadFileByTokenAsMultipart_1Headers,
    body: V4Model.uploadFileByTokenAsMultipart_1Body,
    response: {
      200: 'ChunkUploadResponse',
      201: 'ChunkUploadResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['uploads'],
      summary: 'Upload file',
      description:
        '### Description:  \nUpload a (chunk of a) file.\n\n### Precondition:\nValid upload token.\n\n### Postcondition:\nChunk uploaded.\n\n### Further Information:\nRange requests are supported.  \n\nFollowing `Content-Types` are supported by this API:\n* `multipart/form-data`\n* provided `Content-Type`\n\nFor both file upload types set the correct `Content-Type` header and body.  \n\n### Examples:  \n\n* `multipart/form-data`\n```\nPOST /api/v4/uploads/{token} HTTP/1.1\n\nHeader:\n...\nContent-Type: multipart/form-data; boundary=----WebKitFormBoundary7MA4YWxkTrZu0gW\n...\n\nBody:\n------WebKitFormBoundary7MA4YWxkTrZu0gW\nContent-Disposition: form-data; name="file"; filename="file.txt"\nContent-Type: text/plain\n\nContent of file.txt\n------WebKitFormBoundary7MA4YWxkTrZu0gW--\n```\n\n* any other `Content-Type` \n```\nPOST /api/v4/uploads/{token} HTTP/1.1\n\nHeader:\n...\nContent-Type: { ... }\n...\n\nBody:\nraw content\n```\n',
      operationId: 'uploadFileByTokenAsMultipart_1',
    },
  })
  .delete('/v4/uploads/:token', ({ params }) => { throw new Error('Not implemented') }, {
    params: V4Model.cancelFileUploadByTokenParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      507: 'ErrorResponse',
    },
    detail: {
      tags: ['uploads'],
      summary: 'Cancel file upload',
      description:
        '### Description:\nCancel file upload.\n\n### Precondition:\nValid upload token.\n\n### Postcondition:\nUpload canceled, token invalidated and all already transfered chunks removed.\n\n### Further Information:\nIt is recommended to notify the API about cancelled uploads if possible.',
      operationId: 'cancelFileUploadByToken',
    },
  })
  .get('/v4/user/account', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestUserInfoQuery,
    headers: V4Model.requestUserInfoHeaders,
    response: { 200: 'UserAccount', 401: 'ErrorResponse', 406: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'Request user account information',
      description:
        "### Description:  \nRetrieves all information regarding the current user's account.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nUser information is returned.\n\n### Further Information:\nSetting the query parameter `more_info` to `true`, causes the API to return more details e.g. the user's groups.  \n\n`customer` (`CustomerData`) attribute in `UserAccount` response model is deprecated. Please use response from `GET /user/account/customer` instead.",
      operationId: 'requestUserInfo',
    },
  })
  .put('/v4/user/account', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateUserAccountHeaders,
    body: 'UpdateUserAccountRequest',
    response: {
      200: 'UserAccount',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Update user account',
      description:
        "### Description:  \nUpdate current user's account.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nUser's account is updated.\n\n### Further Information:\n* All input fields are limited to **150** characters.  \n* **All** characters are allowed.  \n\n`customer` (`CustomerData`) attribute in `UserAccount` response model is deprecated. Please use response from `GET /user/account/customer` instead.",
      operationId: 'updateUserAccount',
    },
  })
  .get('/v4/user/account/avatar', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestAvatarHeaders,
    response: { 200: 'Avatar', 401: 'ErrorResponse', 406: 'ErrorResponse', 412: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'Request avatar',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nGet the avatar.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nAvatar is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestAvatar',
    },
  })
  .post('/v4/user/account/avatar', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.uploadAvatarAsMultipartHeaders,
    body: V4Model.uploadAvatarAsMultipartBody,
    response: {
      201: 'Avatar',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Change avatar',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:\nChange the avatar.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nAvatar is changed.\n\n### Further Information:\n* Media type **MUST** be `jpeg` or `png`\n* File size **MUST** bei less than `5 MB`\n* Dimensions **MUST** be `256x256 px`",
      operationId: 'uploadAvatarAsMultipart',
    },
  })
  .delete('/v4/user/account/avatar', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.resetAvatarHeaders,
    response: { 200: 'Avatar', 401: 'ErrorResponse', 406: 'ErrorResponse', 412: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'Reset avatar',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.11.0</h3>\n\n### Description:  \nReset (custom) avatar to default avatar.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\n* User's avatar gets deleted.  \n* Default avatar is set.\n\n### Further Information:\nNone.",
      operationId: 'resetAvatar',
    },
  })
  .get('/v4/user/account/customer', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestCustomerInfoHeaders,
    response: {
      200: 'CustomerData',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request customer information for user',
      description:
        '### Description:  \nUse this API to get: \n* customer name\n* used / free space\n* used / available\n* user account info\n\nof the according customer.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nCustomer information is returned.\n\n### Further Information:\nNone.',
      operationId: 'requestCustomerInfo',
    },
  })
  .put('/v4/user/account/customer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.enableCustomerEncryptionHeaders,
    body: 'EnableCustomerEncryptionRequest',
    response: {
      200: 'CustomerData',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Activate client-side encryption for customer',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.24.0</h3>\n\n### Use `POST /settings/keypair` API\n\n### Description:  \nActivate client-side encryption for according customer.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change config</span> required.\n\n### Postcondition:\nClient-side encryption is enabled.\n\n### Further Information:\nSets the ability for this customer to encrypt rooms.  \nOnce enabled on customer level, it **CANNOT** be unset.  \nOn activation, a customer rescue key pair **MUST** be set.",
      operationId: 'enableCustomerEncryption',
    },
  })
  .get('/v4/user/account/customer/keypair', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestCustomerKeyPairHeaders,
    response: {
      200: 'UserKeyPairContainer',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: "Request customer's key pair",
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.24.0</h3>\n\n### Use `GET /settings/keypair` API\n\n### Description:  \nRetrieve the customer rescue key pair.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nKey pair is returned.\n\n### Further Information:\nThe private key is password-based encrypted with `AES256` / `PBKDF2`.",
      operationId: 'requestCustomerKeyPair',
    },
  })
  .get('/v4/user/account/keypair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestUserKeyPairQuery,
    headers: V4Model.requestUserKeyPairHeaders,
    response: {
      200: 'UserKeyPairContainer',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: "Request user's key pair",
      description:
        '### Description:  \nRetrieve the user key pair.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nKey pair is returned. \n\n### Further Information:\nThe private key is password-based encrypted with `AES256` / `PBKDF2`.',
      operationId: 'requestUserKeyPair',
    },
  })
  .post('/v4/user/account/keypair', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.setUserKeyPairHeaders,
    body: 'UserKeyPairContainer',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: "Set user's key pair",
      description:
        '### Description:  \nSet the user key pair.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nKey pair is set.\n\n### Further Information:\nOverwriting an existing key pair is **NOT** possible.  \nPlease delete the existing key pair first.  \nThe private key is password-based encrypted with `AES256` / `PBKDF2`.',
      operationId: 'setUserKeyPair',
    },
  })
  .delete('/v4/user/account/keypair', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.removeUserKeyPairQuery,
    headers: V4Model.removeUserKeyPairHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: "Remove user's key pair",
      description:
        '### Description:  \nDelete user key pair.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nKey pair is deleted.\n\n### Further Information:\nIf parameter `version` is not set and two key versions exist, this API deletes version A.      \nIf two keys with the same version are set, this API deletes the older one.\n\nThis will also remove all file keys that were encrypted with the user public key.\nIf the user had exclusive access to some files, those are removed as well since decrypting them became impossible.',
      operationId: 'removeUserKeyPair',
    },
  })
  .get('/v4/user/account/keypairs', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestUserKeyPairsHeaders,
    response: {
      200: V4Model.requestUserKeyPairsResponse200,
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request all user key pairs',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nRetrieve all user key pairs to allow re-encrypting file keys without need for a second distributor.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of key pairs is returned. \n\n### Further Information:\nNone.",
      operationId: 'requestUserKeyPairs',
    },
  })
  .post('/v4/user/account/keypairs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createAndPreserveUserKeyPairHeaders,
    body: 'CreateKeyPairRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Create key pair and preserve copy of old private key',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nCreate user key pair and preserve copy of old private key.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nKey pair is created.  \nCopy of old private key is preserved.\n\n### Further Information:\nYou can submit your old private key, encrypted with your current password.  \nThis allows migrating file keys encrypted with your old key pair to the new one.",
      operationId: 'createAndPreserveUserKeyPair',
    },
  })
  .get('/v4/user/account/mfa', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.getMfaStatusForUserHeaders,
    response: {
      200: 'UserMfaStatusResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: "Request information about the user's mfa status",
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:\nRequest information about the user's mfa status\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nNone.\n\n### Further Information:\nNone.",
      operationId: 'getMfaStatusForUser',
    },
  })
  .delete('/v4/user/account/mfa', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.useEmergencyCodeQuery,
    headers: V4Model.useEmergencyCodeHeaders,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Using emergency-code',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:\nUsing emergency code for login\n\n### Precondition:\nUser has MFA enabled and is already logged in with account/pw (aka pre-Auth-Role)\n\n### Postcondition:\nAll MFA-setups for the user are deleted.\n\n### Further Information:\n\n\n",
      operationId: 'useEmergencyCode',
    },
  })
  .get('/v4/user/account/mfa/totp', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.getTotpSetupInformationHeaders,
    response: {
      201: 'TotpSetupResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request information to setup TOTP as second authentication factor',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:  \nGet setup information for multi-factor authentication (TOTP).\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nNone. \n\n### Further Information:\nNone.",
      operationId: 'getTotpSetupInformation',
    },
  })
  .post('/v4/user/account/mfa/totp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.confirmTotpSetupHeaders,
    body: 'MfaTotpConfirmationRequest',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Confirm second factor TOTP setup with a generated OTP',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:\nConfirm second factor TOTP setup with a generated OTP.\n\n### Precondition:\nAuthenticated user  \n\n### Postcondition:\nSecond factor TOTP is enabled.\n\n### Further Information:\nNone.",
      operationId: 'confirmTotpSetup',
    },
  })
  .delete('/v4/user/account/mfa/totp/:id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.deleteMfaTotpSetupParams,
    query: V4Model.deleteMfaTotpSetupQuery,
    headers: V4Model.deleteMfaTotpSetupHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Disable a MFA TOTP setup with generated OTP',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:  \nDelete multi-factor authentication TOTP setup with a valid OTP code.\n\n### Precondition:\nAuthenticated user  \nMulti-factor authentication is **NOT** enforced\n\n### Postcondition:\nSecond factor TOTP is disabled.\n\n### Further Information:\nNone.",
      operationId: 'deleteMfaTotpSetup',
    },
  })
  .put('/v4/user/account/password', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.changeUserPasswordHeaders,
    body: 'ChangeUserPasswordRequest',
    response: {
      204: t.Void(),
      400: V4Model.changeUserPasswordResponse400,
      401: 'ErrorResponse',
      406: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: "Change user's password",
      description:
        "### Description:\nChange the user's password.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nUser's password is changed.\n\n### Further Information:\nThe password **MUST** comply to configured password policies.  \n\nForbidden characters in passwords: [`&`, `'`, `<`, `>`]",
      operationId: 'changeUserPassword',
    },
  })
  .post('/v4/user/logout', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.logoutQuery,
    headers: V4Model.logoutHeaders,
    response: { 204: t.Void(), 401: 'ErrorResponse', 406: 'ErrorResponse', 412: 'ErrorResponse' },
    detail: {
      tags: ['user'],
      summary: 'Invalidate authentication token',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.12.0</h3>\n\n### Description:  \nLog out a user.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\n* User is logged out  \n* Authentication token gets invalidated.\n\n### Further Information:\nNone.",
      operationId: 'logout',
    },
  })
  .get('/v4/user/notifications/config', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.requestListOfNotificationConfigsHeaders,
    response: {
      200: 'NotificationConfigList',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request list of notification configurations',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nRetrieve a list of notification configurations for current user. \n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of available notification configurations is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestListOfNotificationConfigs',
    },
  })
  .put('/v4/user/notifications/config/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateNotificationConfigParams,
    headers: V4Model.updateNotificationConfigHeaders,
    body: 'NotificationConfigChangeRequest',
    response: {
      200: 'NotificationConfig',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Update notification configuration',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nUpdate notification configuration for current user. \n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nNotification configuration is updated.\n\n### Further Information:\nLeave `channelIds` empty to disable notifications.",
      operationId: 'updateNotificationConfig',
    },
  })
  .get('/v4/user/oauth/approvals', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestOAuthApprovalsQuery,
    headers: V4Model.requestOAuthApprovalsHeaders,
    response: {
      200: V4Model.requestOAuthApprovalsResponse200,
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request list of OAuth client approvals',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.22.0</h3>\n\n### Functional Description:  \nRetrieve information about all OAuth client approvals.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nNone.\n\n### Further Information:\nNone.\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`clientName:desc`  \nSort by `clientName` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `clientName` | Client name |\n\n</details>',
      operationId: 'requestOAuthApprovals',
    },
  })
  .delete('/v4/user/oauth/approvals/:client_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeOAuthApprovalParams,
    headers: V4Model.removeOAuthApprovalHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Remove OAuth client approval',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.22.0</h3>\n\n### Functional Description:\nDelete an OAuth client approval.\n\n### Precondition:\nAuthenticated user and valid client ID\n\n### Postcondition:\nOAuth Client approval is revoked.\n\n### Further Information:\nNone.",
      operationId: 'removeOAuthApproval',
    },
  })
  .get('/v4/user/oauth/authorizations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestOAuthAuthorizationsQuery,
    headers: V4Model.requestOAuthAuthorizationsHeaders,
    response: {
      200: V4Model.requestOAuthAuthorizationsResponse200,
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request list of OAuth client authorizations',
      description:
        '### Description:  \nRetrieve information about all OAuth client authorizations.\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of OAuth client authorizations is returned.\n\n### Further Information:\n\n### Filtering:\nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isStandard:eq:true`  \nGet standard OAuth clients.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `isStandard` | Standard client filter | `eq` |  | `true or false` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`clientName:desc`  \nSort by `clientName` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `clientName` | Client name |\n\n</details>',
      operationId: 'requestOAuthAuthorizations',
    },
  })
  .delete('/v4/user/oauth/authorizations/:client_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeOAuthAuthorizationsParams,
    headers: V4Model.removeOAuthAuthorizationsHeaders,
    response: {
      204: t.Void(),
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Remove all OAuth authorizations of a client',
      description:
        '### Description:\nDelete all authorizations of a client.\n\n### Precondition:\nAuthenticated user and valid client ID\n\n### Postcondition:\nAll authorizations for the client are revoked.\n\n### Further Information:\nNone.',
      operationId: 'removeOAuthAuthorizations',
    },
  })
  .delete(
    '/v4/user/oauth/authorizations/:client_id/:authorization_id',
    ({ params, headers }) => { throw new Error('Not implemented') },
    {
      params: V4Model.removeOAuthAuthorizationParams,
      headers: V4Model.removeOAuthAuthorizationHeaders,
      response: {
        204: t.Void(),
        401: 'ErrorResponse',
        404: 'ErrorResponse',
        406: 'ErrorResponse',
        412: 'ErrorResponse',
      },
      detail: {
        tags: ['user'],
        summary: 'Remove a OAuth authorization',
        description:
          "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.12.0</h3>\n\n### Description:\nDelete an authorization.\n\n### Precondition:\nAuthenticated user and valid client ID, authorization ID\n\n### Postcondition:\nAuthorization is revoked.\n\n### Further Information:\nNone.",
        operationId: 'removeOAuthAuthorization',
      },
    },
  )
  .get('/v4/user/ping', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: V4Model.pingUserHeaders,
    response: { 200: t.Void(), 401: t.Void(), 406: t.Void() },
    detail: {
      tags: ['user'],
      summary: '(authenticated) Ping',
      description:
        '### Description:\nTest connection to DRACOON Server (while authenticated).\n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\n`200 OK` with principal information is returned if successful.\n\n### Further Information:\nNone.',
      operationId: 'pingUser',
    },
  })
  .get('/v4/user/profileAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestProfileAttributesQuery,
    headers: V4Model.requestProfileAttributesHeaders,
    response: {
      200: 'AttributesResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Request user profile attributes',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.7.0</h3>\n\n### Description:  \nRetrieve a list of user profile attributes.\n\n### Precondition:\nNone.\n\n### Postcondition:\nList of attributes is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`key:cn:searchString_1|value:cn:searchString_2`  \nFilter by attribute key contains `searchString_1` **AND** attribute value contains `searchString_2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `key` | User profile attribute key filter | `cn, eq, sw` | Attribute key contains / equals / starts with value. | `search String` |\n| `value` | User profile attribute value filter | `cn, eq, sw` | Attribute value contains / equals / starts with value. | `search String` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`key:asc|value:desc`  \nSort by `key` ascending **AND** by `value` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `key` | User profile attribute key |\n| `value` | User profile attribute value |\n\n</details>',
      operationId: 'requestProfileAttributes',
    },
  })
  .put('/v4/user/profileAttributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateProfileAttributesHeaders,
    body: 'ProfileAttributesRequest',
    response: {
      200: 'ProfileAttributes',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Add or edit user profile attributes',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.7.0</h3>\n\n### Description:  \nAdd or edit custom user profile attributes.\n<br/><br/><span style="font-weight: bold; color: red;"> &#128679; **Warning: Please note that the response with HTTP status code 200 (OK) is deprecated and will be replaced with HTTP status code 204 (No content)!**</span><br/>\n\n### Precondition:\nNone.\n\n### Postcondition:\nCustom user profile attributes are added or edited.\n\n### Further Information:\nBatch function.  \nIf an entry existed before, it will be overwritten.  \nRange submodel is never returned.\n\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**  \n* Maximum key length is **255**  \n* Maximum value length is **4096**',
      operationId: 'updateProfileAttributes',
    },
  })
  .post('/v4/user/profileAttributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.setProfileAttributesHeaders,
    body: 'ProfileAttributesRequest',
    response: {
      201: 'ProfileAttributes',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Set user profile attributes',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.12.0</h3>\n\n### Description:  \nSet custom user profile attributes.\n\n### Precondition:\nNone.\n\n### Postcondition:\nCustom user profile attributes are set.\n\n### Further Information:\nBatch function.  \nAll existing user profile attributes will be deleted.  \n\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**  \n* Maximum key length is **255**  \n* Maximum value length is **4096**",
      operationId: 'setProfileAttributes',
    },
  })
  .delete('/v4/user/profileAttributes/:key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeProfileAttributeParams,
    headers: V4Model.removeProfileAttributeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Remove user profile attribute',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.7.0</h3>\n\n### Description:  \nDelete custom user profile attribute.\n\n### Precondition:\nNone.\n\n### Postcondition:\nCustom user profile attribute is deleted.\n\n### Further Information:\nAllowed characters for keys are: `[a-zA-Z0-9_-]`",
      operationId: 'removeProfileAttribute',
    },
  })
  .get('/v4/user/subscriptions/download_shares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.listDownloadShareSubscriptionsQuery,
    headers: V4Model.listDownloadShareSubscriptionsHeaders,
    response: {
      200: 'SubscribedDownloadShareList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'List Download Share subscriptions',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nRetrieve a list of subscribed Download Shares for current user. \n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of subscribed Download Shares is returned.\n\n### Further Information:\nNone.\n\n### Filtering\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`authParentId:eq:#`  \nGet download shares where `authParentId` equals `#`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| **`downloadShareId`** | Download Share ID filter | `eq` | Download Share ID equals value. | `long value` |\n| **`authParentId`** | Auth parent ID filter | `eq` | Auth parent ID equals value. | `long value` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`downloadShareId:desc|authParentId:asc`  \nSort by `downloadShareId` descending **AND** `authParentId` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| **`downloadShareId`** | Download Share ID |\n| **`authParentId`** | Auth parent ID |\n\n</details>',
      operationId: 'listDownloadShareSubscriptions',
    },
  })
  .put('/v4/user/subscriptions/download_shares', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.subscribeDownloadSharesHeaders,
    body: 'UpdateSubscriptionsBulkRequest',
    response: {
      201: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Subscribe or Unsubscribe a List of Download Shares for notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.25.0</h3>\n\n### Description:  \nSubscribe/Unsubscribe download shares for notifications.\n\n### Precondition:\nUser with _"manage download share"_ permissions on target node.\n\n\n\n### Postcondition:\nDownload shares are subscribed or unsubscribed.\nNotifications for these download shares will be triggered in the future.\n\n### Further Information:\nMaximum number of subscriptions is 200.',
      operationId: 'subscribeDownloadShares',
    },
  })
  .post('/v4/user/subscriptions/download_shares/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.subscribeDownloadShareParams,
    headers: V4Model.subscribeDownloadShareHeaders,
    response: {
      201: 'SubscribedDownloadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Subscribe Download Share for notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nSubscribe Download Share for notifications.\n\n### Precondition:\nUser with _"manage download share"_ permissions on target node.\n\n### Postcondition:\nDownload Share is subscribed.  \nNotifications for this Download Share will be triggered in the future.\n\n### Further Information:\nNone.',
      operationId: 'subscribeDownloadShare',
    },
  })
  .delete('/v4/user/subscriptions/download_shares/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.unsubscribeDownloadShareParams,
    headers: V4Model.unsubscribeDownloadShareHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Unsubscribe Download Share from notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nUnsubscribe Download Share from notifications.\n\n### Precondition:\nUser with _"manage download share"_ permissions on target node.\n\n### Postcondition:\nDownload Share is unsubscribed.  \nNotifications for this Download Share are disabled.\n\n### Further Information:\nNone.',
      operationId: 'unsubscribeDownloadShare',
    },
  })
  .get('/v4/user/subscriptions/nodes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.listNodeSubscriptionsQuery,
    headers: V4Model.listNodeSubscriptionsHeaders,
    response: {
      200: 'SubscribedNodeList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'List node subscriptions',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nRetrieve a list of subscribed nodes for current user. \n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of subscribed nodes is returned.\n\n### Further Information:\nNone.\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`authParentId:eq:#`  \nGet nodes where `authParentId` equals `#`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| **`nodeId`** | Node ID filter | `eq` | Node ID equals value. | `long value` |\n| **`authParentId`** | Auth parent ID filter | `eq` | Auth parent ID equals value. | `long value` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`nodeId:desc|authParentId:asc`  \nSort by `nodeId` descending **AND** `authParentId` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| **`nodeId`** | Node ID |\n| **`authParentId`** | Auth parent ID |\n\n</details>',
      operationId: 'listNodeSubscriptions',
    },
  })
  .put('/v4/user/subscriptions/nodes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.updateNodeSubscriptionsHeaders,
    body: 'UpdateSubscriptionsBulkRequest',
    response: {
      201: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Subscribe or Unsubscribe a List of nodes for notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.25.0</h3>\n\n### Description:  \nSubscribe/Unsubscribe nodes for notifications.\n\n### Precondition:\nUser has _"read"_ permissions in auth parent room.\n\n### Postcondition:\nNodes are subscribed or unsubscribed.\nNotifications for these nodes will be triggered in the future.\n\n### Further Information:\nMaximum number of subscriptions is 200.',
      operationId: 'updateNodeSubscriptions',
    },
  })
  .post('/v4/user/subscriptions/nodes/:node_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.subscribeNodeParams,
    headers: V4Model.subscribeNodeHeaders,
    response: {
      201: 'SubscribedNode',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Subscribe node for notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:\nSubscribe node for notifications.\n\n### Precondition:\nUser has _"read"_ permissions in auth parent room.\n\n### Postcondition:\nNode is subscribed.\nNotifications for this node will be triggered in the future.\n\n### Further Information:\nNone.',
      operationId: 'subscribeNode',
    },
  })
  .delete('/v4/user/subscriptions/nodes/:node_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.unsubscribeNodeParams,
    headers: V4Model.unsubscribeNodeHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Unsubscribe node from notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.20.0</h3>\n\n### Description:  \nUnsubscribe node from notifications.\n\n### Precondition:\nUser has _"read"_ permissions in auth parent room.\n\n### Postcondition:\nNode is unsubscribed.  \nNotifications for this node are disabled.\n\n### Further Information:\nNone.',
      operationId: 'unsubscribeNode',
    },
  })
  .get('/v4/user/subscriptions/upload_shares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.listUploadShareSubscriptionsQuery,
    headers: V4Model.listUploadShareSubscriptionsHeaders,
    response: {
      200: 'SubscribedUploadShareList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'List Upload Share subscriptions',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nRetrieve a list of subscribed Upload Shares for current user. \n\n### Precondition:\nAuthenticated user.\n\n### Postcondition:\nList of subscribed Upload Shares is returned.\n\n### Further Information:\nNone.\n\n### Filtering\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`targetNodeId:eq:#`  \nGet upload shares where `targetNodeId` equals `#`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| **`uploadShareId`** | Upload Share ID filter | `eq` | Upload Share ID equals value. | `long value` |\n| **`targetNodeId`** | Target node ID filter | `eq` | Target node ID equals value. | `long value` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort criteria are possible.  \nFields are connected via logical conjunction **AND**.\n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`uploadShareId:desc|targetNodeId:asc`  \nSort by `uploadShareId` descending **AND** `targetNodeId` ascending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| **`uploadShareId`** | Upload Share ID |\n| **`targetNodeId`** | Target node ID |\n\n</details>',
      operationId: 'listUploadShareSubscriptions',
    },
  })
  .put('/v4/user/subscriptions/upload_shares', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.subscribeUploadSharesHeaders,
    body: 'UpdateSubscriptionsBulkRequest',
    response: {
      201: t.Void(),
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      412: t.Void(),
    },
    detail: {
      tags: ['user'],
      summary: 'Subscribe or Unsubscribe a List of Upload Shares for notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.25.0</h3>\n\n### Description:  \nSubscribe/Unsubscribe upload shares for notifications.\n\n### Precondition:\nUser with _"manage upload share"_ permissions on target node.\n\n\n\n### Postcondition:\nUpload shares are subscribed or unsubscribed.\nNotifications for these upload shares will be triggered in the future.\n\n### Further Information:\nMaximum number of subscriptions is 200.',
      operationId: 'subscribeUploadShares',
    },
  })
  .post('/v4/user/subscriptions/upload_shares/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.subscribeUploadShareParams,
    headers: V4Model.subscribeUploadShareHeaders,
    response: {
      201: 'SubscribedUploadShare',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Subscribe Upload Share for notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nSubscribe Upload Share for notifications.\n\n### Precondition:\nUser with _"manage upload share"_ permissions on target node.\n\n### Postcondition:\nUpload Share is subscribed.  \nNotifications for this Upload Share will be triggered in the future.\n\n### Further Information:\nNone.',
      operationId: 'subscribeUploadShare',
    },
  })
  .delete('/v4/user/subscriptions/upload_shares/:share_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.unsubscribeUploadShareParams,
    headers: V4Model.unsubscribeUploadShareHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['user'],
      summary: 'Unsubscribe Upload Share from notifications',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.24.0</h3>\n\n### Description:  \nUnsubscribe Upload Share from notifications.\n\n### Precondition:\nUser with _"manage upload share"_ permissions on target node.\n\n### Postcondition:\nUpload Share is unsubscribed.  \nNotifications for this Upload Share are disabled.\n\n### Further Information:\nNone.',
      operationId: 'unsubscribeUploadShare',
    },
  })
  .get('/v4/users', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: V4Model.requestUsersQuery,
    headers: V4Model.requestUsersHeaders,
    response: {
      200: 'UserList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request users',
      description:
        '### Description:  \nReturns a list of DRACOON users.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read users</span> required.\n\n### Postcondition:\nList of users is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nExcept for `login`, `firstName` and  `lastName` - these are connected via logical disjunction (**OR**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`login:cn:searchString_1|firstName:cn:searchString_2|lockStatus:eq:2`  \nFilter users by login contains `searchString_1` **OR** firstName contains `searchString_2` **AND** those who are **NOT** locked.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR`  | Operator Description | `VALUE`                                                                                                                                                                                                                                                                                                                                                                                              |\n| :--- | :--- |:------------| :--- |:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|\n| `email` | Email filter | `eq`, `cn`  | Email contains value. | `search String`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `userName` | User name filter | `eq`, `cn`  | UserName contains value. | `search String`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `firstName` | User first name filter | `cn`        | User first name contains value. | `search String`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `lastName` | User last name filter | `cn`        | User last name contains value. | `search String`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `isLocked` | User lock status filter | `eq`        |  | `true or false`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `effectiveRoles` | Filter users with DIRECT or DIRECT **AND** EFFECTIVE roles<ul><li>`false`: DIRECT roles</li><li>`true`: DIRECT **AND** EFFECTIVE roles</li></ul>DIRECT means: e.g. user gets role **directly** granted from someone with _grant permission_ right.<br>EFFECTIVE means: e.g. user gets role through **group membership**. | `eq`        |  | `true or false`<br>default: `false`                                                                                                                                                                                                                                                                                                                                                                  |\n| `createdAt` | Creation date filter | `ge, le`    | Creation date is greater / less equals than value.<br>Multiple operator values are allowed and will be connected via logical conjunction (**AND**).<br>e.g. `createdAt:ge:2016-12-31`&#124;`createdAt:le:2018-01-01` | `Date (yyyy-MM-dd)`                                                                                                                                                                                                                                                                                                                                                                                  |\n| `phone` | Phone filter | `eq`        | Phone equals value. | `search String`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `isEncryptionEnabled` | Encryption status filter<ul><li>client-side encryption</li><li>private key possession</li></ul> | `eq`        |  | `true or false`                                                                                                                                                                                                                                                                                                                                                                                      |\n| `hasRole` | User role filter<br>Depends on **effectiveRoles**.<br>For more Roles information please call `GET /roles API` | `eq`, `neq` | User role  equals value. | <ul><li>`CONFIG_MANAGER` - Manage global configs</li><li>`USER_MANAGER` - Manage Users</li><li>`GROUP_MANAGER` - Manage User-Groups</li><li>`ROOM_MANAGER` - Manage top level Data Rooms</li><li>`LOG_AUDITOR` - Read logs</li><li>`NONMEMBER_VIEWER` - View users and groups when having room manage permission</li><li>`USER` - Regular User role</li><li>`GUEST_USER` - Guest User role</li></ul> |\n\n</details>\n\n### Deprecated filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| <del>`lockStatus`</del> | User lock status filter | `eq` | User lock status equals value. | <ul><li>`0` - Locked</li><li>`1` - Web access allowed</li><li>`2` - Web and mobile access allowed</li></ul> |\n| <del>`login`</del> | User login filter | `cn` | User login contains value. | `search String` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`firstName:asc|lastLoginSuccessAt:desc`  \nSort by `firstName` ascending **AND** by `lastLoginSuccessAt` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `userName` | User name |\n| `email` | User email |\n| `firstName` | User first name |\n| `lastName` | User last name |\n| `isLocked` | User lock status |\n| `lastLoginSuccessAt` | Last successful login date |\n| `expireAt` | Expiration date |\n| `createdAt` | Creation date |\n\n</details>\n\n### Deprecated sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| <del>`gender`</del> | Gender |\n| <del>`lockStatus`</del> | User lock status |\n| <del>`login`</del> | User login |\n\n</details>',
      operationId: 'requestUsers',
    },
  })
  .post('/v4/users', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: V4Model.createUserHeaders,
    body: 'CreateUserRequest',
    response: {
      201: 'UserData',
      400: V4Model.createUserResponse400,
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Create new user',
      description:
        '### Description:\nCreate a new user.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change users</span> required.\n\n### Postcondition:\nNew user is created.\n\n### Further Information:\n* If a user should **NOT** expire, leave `expireAt` empty.\n* All input fields are limited to **150** characters\n* Forbidden characters in first or last name: [`<`, `>`]\n* Forbidden characters in passwords: [`&`, `\'`, `<`, `>`]\n\n### Authentication Method Options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Authentication Method | Option Key | Option Value |\n| :--- | :--- | :--- |\n| `basic` / `sql` | `username` | Unique user identifier |\n| `active_directory` | `ad_config_id` (optional) | Active Directory configuration ID |\n|  | `username` | Active Directory username according to authentication setting `userFilter` |\n| `radius` | `username` | RADIUS username |\n| `openid` | `openid_config_id` (optional) | OpenID Connect configuration ID |\n|  | `username` | OpenID Connect username according to authentication setting `mappingClaim` |\n\n</details>',
      operationId: 'createUser',
    },
  })
  .get('/v4/users/:user_id', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUserParams,
    query: V4Model.requestUserQuery,
    headers: V4Model.requestUserHeaders,
    response: {
      200: 'UserData',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request user',
      description:
        '### Description:  \nRetrieve detailed information about a single user.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read users</span> required.\n\n### Postcondition:\nUser information is returned.\n\n### Further Information:\nNone.\n\n### Authentication Method Options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Authentication Method | Option Key | Option Value |\n| :--- | :--- | :--- |\n| `basic` / `sql` | `username` | Unique user identifier |\n| `active_directory` | `ad_config_id` (optional) | Active Directory configuration ID |\n|  | `username` | Active Directory username according to authentication setting `userFilter` |\n| `radius` | `username` | RADIUS username |\n| `openid` | `openid_config_id` (optional) | OpenID Connect configuration ID |\n|  | `username` | OpenID Connect username according to authentication setting `mappingClaim` |\n\n</details>',
      operationId: 'requestUser',
    },
  })
  .put('/v4/users/:user_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateUserParams,
    headers: V4Model.updateUserHeaders,
    body: 'UpdateUserRequest',
    response: {
      200: 'UserData',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      402: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      409: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: "Update user's metadata",
      description:
        '### Description:  \nUpdate user\'s metadata.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change users</span> required.\n\n### Postcondition:\nUser\'s metadata is updated.\n\n### Further Information:\n* If a user should **NOT** expire, leave `expireAt` empty.\n* All input fields are limited to **150** characters\n* **All** characters are allowed.\n\n### Authentication Method Options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| Authentication Method | Option Key | Option Value |\n| :--- | :--- | :--- |\n| `basic` / `sql` | `username` | Unique user identifier |\n| `active_directory` | `ad_config_id` (optional) | Active Directory configuration ID |\n|  | `username` | Active Directory username according to authentication setting `userFilter` |\n| `radius` | `username` | RADIUS username |\n| `openid` | `openid_config_id` (optional) | OpenID Connect configuration ID |\n|  | `username` | OpenID Connect username according to authentication setting `mappingClaim` |\n\n</details>',
      operationId: 'updateUser',
    },
  })
  .delete('/v4/users/:user_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeUserParams,
    headers: V4Model.removeUserHeaders,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Remove user',
      description:
        "### Description:\nDelete a user.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; delete users</span> required.\n\n### Postcondition:\nUser is deleted.\n\n### Further Information:\nUser **CANNOT** be deleted if he is a last room administrator of any room.",
      operationId: 'removeUser',
    },
  })
  .get('/v4/users/:user_id/groups', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUserGroupsParams,
    query: V4Model.requestUserGroupsQuery,
    headers: V4Model.requestUserGroupsHeaders,
    response: {
      200: 'UserGroupList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request groups that user is a member of or / and can become a member',
      description:
        '### Description:  \nRetrieves a list of groups a user is member of and / or can become a member.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read users</span> required.\n\n### Postcondition:\nList of groups is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isMember:eq:false|name:cn:searchString`  \nGet all groups that the user is **NOT** member of **AND** whose name is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Group name filter | `cn` | Group name contains value. | `search String` |\n| `isMember` | Filter the groups which the user is (not) member of | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n\n</details>',
      operationId: 'requestUserGroups',
    },
  })
  .get('/v4/users/:user_id/last_admin_rooms', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestLastAdminRoomsUsersParams,
    headers: V4Model.requestLastAdminRoomsUsersHeaders,
    response: {
      200: 'LastAdminUserRoomList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request rooms where the user is last admin',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.10.0</h3>\n\n### Description:  \nRetrieve a list of all rooms where the user is last admin (except homeroom and its subordinary rooms).\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change users</span> required.\n\n### Postcondition:\nList of rooms is returned. \n\n### Further Information:\nAn empty list is returned if no rooms were found where the user is last admin.",
      operationId: 'requestLastAdminRoomsUsers',
    },
  })
  .post('/v4/users/:user_id/mfa/emergency_code', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestEmergencyMfaCodeParams,
    headers: V4Model.requestEmergencyMfaCodeHeaders,
    response: {
      200: 'EmergencyMfaCodeResponse',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request emergency MFA code',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128640; Since v4.37.0</h3>\n\n### Description:  \nRequest emergency MFA code for a specific user.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change users</span> required.\n\n### Postcondition:\nEmergency MFA code is returned.\n\n### Further Information:\nEmergency code can be used instead of standard MFA authentication to disable all MFA setups.",
      operationId: 'requestEmergencyMfaCode',
    },
  })
  .get('/v4/users/:user_id/roles', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUserRolesParams,
    headers: V4Model.requestUserRolesHeaders,
    response: {
      200: 'RoleList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: "Request user's granted roles",
      description:
        "### Description:  \nRetrieve a list of all roles granted to a user.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; read users</span> required.\n\n### Postcondition:\nList of granted roles is returned.\n\n### Further Information:\nNone.",
      operationId: 'requestUserRoles',
    },
  })
  .get('/v4/users/:user_id/rooms', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUsersRoomsParams,
    query: V4Model.requestUsersRoomsQuery,
    headers: V4Model.requestUsersRoomsHeaders,
    response: {
      200: 'RoomTreeDataList',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request rooms granted to the user or / and rooms that can be granted',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128679; Deprecated since v4.10.0</h3>\n\n### Description:  \nRetrieves a list of rooms granted to the user and / or that can be granted.\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; read users</span> required.\n\n### Postcondition:\nList of rooms is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`isGranted:eq:true|isLastAdmin:eq:true|name:cn:searchString`  \nGet all rooms that the user is granted **AND** is last admin **AND** whose name is like `searchString`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `name` | Room name filter | `cn` | Room name contains value. | `search String` |\n| `isGranted` | Filter the rooms which the user is (not) granted. | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `true` |\n| `isLastAdmin` | Filter the rooms which the user is last room administrator.<br>Only in connection with `isGranted:eq:true` filter possible. | `eq` |  | `true` |\n| `effectivePerm` | Filter rooms with DIRECT or DIRECT **AND** EFFECTIVE permissions<ul><li>`false`: DIRECT permissions</li><li>`true`: DIRECT **AND** EFFECTIVE permissions</li><li>`any`: DIRECT **AND** EFFECTIVE **AND** OVER GROUP permissions</li></ul>DIRECT means: e.g. room administrator grants `read` permissions to group of users **directly** on desired room.<br>EFFECTIVE means: e.g. group of users gets `read` permissions on desired room through **inheritance**.<br>OVER GROUP means: e.g. user gets `read` permissions on desired room through **group membership**. | `eq` |  | <ul><li>`true`</li><li>`false`</li><li>`any`</li></ul>default: `false` |\n\n</details>',
      operationId: 'requestUsersRooms',
    },
  })
  .get('/v4/users/:user_id/userAttributes', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.requestUserAttributesParams,
    query: V4Model.requestUserAttributesQuery,
    headers: V4Model.requestUserAttributesHeaders,
    response: {
      200: 'AttributesResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Request custom user attributes',
      description:
        '<h3 style=\'padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;\'>&#128640; Since v4.12.0</h3>\n\n### Description:  \nRetrieve a list of user attributes.\n\n### Precondition:\nNone.\n\n### Postcondition:\nList of attributes is returned.\n\n### Further Information:\n\n### Filtering:\nAll filter fields are connected via logical conjunction (**AND**)  \nFilter string syntax: `FIELD_NAME:OPERATOR:VALUE[:VALUE...]`  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`key:cn:searchString_1|value:cn:searchString_2`  \nFilter by attribute key contains `searchString_1` **AND** attribute value contains `searchString_2`.\n\n</details>\n\n### Filtering options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Filter Description | `OPERATOR` | Operator Description | `VALUE` |\n| :--- | :--- | :--- | :--- | :--- |\n| `key` | User attribute key filter | `cn, eq, sw` | Attribute key contains / equals / starts with value. | `search String` |\n| `value` | User attribute value filter | `cn, eq, sw` | Attribute value contains / equals / starts with value. | `search String` |\n\n</details>\n\n---\n\n### Sorting:\nSort string syntax: `FIELD_NAME:ORDER`  \n`ORDER` can be `asc` or `desc`.  \nMultiple sort fields are supported.  \n\n<details style="padding-left: 10px">\n<summary style="cursor: pointer; outline: none"><strong>Example</strong></summary>\n\n`key:asc|value:desc`  \nSort by `key` ascending **AND** by `value` descending.\n\n</details>\n\n### Sorting options:\n<details style="padding: 10px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px;">\n<summary style="cursor: pointer; outline: none"><strong>Expand</strong></summary>\n\n| `FIELD_NAME` | Description |\n| :--- | :--- |\n| `key` | User attribute key |\n| `value` | User attribute value |\n\n</details>',
      operationId: 'requestUserAttributes',
    },
  })
  .put('/v4/users/:user_id/userAttributes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.updateUserAttributesParams,
    headers: V4Model.updateUserAttributesHeaders,
    body: 'UserAttributes',
    response: {
      200: 'UserData',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Add or edit custom user attributes',
      description:
        '### Description:  \nAdd or edit custom user attributes.\n<br/><br/><span style="font-weight: bold; color: red;"> &#128679; **Warning: Please note that the response with HTTP status code 200 (OK) is deprecated and will be replaced with HTTP status code 204 (No content)!**</span><br/>\n\n### Precondition:\nRight <span style=\'padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;\'>&#128275; change users</span> required.\n\n### Postcondition:\nCustom user attributes gets added or edited.\n\n### Further Information:\nBatch function.  \nIf an entry exists before, it will be overwritten.  \n\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**.',
      operationId: 'updateUserAttributes',
    },
  })
  .post('/v4/users/:user_id/userAttributes', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: V4Model.setUserAttributesParams,
    headers: V4Model.setUserAttributesHeaders,
    body: 'UserAttributes',
    response: {
      201: 'UserData',
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Set custom user attributes',
      description:
        "<h3 style='padding: 5px; background-color: #F6F7F8; border: 1px solid #AAA; border-radius: 5px; display: table-cell;'>&#128679; Deprecated since v4.28.0</h3>\n\n### Description:  \nSet custom user attributes.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change users</span> required.\n\n### Postcondition:\nCustom user attributes are set.\n\n### Further Information:\nBatch function.  \nAll existing user attributes will be deleted.  \n\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**.",
      operationId: 'setUserAttributes',
    },
  })
  .delete('/v4/users/:user_id/userAttributes/:key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: V4Model.removeUserAttributeParams,
    headers: V4Model.removeUserAttributeHeaders,
    response: {
      200: t.Void(),
      204: t.Void(),
      400: 'ErrorResponse',
      401: 'ErrorResponse',
      403: 'ErrorResponse',
      404: 'ErrorResponse',
      406: 'ErrorResponse',
      412: 'ErrorResponse',
    },
    detail: {
      tags: ['users'],
      summary: 'Remove custom user attribute',
      description:
        "### Description:\nDelete custom user attribute.\n\n### Precondition:\nRight <span style='padding: 3px; background-color: #F6F7F8; border: 1px solid #000; border-radius: 5px; display: inline;'>&#128275; change users</span> required.\n\n### Postcondition:\nCustom user attribute is deleted.\n\n### Further Information:\n* Allowed characters for keys are: `[a-zA-Z0-9_-]`  \n* Characters are **case-insensitive**.",
      operationId: 'removeUserAttribute',
    },
  })
