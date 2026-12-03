import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ActivitySnapshotDtoSchema,
  AgeRatingDtoSchema,
  AnnotationDtoSchema,
  AnnotationFilterDtoSchema,
  AppUserCollectionDtoSchema,
  AuthKeyDtoSchema,
  AuthKeyExpiresAtDtoSchema,
  AuthorityValidationDtoSchema,
  AuthorityValidationResultSchema,
  BookChapterItemSchema,
  BookInfoDtoSchema,
  BookmarkDtoSchema,
  BookmarkInfoDtoSchema,
  BrowseGenreDtoSchema,
  BrowsePersonDtoSchema,
  BrowseTagDtoSchema,
  BulkActionDtoSchema,
  BulkChapterSizeRequestSchema,
  BulkReadingListSizeRequestSchema,
  BulkRemoveBookmarkForSeriesDtoSchema,
  BulkSeriesSizeRequestSchema,
  BulkSetSeriesProfilesSchema,
  BulkUpdateSideNavStreamVisibilityDtoSchema,
  BulkVolumeSizeRequestSchema,
  CancelKavitaPlusLicenseDtoSchema,
  CblFinalizeRequestDtoSchema,
  CblImportSummaryDtoSchema,
  CblReValidateRequestDtoSchema,
  CblRepoBrowseResultDtoSchema,
  CblRepoImportRequestDtoSchema,
  CblSavedFileDtoSchema,
  ChangeEmailOnLicenseDtoSchema,
  ChapterDetailPlusDtoSchema,
  ChapterDtoSchema,
  ChapterInfoDtoSchema,
  ChapterRestoreInfoDtoSchema,
  CheckForFilesInFolderRootsDtoSchema,
  ClientDeviceDtoSchema,
  CollectionTagBulkAddDtoSchema,
  ColorScapeDtoSchema,
  ConfirmEmailDtoSchema,
  ConfirmEmailUpdateDtoSchema,
  ConfirmMigrationEmailDtoSchema,
  ConfirmPasswordResetDtoSchema,
  CopySettingsFromLibraryDtoSchema,
  CreateEmailDeviceDtoSchema,
  CreatePersonalToCDtoSchema,
  CreateReadingListDtoSchema,
  CreateRemapRuleDtoSchema,
  DashboardStreamDtoSchema,
  DateTimeStatCountWithFormatSchema,
  DayOfWeekStatCountSchema,
  DecodeFilterDtoSchema,
  DeleteChaptersDtoSchema,
  DeleteCollectionsDtoSchema,
  DeleteReadingListsDtoSchema,
  DeleteSeriesDtoSchema,
  DeviceClientBreakdownDtoSchema,
  DirectoryDtoSchema,
  DownloadBookmarkDtoSchema,
  DownloadableSiteThemeDtoSchema,
  EmailDeviceDtoSchema,
  EmailHistoryDtoSchema,
  EmailTestResultDtoSchema,
  EpubFontDtoSchema,
  ExternalCoverResponseDtoSchema,
  ExternalMetadataIdsDtoSchema,
  ExternalSeriesDetailDtoSchema,
  ExternalSourceDtoSchema,
  FieldMappingsImportResultDtoSchema,
  FileDimensionDtoSchema,
  FileExtensionBreakdownDtoSchema,
  FolderWatchStatusDtoSchema,
  FontDeleteResultDtoSchema,
  GenreTagDtoSchema,
  GenreTagDtoStatCountSchema,
  GroupedSeriesDtoSchema,
  HourEstimateRangeDtoSchema,
  IFilterDtoSchema,
  ImportFieldMappingsDtoSchema,
  Int32StatCountSchema,
  InviteUserDtoSchema,
  InviteUserResponseSchema,
  JobDtoSchema,
  JumpKeyDtoSchema,
  KavitaLocaleSchema,
  KavitaPlusAuditEntryDtoSchema,
  KavitaPlusAuditFilterDtoSchema,
  KavitaPlusAuditSeriesInfoDtoSchema,
  KavitaPlusAuditStatsDtoSchema,
  KavitaPlusLicenseUsageDtoSchema,
  KavitaPlusMyAuditStatsDtoSchema,
  KavitaPlusProductInfoDtoSchema,
  KavitaPlusProviderHealthSnapshotDtoSchema,
  KavitaPlusRegisterResultDtoSchema,
  KepubifyStatusDtoSchema,
  KoboSyncPointDtoSchema,
  KoreaderBookDtoSchema,
  KoreaderProgressUpdateDtoSchema,
  LanguageDtoSchema,
  LibraryDtoSchema,
  LibraryDtoStatCountSchema,
  LibraryTypeSchema,
  LicenseInfoDtoSchema,
  LoginDtoSchema,
  MalStackDtoSchema,
  ManageMatchFilterDtoSchema,
  ManageMatchSeriesDtoSchema,
  MangaFormatStatCountSchema,
  MarkChapterReadDtoSchema,
  MarkMultipleSeriesAsReadDtoSchema,
  MarkReadDtoSchema,
  MarkVolumeReadDtoSchema,
  MarkVolumesReadDtoSchema,
  MatchSeriesDtoSchema,
  MatchSeriesInfoDtoSchema,
  MatchSeriesResultDtoSchema,
  MatchedExternalSeriesCountDtoSchema,
  MediaErrorDtoSchema,
  MemberDtoSchema,
  MemberInfoDtoSchema,
  MetadataProviderSchema,
  MetadataSettingsDtoSchema,
  MostReadAuthorsDtoSchema,
  NextExpectedChapterDtoSchema,
  OidcPublicConfigDtoSchema,
  ParseBulkRequestDtoSchema,
  ParseBulkResponseDtoSchema,
  ParseResultDtoSchema,
  PersonAliasCheckDtoSchema,
  PersonDtoSchema,
  PersonDtoStatCountSchema,
  PersonFilterDtoSchema,
  PersonMergeDtoSchema,
  PersonRoleSchema,
  PersonalToCDtoSchema,
  ProfileStatBarDtoSchema,
  ProgressDtoSchema,
  PromoteCollectionsDtoSchema,
  PromoteReadingListsDtoSchema,
  PublicationStatusStatCountSchema,
  RatingDtoSchema,
  ReadTimeByHourDtoSchema,
  ReadingActivityGraphEntryDtoSchema,
  ReadingHistoryItemDtoSchema,
  ReadingListDtoSchema,
  ReadingListFilterDtoSchema,
  ReadingListInfoDtoSchema,
  ReadingListItemDtoSchema,
  ReadingListTagDtoSchema,
  ReadingPaceDtoSchema,
  ReadingSessionDtoSchema,
  RefreshSeriesDtoSchema,
  RegisterDtoSchema,
  RelatedSeriesDtoSchema,
  RemapRuleDtoSchema,
  RemoveBookmarkForSeriesDtoSchema,
  RenewKavitaPlusLicenseDtoSchema,
  RereadDtoSchema,
  ResetPasswordDtoSchema,
  RotateAuthKeyRequestDtoSchema,
  RunMetadataMappingsRequestDtoSchema,
  ScanFolderDtoSchema,
  ScrobbleErrorDtoSchema,
  ScrobbleEventDtoSchema,
  ScrobbleEventFilterSchema,
  ScrobbleHoldDtoSchema,
  ScrobbleProviderSchema,
  ScrobbleProviderDtoSchema,
  ScrobbleProviderSettingsDtoSchema,
  SearchResultGroupDtoSchema,
  SendSeriesToEmailDeviceDtoSchema,
  SendToEmailDeviceDtoSchema,
  SeriesByIdsDtoSchema,
  SeriesDetailDtoSchema,
  SeriesDetailPlusDtoSchema,
  SeriesDtoSchema,
  SeriesDtoStatCountSchema,
  SeriesFilterV2DtoSchema,
  SeriesMetadataDtoSchema,
  ServerInfoSlimDtoSchema,
  ServerSettingDtoSchema,
  ServerStatisticsDtoSchema,
  SideNavStreamDtoSchema,
  SiteThemeDtoSchema,
  SmartFilterDtoSchema,
  SpreadStatsDtoSchema,
  StandaloneChapterDtoSchema,
  StatBucketDtoSchema,
  StringBreakDownDtoSchema,
  StringStatCountSchema,
  TachiyomiChapterDtoSchema,
  TagDtoSchema,
  TagDtoStatCountSchema,
  TokenRequestDtoSchema,
  TopReadDtoSchema,
  UndoKoboRemoveBookDtoSchema,
  UpdateAgeRestrictionDtoSchema,
  UpdateChapterDtoSchema,
  UpdateClientDeviceNameDtoSchema,
  UpdateDefaultThemeDtoSchema,
  UpdateEmailDeviceDtoSchema,
  UpdateEmailDtoSchema,
  UpdateKepubifyDtoSchema,
  UpdateLibraryDtoSchema,
  UpdateLibraryForUserDtoSchema,
  UpdateLicenseDtoSchema,
  UpdateNotificationDtoSchema,
  UpdatePersonDtoSchema,
  UpdateRatingDtoSchema,
  UpdateReadingListByChapterDtoSchema,
  UpdateReadingListByMultipleDtoSchema,
  UpdateReadingListByMultipleSeriesDtoSchema,
  UpdateReadingListBySeriesDtoSchema,
  UpdateReadingListByVolumeDtoSchema,
  UpdateReadingListDtoSchema,
  UpdateReadingListPositionSchema,
  UpdateRelatedSeriesDtoSchema,
  UpdateRemapRuleDtoSchema,
  UpdateScrobbleProviderDtoSchema,
  UpdateSeriesDtoSchema,
  UpdateSeriesForTagDtoSchema,
  UpdateSeriesMetadataDtoSchema,
  UpdateStreamPositionDtoSchema,
  UpdateUserDtoSchema,
  UpdateUserReviewDtoSchema,
  UpdateUsernameRequestDtoSchema,
  UpdateVolumeDtoSchema,
  UpdateWantToReadDtoSchema,
  UploadCoverFileDtoSchema,
  UploadUrlDtoSchema,
  UserDtoSchema,
  UserParamsSchema,
  UserPreferencesDtoSchema,
  UserRatingAndReviewDtoSchema,
  UserReadStatisticsSchema,
  UserReadingProfileDtoSchema,
  UserReviewDtoSchema,
  UserReviewExtendedDtoSchema,
  UserTokenInfoDtoSchema,
  VolumeDtoSchema,
  YearMonthGroupingDtoStatCountSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Account/oidc-authenticated',
    describeRoute({
      tags: ['Account'],
      summary:
        'Returns true if OIDC authentication cookies are present and the Kavita.Server.Extensions.IdentityServiceExtensions.OpenIdConnect\nscheme has been registered',
      description: 'Makes no guarantee about their validity',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/clear-oidc-link',
    describeRoute({
      tags: ['Account'],
      summary:
        'Remove the OIDC link for the authenticated user. This action will also remove the authentication cookie.\nThe caller should take note and redirect to login if no other authentication is currently present (I.e. JWT)',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account',
    describeRoute({
      tags: ['Account'],
      summary: 'Returns the current user, as it would from login',
      description: 'Does not return tokens for the user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/reset-password',
    describeRoute({
      tags: ['Account'],
      summary: "Update a user's password",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', ResetPasswordDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/register',
    describeRoute({
      tags: ['Account'],
      summary:
        'Register the first user (admin) on the server. Will not do anything if an admin is already confirmed',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    validator('json', RegisterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/login',
    describeRoute({
      tags: ['Account'],
      summary: 'Perform a login. Will send JWT Token of the logged in user back.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    validator('json', LoginDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/refresh-account',
    describeRoute({
      tags: ['Account'],
      summary: 'Returns an up-to-date user account',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/refresh-token',
    describeRoute({
      tags: ['Account'],
      summary: "Refreshes the user's JWT token",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TokenRequestDtoSchema) },
            'application/json': { schema: resolver(TokenRequestDtoSchema) },
            'text/json': { schema: resolver(TokenRequestDtoSchema) },
          },
        },
      },
    }),
    validator('json', TokenRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/roles',
    describeRoute({
      tags: ['Account'],
      summary: 'Get All Roles back. See Kavita.Models.Constants.PolicyConstants',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(v.string())) },
            'application/json': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update/username',
    describeRoute({
      tags: ['Account'],
      summary: "Initiates the flow to update a user's username.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(InviteUserResponseSchema) },
            'application/json': { schema: resolver(InviteUserResponseSchema) },
            'text/json': { schema: resolver(InviteUserResponseSchema) },
          },
        },
      },
    }),
    validator('json', UpdateUsernameRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update/email',
    describeRoute({
      tags: ['Account'],
      summary:
        "Initiates the flow to update a user's email address.\n            \nIf email is not setup, then the email address is not changed in this API. A confirmation link is sent/dumped which will\nvalidate the email. It must be confirmed for the email to update.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(InviteUserResponseSchema) },
            'application/json': { schema: resolver(InviteUserResponseSchema) },
            'text/json': { schema: resolver(InviteUserResponseSchema) },
          },
        },
      },
    }),
    validator('json', UpdateEmailDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update/age-restriction',
    describeRoute({
      tags: ['Account'],
      summary: 'Change the Age Rating restriction for the user',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateAgeRestrictionDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/update',
    describeRoute({
      tags: ['Account'],
      summary:
        'Update the user account. This can only affect Username, Email (will require confirming), Roles, and Library access.',
      description:
        "Users who's Kavita.Models.Entities.User.AppUser.IdentityProvider is not Kavita.Models.Entities.Enums.IdentityProvider.Kavita cannot be edited if Kavita.Models.DTOs.Settings.OidcConfigDto.SyncUserSettings is true",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateUserDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/invite-url',
    describeRoute({
      tags: ['Account'],
      summary:
        'Requests the Invite Url for the AppUserId. Will return error if user is already validated.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          withBaseUrl: v.pipe(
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
    '/api/Account/invite',
    describeRoute({
      tags: ['Account'],
      summary:
        'Invites a user to the server. Will generate a setup link for continuing setup. If email is not setup, a link will be presented to user to continue setup.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(InviteUserResponseSchema) },
            'application/json': { schema: resolver(InviteUserResponseSchema) },
            'text/json': { schema: resolver(InviteUserResponseSchema) },
          },
        },
      },
    }),
    validator('json', InviteUserDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-email',
    describeRoute({
      tags: ['Account'],
      summary: 'Last step in authentication flow, confirms the email token for email',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    validator('json', ConfirmEmailDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-email-update',
    describeRoute({
      tags: ['Account'],
      summary:
        'Final step in email update change. Given a confirmation token and the email, this will finish the email change.',
      description: 'This will force connected clients to re-authenticate',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', ConfirmEmailUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-password-reset',
    describeRoute({
      tags: ['Account'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', ConfirmPasswordResetDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/forgot-password',
    describeRoute({
      tags: ['Account'],
      summary:
        'Will send user a link to update their password to their email or prompt them if not accessible',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ email: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/email-confirmed',
    describeRoute({
      tags: ['Account'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/confirm-migration-email',
    describeRoute({
      tags: ['Account'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    validator('json', ConfirmMigrationEmailDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/resend-confirmation-email',
    describeRoute({
      tags: ['Account'],
      summary: 'Resend an invite to a user already invited',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(InviteUserResponseSchema) },
            'application/json': { schema: resolver(InviteUserResponseSchema) },
            'text/json': { schema: resolver(InviteUserResponseSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/opds-url',
    describeRoute({
      tags: ['Account'],
      summary: 'Returns the OPDS url for this user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ authKeyName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/is-email-valid',
    describeRoute({
      tags: ['Account'],
      summary: "Is the user's current email valid or not",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Account/auth-keys',
    describeRoute({
      tags: ['Account'],
      summary: 'Returns all Auth Keys with the account',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AuthKeyDtoSchema)) },
            'application/json': { schema: resolver(v.array(AuthKeyDtoSchema)) },
            'text/json': { schema: resolver(v.array(AuthKeyDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/rotate-auth-key',
    describeRoute({
      tags: ['Account'],
      summary: 'Rotate the Auth Key',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AuthKeyDtoSchema) },
            'application/json': { schema: resolver(AuthKeyDtoSchema) },
            'text/json': { schema: resolver(AuthKeyDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authKeyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', RotateAuthKeyRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Account/create-auth-key',
    describeRoute({
      tags: ['Account'],
      summary: 'Creates a new Auth Key for a user.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AuthKeyDtoSchema) },
            'application/json': { schema: resolver(AuthKeyDtoSchema) },
            'text/json': { schema: resolver(AuthKeyDtoSchema) },
          },
        },
      },
    }),
    validator('json', RotateAuthKeyRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Account/auth-key',
    describeRoute({
      tags: ['Account'],
      summary: 'Delete the Auth Key',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authKeyId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Activity/current',
    describeRoute({
      tags: ['Activity'],
      summary: 'Returns active reading sessions on the Server',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingSessionDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingSessionDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingSessionDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Admin/exists',
    describeRoute({
      tags: ['Admin'],
      summary:
        'Checks if an admin exists on the system. This is essentially a check to validate if the system has been set up.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/all-filtered',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Returns a list of annotations for browsing',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AnnotationDtoSchema)) },
            'application/json': { schema: resolver(v.array(AnnotationDtoSchema)) },
            'text/json': { schema: resolver(v.array(AnnotationDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', AnnotationFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Annotation/all',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Returns the annotations for the given chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AnnotationDtoSchema)) },
            'application/json': { schema: resolver(v.array(AnnotationDtoSchema)) },
            'text/json': { schema: resolver(v.array(AnnotationDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Annotation/all-for-series',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Returns all annotations by Series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AnnotationDtoSchema) },
            'application/json': { schema: resolver(AnnotationDtoSchema) },
            'text/json': { schema: resolver(AnnotationDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Annotation/:annotationId',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Returns the Annotation by Id. User must have access to annotation.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AnnotationDtoSchema) },
            'application/json': { schema: resolver(AnnotationDtoSchema) },
            'text/json': { schema: resolver(AnnotationDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        annotationId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/create',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Create a new Annotation for the user against a Chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AnnotationDtoSchema) },
            'application/json': { schema: resolver(AnnotationDtoSchema) },
            'text/json': { schema: resolver(AnnotationDtoSchema) },
          },
        },
      },
    }),
    validator('json', AnnotationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/update',
    describeRoute({
      tags: ['Annotation'],
      summary:
        'Update the modifiable fields (Spoiler, highlight slot, and comment) for an annotation',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AnnotationDtoSchema) },
            'application/json': { schema: resolver(AnnotationDtoSchema) },
            'text/json': { schema: resolver(AnnotationDtoSchema) },
          },
        },
      },
    }),
    validator('json', AnnotationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/like',
    describeRoute({
      tags: ['Annotation'],
      summary:
        'Adds a like for the currently authenticated user if not already from the annotations with given ids',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/unlike',
    describeRoute({
      tags: ['Annotation'],
      summary:
        'Removes likes for the currently authenticated user if present from the annotations with given ids',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Annotation',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Delete the annotation for the user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          annotationId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/bulk-delete',
    describeRoute({
      tags: ['Annotation'],
      summary:
        'Removes annotations in bulk. Requires every annotation to be owned by the authenticated user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/export-filter',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Exports annotations for the given users',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', AnnotationFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Annotation/export',
    describeRoute({
      tags: ['Annotation'],
      summary: 'Exports Annotations for the User',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/book-info',
    describeRoute({
      tags: ['Book'],
      summary: 'Retrieves information for the PDF and Epub reader. This will cache the file.',
      description: 'This only applies to Epub or PDF files',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookInfoDtoSchema) },
            'application/json': { schema: resolver(BookInfoDtoSchema) },
            'text/json': { schema: resolver(BookInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/book-resources',
    describeRoute({
      tags: ['Book'],
      summary: 'This is an entry point to fetch resources from within an epub chapter/book.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('query', v.partial(v.object({ file: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/chapters',
    describeRoute({
      tags: ['Book'],
      summary:
        'This will return a list of mappings from ID -> page num. ID will be the xhtml key and page num will be the reading order\nthis is used to rewrite anchors in the book text so that we always load properly in our reader.',
      description: 'This is essentially building the table of contents',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookChapterItemSchema)) },
            'application/json': { schema: resolver(v.array(BookChapterItemSchema)) },
            'text/json': { schema: resolver(v.array(BookChapterItemSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Book/:chapterId/book-page',
    describeRoute({
      tags: ['Book'],
      summary:
        'This returns a single page within the epub book. All html will be rewritten to be scoped within our reader,\nall css is scoped, etc.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/sync',
    describeRoute({
      tags: ['Cbl'],
      summary:
        'Enqueues the Reading List to be synced on a background thread. UI will be informed from Kavita.Models.DTOs.SignalR.MessageFactory.ReadingListUpdated event',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        readingListId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/file-import',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Saves an uploaded CBL file to disk without importing. Returns the saved file info.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CblSavedFileDtoSchema) },
            'application/json': { schema: resolver(CblSavedFileDtoSchema) },
            'text/json': { schema: resolver(CblSavedFileDtoSchema) },
          },
        },
      },
    }),
    validator('form', v.partial(v.object({ cblFile: v.file() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/upload-cbl-file',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Downloads a CBL file from a URL and saves it to disk without importing.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CblSavedFileDtoSchema) },
            'application/json': { schema: resolver(CblSavedFileDtoSchema) },
            'text/json': { schema: resolver(CblSavedFileDtoSchema) },
          },
        },
      },
    }),
    validator('json', UploadUrlDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/repo-import',
    describeRoute({
      tags: ['Cbl'],
      summary:
        'Downloads selected CBL files from the GitHub repo and saves them to disk without importing.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(CblSavedFileDtoSchema)) },
            'application/json': { schema: resolver(v.array(CblSavedFileDtoSchema)) },
            'text/json': { schema: resolver(v.array(CblSavedFileDtoSchema)) },
          },
        },
      },
    }),
    validator('json', CblRepoImportRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/re-validate',
    describeRoute({
      tags: ['Cbl'],
      summary:
        'Validates an already-saved CBL file on disk. Called by the import modal after remap rule changes.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CblImportSummaryDtoSchema) },
            'application/json': { schema: resolver(CblImportSummaryDtoSchema) },
            'text/json': { schema: resolver(CblImportSummaryDtoSchema) },
          },
        },
      },
    }),
    validator('json', CblReValidateRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/finalize-import',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Finalizes the import of a saved CBL file with user decisions',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CblImportSummaryDtoSchema) },
            'application/json': { schema: resolver(CblImportSummaryDtoSchema) },
            'text/json': { schema: resolver(CblImportSummaryDtoSchema) },
          },
        },
      },
    }),
    validator('json', CblFinalizeRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Cbl/remap-rules',
    describeRoute({
      tags: ['Cbl'],
      summary:
        'Returns all remap rules accessible to the current user (own rules + global/admin rules).',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(RemapRuleDtoSchema)) },
            'application/json': { schema: resolver(v.array(RemapRuleDtoSchema)) },
            'text/json': { schema: resolver(v.array(RemapRuleDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/remap-rules',
    describeRoute({
      tags: ['Cbl'],
      summary:
        'Creates a new remap rule, or updates an existing one if a rule with the same\nCBL matching key (normalized name + volume + number) already exists for this user.\nWhen no explicit VolumeId is provided, attempts to auto-resolve a matching volume\non the target series from the CBL volume string.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RemapRuleDtoSchema) },
            'application/json': { schema: resolver(RemapRuleDtoSchema) },
            'text/json': { schema: resolver(RemapRuleDtoSchema) },
          },
        },
      },
    }),
    validator('json', CreateRemapRuleDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Cbl/remap-rules/all',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Returns all rules across all users',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(RemapRuleDtoSchema)) },
            'application/json': { schema: resolver(v.array(RemapRuleDtoSchema)) },
            'text/json': { schema: resolver(v.array(RemapRuleDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/remap-rules/:id/promote',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Promotes a remap rule to global scope. Admin-only.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RemapRuleDtoSchema) },
            'application/json': { schema: resolver(RemapRuleDtoSchema) },
            'text/json': { schema: resolver(RemapRuleDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/remap-rules/:id/demote',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Demotes a global remap rule back to user-scoped. Admin-only.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RemapRuleDtoSchema) },
            'application/json': { schema: resolver(RemapRuleDtoSchema) },
            'text/json': { schema: resolver(RemapRuleDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Cbl/remap-rules/:id',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Updates a remap rule with issue-level detail (volume/chapter).',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RemapRuleDtoSchema) },
            'application/json': { schema: resolver(RemapRuleDtoSchema) },
            'text/json': { schema: resolver(RemapRuleDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator('json', UpdateRemapRuleDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Cbl/remap-rules/:id',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Deletes a remap rule. Users can only delete their own rules.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Cbl/browse',
    describeRoute({
      tags: ['Cbl'],
      summary: 'Provides the browse CBL Repo interface. Requires Download role.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CblRepoBrowseResultDtoSchema) },
            'application/json': { schema: resolver(CblRepoBrowseResultDtoSchema) },
            'text/json': { schema: resolver(CblRepoBrowseResultDtoSchema) },
          },
        },
      },
    }),
    validator('query', v.object({ path: v.optional(v.string(), '') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Chapter',
    describeRoute({
      tags: ['Chapter'],
      summary: 'Gets a single chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ChapterDtoSchema) },
            'application/json': { schema: resolver(ChapterDtoSchema) },
            'text/json': { schema: resolver(ChapterDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Chapter',
    describeRoute({
      tags: ['Chapter'],
      summary: 'Removes a Chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Chapter/restore-info',
    describeRoute({
      tags: ['Chapter'],
      summary: 'Returns information to restore chapters in the Kobo Sync UI',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ChapterRestoreInfoDtoSchema)) },
            'application/json': { schema: resolver(v.array(ChapterRestoreInfoDtoSchema)) },
            'text/json': { schema: resolver(v.array(ChapterRestoreInfoDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          syncPointId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Chapter/delete-multiple',
    describeRoute({
      tags: ['Chapter'],
      summary: 'Deletes multiple chapters and any volumes with no leftover chapters',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', DeleteChaptersDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Chapter/update',
    describeRoute({
      tags: ['Chapter'],
      summary: 'Update chapter metadata',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ChapterDtoSchema) },
            'application/json': { schema: resolver(ChapterDtoSchema) },
            'text/json': { schema: resolver(ChapterDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateChapterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Chapter/chapter-detail-plus',
    describeRoute({
      tags: ['Chapter'],
      summary: 'Returns Ratings and Reviews for an individual Chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ChapterDetailPlusDtoSchema) },
            'application/json': { schema: resolver(ChapterDetailPlusDtoSchema) },
            'text/json': { schema: resolver(ChapterDetailPlusDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection',
    describeRoute({
      tags: ['Collection'],
      summary: 'Returns all Collection tags for a given User',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AppUserCollectionDtoSchema)) },
            'application/json': { schema: resolver(v.array(AppUserCollectionDtoSchema)) },
            'text/json': { schema: resolver(v.array(AppUserCollectionDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ownedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        sortByLastModified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Collection',
    describeRoute({
      tags: ['Collection'],
      summary: 'Removes the collection tag from the user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          tagId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/single',
    describeRoute({
      tags: ['Collection'],
      summary: 'Returns a single Collection tag by Id for a given user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AppUserCollectionDtoSchema) },
            'application/json': { schema: resolver(AppUserCollectionDtoSchema) },
            'text/json': { schema: resolver(AppUserCollectionDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/all-series',
    describeRoute({
      tags: ['Collection'],
      summary:
        'Returns all collections that contain the Series for the user with the option to allow for promoted collections (non-user owned)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AppUserCollectionDtoSchema)) },
            'application/json': { schema: resolver(v.array(AppUserCollectionDtoSchema)) },
            'text/json': { schema: resolver(v.array(AppUserCollectionDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        seriesId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        ownedOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/name-exists',
    describeRoute({
      tags: ['Collection'],
      summary: 'Checks if a collection exists with the name',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/update',
    describeRoute({
      tags: ['Collection'],
      summary:
        'Updates an existing tag with a new title, promotion status, and summary.\n<remarks>UI does not contain controls to update title</remarks>',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AppUserCollectionDtoSchema) },
            'application/json': { schema: resolver(AppUserCollectionDtoSchema) },
            'text/json': { schema: resolver(AppUserCollectionDtoSchema) },
          },
        },
      },
    }),
    validator('json', AppUserCollectionDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/promote-multiple',
    describeRoute({
      tags: ['Collection'],
      summary:
        "Promote/UnPromote multiple collections in one go. Will only update the authenticated user's collections and will only work if the user has promotion role",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', PromoteCollectionsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/delete-multiple',
    describeRoute({
      tags: ['Collection'],
      summary: 'Delete multiple collections in one go',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', DeleteCollectionsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/update-for-series',
    describeRoute({
      tags: ['Collection'],
      summary: 'Adds multiple series to a collection. If tag id is 0, this will create a new tag.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', CollectionTagBulkAddDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/update-series',
    describeRoute({
      tags: ['Collection'],
      summary:
        'For a given tag, update the summary if summary has changed and remove a set of series from the tag.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateSeriesForTagDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Collection/mal-stacks',
    describeRoute({
      tags: ['Collection'],
      summary:
        'For the authenticated user, if they have an active Kavita+ subscription and a MAL username on record,\nfetch their Mal interest stacks (including restacks)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MalStackDtoSchema)) },
            'application/json': { schema: resolver(v.array(MalStackDtoSchema)) },
            'text/json': { schema: resolver(v.array(MalStackDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Collection/import-stack',
    describeRoute({
      tags: ['Collection'],
      summary: 'Imports a MAL Stack into Kavita',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MalStackDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/series',
    describeRoute({
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ColorScapeDtoSchema) },
            'application/json': { schema: resolver(ColorScapeDtoSchema) },
            'text/json': { schema: resolver(ColorScapeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/volume',
    describeRoute({
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a volume',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ColorScapeDtoSchema) },
            'application/json': { schema: resolver(ColorScapeDtoSchema) },
            'text/json': { schema: resolver(ColorScapeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/chapter',
    describeRoute({
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ColorScapeDtoSchema) },
            'application/json': { schema: resolver(ColorScapeDtoSchema) },
            'text/json': { schema: resolver(ColorScapeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/person',
    describeRoute({
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a person',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ColorScapeDtoSchema) },
            'application/json': { schema: resolver(ColorScapeDtoSchema) },
            'text/json': { schema: resolver(ColorScapeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          personId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/reading-list',
    describeRoute({
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a reading list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ColorScapeDtoSchema) },
            'application/json': { schema: resolver(ColorScapeDtoSchema) },
            'text/json': { schema: resolver(ColorScapeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ColorScape/collection',
    describeRoute({
      tags: ['ColorScape'],
      summary: 'Returns the color scape for a collection',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ColorScapeDtoSchema) },
            'application/json': { schema: resolver(ColorScapeDtoSchema) },
            'text/json': { schema: resolver(ColorScapeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/create',
    describeRoute({
      tags: ['Device'],
      summary: 'Creates a new Device',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(EmailDeviceDtoSchema) },
            'application/json': { schema: resolver(EmailDeviceDtoSchema) },
            'text/json': { schema: resolver(EmailDeviceDtoSchema) },
          },
        },
      },
    }),
    validator('json', CreateEmailDeviceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/update',
    describeRoute({
      tags: ['Device'],
      summary: 'Updates an existing Device',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(EmailDeviceDtoSchema) },
            'application/json': { schema: resolver(EmailDeviceDtoSchema) },
            'text/json': { schema: resolver(EmailDeviceDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateEmailDeviceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Device',
    describeRoute({
      tags: ['Device'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(EmailDeviceDtoSchema)) },
            'application/json': { schema: resolver(v.array(EmailDeviceDtoSchema)) },
            'text/json': { schema: resolver(v.array(EmailDeviceDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Device',
    describeRoute({
      tags: ['Device'],
      summary: 'Deletes the device from the user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/send-to',
    describeRoute({
      tags: ['Device'],
      summary: "Sends a collection of chapters to the user's device",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', SendToEmailDeviceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/send-series-to',
    describeRoute({
      tags: ['Device'],
      summary: 'Attempts to send a whole series to a device.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', SendSeriesToEmailDeviceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Device/client/devices',
    describeRoute({
      tags: ['Device'],
      summary: 'Get my client devices',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ClientDeviceDtoSchema)) },
            'application/json': { schema: resolver(v.array(ClientDeviceDtoSchema)) },
            'text/json': { schema: resolver(v.array(ClientDeviceDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        includeInactive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Device/client/all-devices',
    describeRoute({
      tags: ['Device'],
      summary: 'Get All user client devices',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ClientDeviceDtoSchema)) },
            'application/json': { schema: resolver(v.array(ClientDeviceDtoSchema)) },
            'text/json': { schema: resolver(v.array(ClientDeviceDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        includeInactive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Device/client/device',
    describeRoute({
      tags: ['Device'],
      summary: 'Removes the client device from DB',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          clientDeviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Device/client/update-name',
    describeRoute({
      tags: ['Device'],
      summary: 'Update the friendly name of the Device',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateClientDeviceNameDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/volume-size',
    describeRoute({
      tags: ['Download'],
      summary: 'For a given volume, return the size in bytes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-volume-size',
    describeRoute({
      tags: ['Download'],
      summary: 'For a set of volumes, return the size in bytes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', BulkVolumeSizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/chapter-size',
    describeRoute({
      tags: ['Download'],
      summary: 'For a given chapter, return the size in bytes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-chapter-size',
    describeRoute({
      tags: ['Download'],
      summary: 'For a set of chapters, return the size in bytes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', BulkChapterSizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/series-size',
    describeRoute({
      tags: ['Download'],
      summary: 'For a series, return the size in bytes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/readinglist-size',
    describeRoute({
      tags: ['Download'],
      summary:
        'Returns the filesize for all items of a reading list that the requesting user has access to',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-readinglist-size',
    describeRoute({
      tags: ['Download'],
      summary: 'Returns the mapping of readinglist -> size',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', BulkReadingListSizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bulk-series-size',
    describeRoute({
      tags: ['Download'],
      summary: 'For a set of series, return the size in bytes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.record(
                  v.string(),
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', BulkSeriesSizeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/volume',
    describeRoute({
      tags: ['Download'],
      summary:
        'Downloads all chapters within a volume. If the chapters are multiple zips, they will all be zipped up.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          correlationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/chapter',
    describeRoute({
      tags: ['Download'],
      summary:
        'Returns the zip for a single chapter. If the chapter contains multiple files, they will be zipped.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          correlationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Download/series',
    describeRoute({ tags: ['Download'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          correlationId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Download/bookmarks',
    describeRoute({
      tags: ['Download'],
      summary: 'Downloads all bookmarks in a zip for',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', DownloadBookmarkDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Email/all',
    describeRoute({
      tags: ['Email'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(EmailHistoryDtoSchema)) },
            'application/json': { schema: resolver(v.array(EmailHistoryDtoSchema)) },
            'text/json': { schema: resolver(v.array(EmailHistoryDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/series',
    describeRoute({
      tags: ['Filter'],
      summary: 'Creates or Updates the Series filter',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/reading-list',
    describeRoute({
      tags: ['Filter'],
      summary: 'Creates or Updates the Reading List filter',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', ReadingListFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/person',
    describeRoute({
      tags: ['Filter'],
      summary: 'Creates or Updates the Person filter',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', PersonFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/update/annotation',
    describeRoute({
      tags: ['Filter'],
      summary: 'Creates or Updates the Reading List filter',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', AnnotationFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Filter',
    describeRoute({
      tags: ['Filter'],
      summary: 'All Smart Filters for the authenticated user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SmartFilterDtoSchema)) },
            'application/json': { schema: resolver(v.array(SmartFilterDtoSchema)) },
            'text/json': { schema: resolver(v.array(SmartFilterDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Filter',
    describeRoute({
      tags: ['Filter'],
      summary: 'Delete the smart filter for the authenticated user',
      description: 'User must not be in Kavita.Models.Constants.PolicyConstants.ReadOnlyRole',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          filterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/series',
    describeRoute({
      tags: ['Filter'],
      summary: 'Encode a Series filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/reading-list',
    describeRoute({
      tags: ['Filter'],
      summary: 'Encode a Reading List filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', ReadingListFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/person',
    describeRoute({
      tags: ['Filter'],
      summary: 'Encode a Person Filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', PersonFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/encode/annotation',
    describeRoute({
      tags: ['Filter'],
      summary: 'Encode an Annotation Filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', AnnotationFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/decode',
    describeRoute({
      tags: ['Filter'],
      summary: 'Decodes the Filter',
      description:
        'Decoded filter will always have the same shape of Kavita.Models.DTOs.Filtering.v2.IFilterDto`2.\n            The concrete class is driven by `EntityType`.\n            Classes: Kavita.Models.DTOs.Filtering.v2.Requests.SeriesFilterV2Dto, Kavita.Models.DTOs.Filtering.v2.Requests.PersonFilterDto, Kavita.Models.DTOs.Filtering.v2.Requests.AnnotationFilterDto, Kavita.Models.DTOs.Filtering.v2.Requests.ReadingListFilterDto',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(IFilterDtoSchema) },
            'application/json': { schema: resolver(IFilterDtoSchema) },
            'text/json': { schema: resolver(IFilterDtoSchema) },
          },
        },
      },
    }),
    validator('json', DecodeFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Filter/rename',
    describeRoute({
      tags: ['Filter'],
      summary: 'Rename a Smart Filter given the filterId and new name',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        filterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        name: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Font/all',
    describeRoute({
      tags: ['Font'],
      summary: 'List out the fonts',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(EpubFontDtoSchema)) },
            'application/json': { schema: resolver(v.array(EpubFontDtoSchema)) },
            'text/json': { schema: resolver(v.array(EpubFontDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Font',
    describeRoute({
      tags: ['Font'],
      summary: 'Returns a font file',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          fontId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Font',
    describeRoute({
      tags: ['Font'],
      summary:
        'Removes a font family from the system. The family is validated for in-use server side and only removed when\nit is not selected by a user, or when force is true.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(FontDeleteResultDtoSchema) },
            'application/json': { schema: resolver(FontDeleteResultDtoSchema) },
            'text/json': { schema: resolver(FontDeleteResultDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        fontId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Font/upload',
    describeRoute({
      tags: ['Font'],
      summary: 'Manual upload',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(EpubFontDtoSchema) },
            'application/json': { schema: resolver(EpubFontDtoSchema) },
            'text/json': { schema: resolver(EpubFontDtoSchema) },
          },
        },
      },
    }),
    validator('form', v.partial(v.object({ formFile: v.pipe(v.file(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Font/upload-by-url',
    describeRoute({
      tags: ['Font'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(EpubFontDtoSchema)) },
            'application/json': { schema: resolver(v.array(EpubFontDtoSchema)) },
            'text/json': { schema: resolver(v.array(EpubFontDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ url: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Health',
    describeRoute({
      tags: ['Health'],
      summary: 'No-op method that just returns Ok. Used for health checks in Docker containers.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/chapter-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for Chapter',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/library-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for Library',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/volume-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for Volume',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/series-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for Series',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/collection-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for Collection',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          collectionTagId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/readinglist-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for a Reading List',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/bookmark',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns image for a given bookmark page',
      description:
        'This request is served unauthenticated, but user must be passed via api key to validate',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        chapterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageNum: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        imageOffset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/web-link',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns the image associated with a web-link',
      responses: { '200': { description: 'OK' } },
    }),
    validator('query', v.partial(v.object({ url: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/publisher',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns the image associated with a publisher',
      responses: { '200': { description: 'OK' } },
    }),
    validator('query', v.partial(v.object({ publisherName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/person-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for Person',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          personId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/user-cover',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns cover image for User',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/cover-upload',
    describeRoute({
      tags: ['Image'],
      summary: 'Returns a temp coverupload image',
      description: 'Requires Admin Role to perform upload',
      responses: { '200': { description: 'OK' } },
    }),
    validator('query', v.partial(v.object({ filename: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/external/series',
    describeRoute({
      tags: ['Image'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
            'application/json': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
            'text/json': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/external/volume',
    describeRoute({
      tags: ['Image'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
            'application/json': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
            'text/json': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Image/external/chapter',
    describeRoute({
      tags: ['Image'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
            'application/json': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
            'text/json': { schema: resolver(v.array(ExternalCoverResponseDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kavita-plus-audit/entries',
    describeRoute({
      tags: ['KavitaPlusAudit'],
      summary: 'Returns a paged, filtered list of all Kavita+ audit events. Admin only.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(KavitaPlusAuditEntryDtoSchema)) },
            'application/json': { schema: resolver(v.array(KavitaPlusAuditEntryDtoSchema)) },
            'text/json': { schema: resolver(v.array(KavitaPlusAuditEntryDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', KavitaPlusAuditFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kavita-plus-audit/entries/series/:seriesId',
    describeRoute({
      tags: ['KavitaPlusAudit'],
      summary:
        'Returns Kavita+ audit info scoped to a single series, for the popover.\nScrobble events are filtered to the calling user unless they are an admin.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KavitaPlusAuditSeriesInfoDtoSchema) },
            'application/json': { schema: resolver(KavitaPlusAuditSeriesInfoDtoSchema) },
            'text/json': { schema: resolver(KavitaPlusAuditSeriesInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kavita-plus-audit/stats',
    describeRoute({
      tags: ['KavitaPlusAudit'],
      summary: 'Returns aggregate stats for the admin audit feed',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KavitaPlusAuditStatsDtoSchema) },
            'application/json': { schema: resolver(KavitaPlusAuditStatsDtoSchema) },
            'text/json': { schema: resolver(KavitaPlusAuditStatsDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kavita-plus-audit/my-stats',
    describeRoute({
      tags: ['KavitaPlusAudit'],
      summary: 'Aggregate stats for my activity audit feed',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KavitaPlusMyAuditStatsDtoSchema) },
            'application/json': { schema: resolver(KavitaPlusMyAuditStatsDtoSchema) },
            'text/json': { schema: resolver(KavitaPlusMyAuditStatsDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/kavita-plus-audit/my-activity',
    describeRoute({
      tags: ['KavitaPlusAudit'],
      summary: "Returns the calling user's own Kavita+ activity, paged and filtered.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(KavitaPlusAuditEntryDtoSchema)) },
            'application/json': { schema: resolver(v.array(KavitaPlusAuditEntryDtoSchema)) },
            'text/json': { schema: resolver(v.array(KavitaPlusAuditEntryDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', KavitaPlusAuditFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/kavita-plus-audit/failed-scrobble-events',
    describeRoute({
      tags: ['KavitaPlusAudit'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/content/:bookId/annotations',
    describeRoute({
      tags: ['KoboAnnotation'],
      summary:
        'Returns annotations for the given book\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ bookId: v.string() })),
    validator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v3/content/:bookId/annotations',
    describeRoute({
      tags: ['KoboAnnotation'],
      summary: 'Update an annotation\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ bookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/content/checkforchanges',
    describeRoute({
      tags: ['KoboAnnotation'],
      summary:
        'Check if the given books have had any changes since their last ETag\n            \nNot intended for use beyond Kobo devices',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Koreader/:apiKey/users/auth',
    describeRoute({ tags: ['Koreader'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/Koreader/:apiKey/syncs/progress',
    describeRoute({
      tags: ['Koreader'],
      summary:
        'Syncs book progress with Kavita. Will attempt to save the underlying reader position if possible.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KoreaderProgressUpdateDtoSchema) },
            'application/json': { schema: resolver(KoreaderProgressUpdateDtoSchema) },
            'text/json': { schema: resolver(KoreaderProgressUpdateDtoSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator('json', KoreaderBookDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Koreader/:apiKey/syncs/progress/:ebookHash',
    describeRoute({
      tags: ['Koreader'],
      summary: 'Gets book progress from Kavita, if not found will return a 400',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string(), ebookHash: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/create',
    describeRoute({
      tags: ['Library'],
      summary:
        'Creates a new Library. Upon library creation, adds new library to all Admin accounts.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(LibraryDtoSchema) },
            'application/json': { schema: resolver(LibraryDtoSchema) },
            'text/json': { schema: resolver(LibraryDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateLibraryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/list',
    describeRoute({
      tags: ['Library'],
      summary:
        'Returns a list of directories for a given path. If path is empty, returns root drives.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DirectoryDtoSchema)) },
            'application/json': { schema: resolver(v.array(DirectoryDtoSchema)) },
            'text/json': { schema: resolver(v.array(DirectoryDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ path: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/has-files-at-root',
    describeRoute({
      tags: ['Library'],
      summary:
        'For each root, checks if there are any supported files at root to warn the user during library creation about an invalid setup',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(v.string())) },
            'application/json': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
          },
        },
      },
    }),
    validator('json', CheckForFilesInFolderRootsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library',
    describeRoute({
      tags: ['Library'],
      summary: 'Return a specific library',
      description:
        'If the user is not an admin, only id, type, and name will be returned (Kavita.Models.DTOs.LiteLibraryDto)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(LibraryDtoSchema) },
            'application/json': { schema: resolver(LibraryDtoSchema) },
            'text/json': { schema: resolver(LibraryDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/libraries',
    describeRoute({
      tags: ['Library'],
      summary: 'Return all libraries in the Server',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LibraryDtoSchema)) },
            'application/json': { schema: resolver(v.array(LibraryDtoSchema)) },
            'text/json': { schema: resolver(v.array(LibraryDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/user-libraries',
    describeRoute({
      tags: ['Library'],
      summary: 'Gets libraries for the given user that you also have access to',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LibraryDtoSchema)) },
            'application/json': { schema: resolver(v.array(LibraryDtoSchema)) },
            'text/json': { schema: resolver(v.array(LibraryDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/jump-bar',
    describeRoute({
      tags: ['Library'],
      summary: 'For a given library, generate the jump bar information',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(JumpKeyDtoSchema)) },
            'application/json': { schema: resolver(v.array(JumpKeyDtoSchema)) },
            'text/json': { schema: resolver(v.array(JumpKeyDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/grant-access',
    describeRoute({
      tags: ['Library'],
      summary: 'Grants a user account access to a Library',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MemberDtoSchema) },
            'application/json': { schema: resolver(MemberDtoSchema) },
            'text/json': { schema: resolver(MemberDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateLibraryForUserDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan',
    describeRoute({
      tags: ['Library'],
      summary: 'Scans a given library for file changes.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        libraryId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/folder-watch/retry',
    describeRoute({
      tags: ['Library'],
      summary: 'Watches the library again after its watcher missed a change or kept failing',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(FolderWatchStatusDtoSchema) },
            'application/json': { schema: resolver(FolderWatchStatusDtoSchema) },
            'text/json': { schema: resolver(FolderWatchStatusDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/watch-status',
    describeRoute({
      tags: ['Library'],
      summary: 'How the library notices changes now and why',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(FolderWatchStatusDtoSchema) },
            'application/json': { schema: resolver(FolderWatchStatusDtoSchema) },
            'text/json': { schema: resolver(FolderWatchStatusDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan-multiple',
    describeRoute({
      tags: ['Library'],
      summary: 'Enqueues a bunch of library scans',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', BulkActionDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan-all',
    describeRoute({
      tags: ['Library'],
      summary:
        'Scans a given library for file changes. If another scan task is in progress, will reschedule the invocation for 3 hours in future.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/refresh-metadata',
    describeRoute({ tags: ['Library'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        libraryId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        forceColorscape: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/refresh-metadata-multiple',
    describeRoute({ tags: ['Library'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        forceColorscape: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator('json', BulkActionDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/copy-settings-from',
    describeRoute({
      tags: ['Library'],
      summary: 'Copy the library settings (adv tab + optional type) to a set of other libraries.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', CopySettingsFromLibraryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/scan-folder',
    describeRoute({
      tags: ['Library'],
      summary:
        'Given a valid path, will invoke either a Scan Series or Scan Library. If the folder does not exist within Kavita, the request will be ignored',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', ScanFolderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Library/delete',
    describeRoute({
      tags: ['Library'],
      summary: 'Deletes the library and all series within it.',
      description: 'This does not touch any files',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Library/delete-multiple',
    describeRoute({
      tags: ['Library'],
      summary: 'Deletes multiple libraries and all series within it.',
      description: 'This does not touch any files',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/name-exists',
    describeRoute({
      tags: ['Library'],
      summary: 'Checks if the library name exists or not',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Library/update',
    describeRoute({
      tags: ['Library'],
      summary: 'Updates an existing Library with new name, folders, and/or type.',
      description: 'Any folder or type change will invoke a scan.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateLibraryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/metadata-providers',
    describeRoute({
      tags: ['Library'],
      summary:
        'Return all Kavita.Models.Entities.Enums.MetadataProviders that are supported by the given Kavita.Models.Entities.Enums.LibraryType"/>',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MetadataProviderSchema)) },
            'application/json': { schema: resolver(v.array(MetadataProviderSchema)) },
            'text/json': { schema: resolver(v.array(MetadataProviderSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryType: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
              ]),
            ),
            v.description(
              'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/metadata-enabled-libraries',
    describeRoute({
      tags: ['Library'],
      summary: 'Kavita.Models.Entities.Enums.LibraryType with KavitaPlus metadata support',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LibraryTypeSchema)) },
            'application/json': { schema: resolver(v.array(LibraryTypeSchema)) },
            'text/json': { schema: resolver(v.array(LibraryTypeSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/scrobble-enabled-libraries',
    describeRoute({
      tags: ['Library'],
      summary: 'Kavita.Models.Entities.Enums.LibraryType with KavitaPlus scrobble support',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LibraryTypeSchema)) },
            'application/json': { schema: resolver(v.array(LibraryTypeSchema)) },
            'text/json': { schema: resolver(v.array(LibraryTypeSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Library/type',
    describeRoute({
      tags: ['Library'],
      summary: 'Returns the type of the underlying library',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(LibraryTypeSchema) },
            'application/json': { schema: resolver(LibraryTypeSchema) },
            'text/json': { schema: resolver(LibraryTypeSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/valid-license',
    describeRoute({
      tags: ['License'],
      summary: "Checks if the user's license is valid or not",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceCheck: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/has-license',
    describeRoute({
      tags: ['License'],
      summary:
        'Has any license registered with the instance. Does not validate against Kavita+ API',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/info',
    describeRoute({
      tags: ['License'],
      summary: 'Asks Kavita+ for the latest license info',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(LicenseInfoDtoSchema) },
            'application/json': { schema: resolver(LicenseInfoDtoSchema) },
            'text/json': { schema: resolver(LicenseInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceCheck: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License',
    describeRoute({
      tags: ['License'],
      summary: 'Updates server license',
      description: 'Caches the result when successful',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KavitaPlusRegisterResultDtoSchema) },
            'application/json': { schema: resolver(KavitaPlusRegisterResultDtoSchema) },
            'text/json': { schema: resolver(KavitaPlusRegisterResultDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateLicenseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/License',
    describeRoute({
      tags: ['License'],
      summary: 'Remove the Kavita+ License on the Server',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License/reset',
    describeRoute({
      tags: ['License'],
      summary: 'Break the registration between Kavita+ and this instance',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateLicenseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License/resend-license',
    describeRoute({
      tags: ['License'],
      summary: 'Resend the welcome email to the user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/provider-health',
    describeRoute({
      tags: ['License'],
      summary:
        'Provides a 15 min snapshot of Kavita+ Providers (Hardcover, AniList, MangaBaka, etc.) API health.\nKavita caches every 45 mins.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(KavitaPlusProviderHealthSnapshotDtoSchema)) },
            'application/json': {
              schema: resolver(v.array(KavitaPlusProviderHealthSnapshotDtoSchema)),
            },
            'text/json': { schema: resolver(v.array(KavitaPlusProviderHealthSnapshotDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceCheck: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/stats',
    describeRoute({
      tags: ['License'],
      summary: 'Providers how many interactions this license has had with Kavita+ over a lifetime',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KavitaPlusLicenseUsageDtoSchema) },
            'application/json': { schema: resolver(KavitaPlusLicenseUsageDtoSchema) },
            'text/json': { schema: resolver(KavitaPlusLicenseUsageDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/License/cancel',
    describeRoute({
      tags: ['License'],
      summary:
        'Cancels the active Kavita+ Subscription tied to this server. License will elapse at end of billing period.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', CancelKavitaPlusLicenseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/License/products',
    describeRoute({
      tags: ['License'],
      summary:
        'Returns the available Kavita+ products (billing interval and list price) the renew flow can select.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(KavitaPlusProductInfoDtoSchema)) },
            'application/json': { schema: resolver(v.array(KavitaPlusProductInfoDtoSchema)) },
            'text/json': { schema: resolver(v.array(KavitaPlusProductInfoDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License/renew',
    describeRoute({
      tags: ['License'],
      summary:
        'Renews the subscription on the given billing interval and returns the Stripe Checkout (Pay Now) URL the customer visits to pay.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', RenewKavitaPlusLicenseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/License/change-email',
    describeRoute({
      tags: ['License'],
      summary:
        'Change email on Kavita+ License/Stripe - Sends a confirmation email on Kavita+ side. No-op for server.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('json', ChangeEmailOnLicenseDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Locale',
    describeRoute({
      tags: ['Locale'],
      summary: 'Returns all applicable locales on the server',
      description: 'This can be cached as it will not change per version.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(KavitaLocaleSchema)) },
            'application/json': { schema: resolver(v.array(KavitaLocaleSchema)) },
            'text/json': { schema: resolver(v.array(KavitaLocaleSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Manage/series-metadata',
    describeRoute({
      tags: ['Manage'],
      summary:
        'Returns a list of all Series that is Kavita+ applicable to metadata match and the status of it',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ManageMatchSeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(ManageMatchSeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(ManageMatchSeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', ManageMatchFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Manage/matched-series-counts',
    describeRoute({
      tags: ['Manage'],
      summary: 'Returns high level counts for matched series page',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MatchedExternalSeriesCountDtoSchema) },
            'application/json': { schema: resolver(MatchedExternalSeriesCountDtoSchema) },
            'text/json': { schema: resolver(MatchedExternalSeriesCountDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/genres',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches genres from the instance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(GenreTagDtoSchema)) },
            'application/json': { schema: resolver(v.array(GenreTagDtoSchema)) },
            'text/json': { schema: resolver(v.array(GenreTagDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryIds: v.string(),
          context: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(4)]),
            ),
            v.description('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Metadata/genres-with-counts',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Returns a list of Genres with counts for counts when Genre is on Series/Chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BrowseGenreDtoSchema)) },
            'application/json': { schema: resolver(v.array(BrowseGenreDtoSchema)) },
            'text/json': { schema: resolver(v.array(BrowseGenreDtoSchema)) },
          },
        },
      },
    }),
    validator('json', UserParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/people-by-role',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches people from the instance by role',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonDtoSchema)) },
            'application/json': { schema: resolver(v.array(PersonDtoSchema)) },
            'text/json': { schema: resolver(v.array(PersonDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          role: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
              ]),
            ),
            v.description(
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/people',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches people from the instance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonDtoSchema)) },
            'application/json': { schema: resolver(v.array(PersonDtoSchema)) },
            'text/json': { schema: resolver(v.array(PersonDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ libraryIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/tags',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches all tags from the instance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(TagDtoSchema)) },
            'application/json': { schema: resolver(v.array(TagDtoSchema)) },
            'text/json': { schema: resolver(v.array(TagDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ libraryIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/readinglist-tags',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches Reading List Tags from the instance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingListTagDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingListTagDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingListTagDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Metadata/tags-with-counts',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Returns a list of Tags with counts for counts when Tag is on Series/Chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BrowseTagDtoSchema)) },
            'application/json': { schema: resolver(v.array(BrowseTagDtoSchema)) },
            'text/json': { schema: resolver(v.array(BrowseTagDtoSchema)) },
          },
        },
      },
    }),
    validator('json', UserParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/age-ratings',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches all age ratings from the instance',
      description: 'This API is cached for 1 hour, varying by libraryIds',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AgeRatingDtoSchema)) },
            'application/json': { schema: resolver(v.array(AgeRatingDtoSchema)) },
            'text/json': { schema: resolver(v.array(AgeRatingDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ libraryIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/publication-status',
    describeRoute({
      tags: ['Metadata'],
      summary: "Fetches all publication status' from the instance",
      description: 'This API is cached for 1 hour, varying by libraryIds',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AgeRatingDtoSchema)) },
            'application/json': { schema: resolver(v.array(AgeRatingDtoSchema)) },
            'text/json': { schema: resolver(v.array(AgeRatingDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ libraryIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/languages',
    describeRoute({
      tags: ['Metadata'],
      summary:
        'Fetches all age languages from the libraries passed (or if none passed, all in the server)',
      description:
        'This does not perform RBS for the user if they have Library access due to the non-sensitive nature of languages',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LanguageDtoSchema)) },
            'application/json': { schema: resolver(v.array(LanguageDtoSchema)) },
            'text/json': { schema: resolver(v.array(LanguageDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ libraryIds: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/all-languages',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Returns all languages Kavita can accept',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LanguageDtoSchema)) },
            'application/json': { schema: resolver(v.array(LanguageDtoSchema)) },
            'text/json': { schema: resolver(v.array(LanguageDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/all-bcp47-languages',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Returns a list of all BCP47 Languages. `IsoCode` stores the BCP47 code',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LanguageDtoSchema)) },
            'application/json': { schema: resolver(v.array(LanguageDtoSchema)) },
            'text/json': { schema: resolver(v.array(LanguageDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/language-title',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Given a language code returns the display name',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ code: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Metadata/series-detail-plus',
    describeRoute({
      tags: ['Metadata'],
      summary: 'Fetches the details needed from Kavita+ for Series Detail page',
      description: 'This will hit upstream K+ if the data in local db is 2 weeks old',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesDetailPlusDtoSchema) },
            'application/json': { schema: resolver(SeriesDetailPlusDtoSchema) },
            'text/json': { schema: resolver(SeriesDetailPlusDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          libraryType: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
              ]),
            ),
            v.description(
              'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/OAuth/start',
    describeRoute({
      tags: ['OAuth'],
      summary: 'Start the OAuth flow for the given upstream, redirect (302!) to KavitaPlus',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          upstream: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/OAuth/callback',
    describeRoute({
      tags: ['OAuth'],
      summary: 'Callback from KavitaPlus.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          upstream: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Members:\n- `0` — Discord\n- `1` — MangaBaka\n- `2` — AniList\n- `3` — MyAnimeList\n- `4` — Hardcover',
            ),
          ),
          token: v.string(),
          apiKey: v.string(),
          refreshToken: v.string(),
          expiresIn: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey',
    describeRoute({
      tags: ['Opds'],
      summary: "Returns the Catalogue for Kavita's OPDS Service",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Opds/:apiKey',
    describeRoute({
      tags: ['Opds'],
      summary: "Returns the Catalogue for Kavita's OPDS Service",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/smart-filters/:filterId',
    describeRoute({
      tags: ['Opds'],
      summary: "Get the User's Smart Filter - Supports Pagination",
      description:
        'Smart filters have different entity types, this will resolve to the underlying entity',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        apiKey: v.string(),
        filterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/smart-filters',
    describeRoute({
      tags: ['Opds'],
      summary: "Get the User's Smart Filters (Dashboard Context) - Supports Pagination",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/libraries',
    describeRoute({
      tags: ['Opds'],
      summary: "Get the User's Libraries - No Pagination Support",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/want-to-read',
    describeRoute({
      tags: ['Opds'],
      summary: "Get the User's Want to Read list - Supports Pagination",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/collections',
    describeRoute({
      tags: ['Opds'],
      summary: 'Get all Collections - Supports Pagination',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/collections/:collectionId',
    describeRoute({
      tags: ['Opds'],
      summary: 'Get Series for a given Collection - Supports Pagination',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        collectionId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/reading-list',
    describeRoute({
      tags: ['Opds'],
      summary: "Get a User's Reading Lists - Supports Pagination",
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/reading-list/:readingListId',
    describeRoute({
      tags: ['Opds'],
      summary: 'Returns individual items (chapters) from Reading List by ID - Supports Pagination',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        readingListId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/libraries/:libraryId',
    describeRoute({
      tags: ['Opds'],
      summary: 'Returns Series from the Library - Supports Pagination',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        libraryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        apiKey: v.string(),
      }),
    ),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/recently-added',
    describeRoute({
      tags: ['Opds'],
      summary: 'Returns Recently Added (Dashboard Feed) - Supports Pagination',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/recently-updated',
    describeRoute({
      tags: ['Opds'],
      summary:
        'Get the Recently Updated Series (Dashboard) - Pagination available, total pages will not be filled due to underlying implementation',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/on-deck',
    describeRoute({
      tags: ['Opds'],
      summary: 'Get the On Deck (Dashboard) - Supports Pagination',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        pageNumber: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series',
    describeRoute({
      tags: ['Opds'],
      summary: 'OPDS Search endpoint',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator('query', v.partial(v.object({ query: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/search',
    describeRoute({ tags: ['Opds'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId',
    describeRoute({
      tags: ['Opds'],
      summary: 'Returns the items within a Series (Series Detail)',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId',
    describeRoute({
      tags: ['Opds'],
      summary: 'Returns items for a given Volume',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        volumeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId',
    describeRoute({
      tags: ['Opds'],
      summary: 'Gets items for a given Chapter',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        volumeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/series/:seriesId/volume/:volumeId/chapter/:chapterId/download/:filename',
    describeRoute({
      tags: ['Opds'],
      summary: 'Downloads a file (user must have download permission)',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        apiKey: v.string(),
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        volumeId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        chapterId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        filename: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/image',
    describeRoute({
      tags: ['Opds'],
      summary: 'This returns a streamed image following OPDS-PS v1.2',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ apiKey: v.string() })),
    validator(
      'query',
      v.object({
        libraryId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        seriesId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        volumeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        chapterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        pageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        saveProgress: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Opds/:apiKey/favicon',
    describeRoute({ tags: ['Opds'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Panels/save-progress',
    describeRoute({
      tags: ['Panels'],
      summary:
        'Saves the progress of a given chapter. This will generate a reading session with the estimated time from the\nlast progress till the current',
      responses: { '200': { description: 'OK' } },
    }),
    validator('query', v.partial(v.object({ apiKey: v.string() }))),
    validator('json', ProgressDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Panels/get-progress',
    describeRoute({
      tags: ['Panels'],
      summary: 'Gets the Progress of a given chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ProgressDtoSchema) },
            'application/json': { schema: resolver(ProgressDtoSchema) },
            'text/json': { schema: resolver(ProgressDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person',
    describeRoute({
      tags: ['Person'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(PersonDtoSchema) },
            'application/json': { schema: resolver(PersonDtoSchema) },
            'text/json': { schema: resolver(PersonDtoSchema) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/search',
    describeRoute({
      tags: ['Person'],
      summary: 'Find a person by name or alias against a query string',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonDtoSchema)) },
            'application/json': { schema: resolver(v.array(PersonDtoSchema)) },
            'text/json': { schema: resolver(v.array(PersonDtoSchema)) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ queryString: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/roles',
    describeRoute({
      tags: ['Person'],
      summary: 'Returns all roles for a Person',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonRoleSchema)) },
            'application/json': { schema: resolver(v.array(PersonRoleSchema)) },
            'text/json': { schema: resolver(v.array(PersonRoleSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          personId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/all',
    describeRoute({
      tags: ['Person'],
      summary: 'Returns a list of authors and artists for browsing',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BrowsePersonDtoSchema)) },
            'application/json': { schema: resolver(v.array(BrowsePersonDtoSchema)) },
            'text/json': { schema: resolver(v.array(BrowsePersonDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', PersonFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/update',
    describeRoute({
      tags: ['Person'],
      summary: 'Updates the Person',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(PersonDtoSchema) },
            'application/json': { schema: resolver(PersonDtoSchema) },
            'text/json': { schema: resolver(PersonDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdatePersonDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/coversdb-image',
    describeRoute({
      tags: ['Person'],
      summary:
        'Returns the CoversDB image url for a Person, if one can be matched. Does not apply the cover.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          personId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/series-known-for',
    describeRoute({
      tags: ['Person'],
      summary:
        'Returns the top 20 series that the "person" is known for. This will use Average Rating when applicable (Kavita+ field), else it\'s a random sort',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          personId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Person/chapters-by-role',
    describeRoute({
      tags: ['Person'],
      summary: 'Returns all individual chapters by role. Limited to 20 results.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(StandaloneChapterDtoSchema)) },
            'application/json': { schema: resolver(v.array(StandaloneChapterDtoSchema)) },
            'text/json': { schema: resolver(v.array(StandaloneChapterDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          personId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          role: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
              ]),
            ),
            v.description(
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/merge',
    describeRoute({
      tags: ['Person'],
      summary: 'Merges Persons into one, this action is irreversible',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(PersonDtoSchema) },
            'application/json': { schema: resolver(PersonDtoSchema) },
            'text/json': { schema: resolver(PersonDtoSchema) },
          },
        },
      },
    }),
    validator('json', PersonMergeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Person/valid-alias',
    describeRoute({
      tags: ['Person'],
      summary:
        'Ensure the alias is valid to be added. For example, the alias cannot be on another person or be the same as the current person name/alias.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('json', PersonAliasCheckDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Plugin/authenticate',
    describeRoute({
      tags: ['Plugin'],
      summary:
        'Authenticate with the Server given an auth key. This will log you in by returning the user object and the JWT token.',
      description:
        'This API is not fully built out and may require more information in later releases',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserDtoSchema) },
            'application/json': { schema: resolver(UserDtoSchema) },
            'text/json': { schema: resolver(UserDtoSchema) },
          },
        },
      },
    }),
    validator('query', v.object({ apiKey: v.string(), pluginName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Plugin/version',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Returns the version of the Kavita install',
      description: 'This will log unauthorized requests to Security log',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('query', v.object({ apiKey: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Plugin/authkey-expires',
    describeRoute({
      tags: ['Plugin'],
      summary: 'Returns the expiration (UTC) of the authenticated Auth key (or null if none set)',
      description: 'Will always return null if the Auth Key does not belong to this account',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AuthKeyExpiresAtDtoSchema) },
            'application/json': { schema: resolver(AuthKeyExpiresAtDtoSchema) },
            'text/json': { schema: resolver(AuthKeyExpiresAtDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Plugin/parse',
    describeRoute({
      tags: ['Plugin'],
      summary:
        'Parse a string and return Parsed information from it. Does not support any directory fallback parsing',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ParseResultDtoSchema) },
            'application/json': { schema: resolver(ParseResultDtoSchema) },
            'text/json': { schema: resolver(ParseResultDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1000)),
          libraryType: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 3, 4, 5] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
              ]),
            ),
            v.description(
              'Members:\n- `0` — Manga\n- `1` — Comic (Flexible) (Comic)\n- `2` — Book\n- `3` — Image\n- `4` — Light Novel (LightNovel)\n- `5` — Comic (ComicVine)',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Plugin/parse-bulk',
    describeRoute({
      tags: ['Plugin'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ParseBulkResponseDtoSchema) },
            'application/json': { schema: resolver(ParseBulkResponseDtoSchema) },
            'text/json': { schema: resolver(ParseBulkResponseDtoSchema) },
          },
        },
      },
    }),
    validator('json', ParseBulkRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Rating/series',
    describeRoute({
      tags: ['Rating'],
      summary: "Update the users' rating of the given series",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateRatingDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Rating/chapter',
    describeRoute({
      tags: ['Rating'],
      summary: "Update the users' rating of the given chapter",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateRatingDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Rating/overall-series',
    describeRoute({
      tags: ['Rating'],
      summary: 'Overall rating from all Kavita users for a given Series',
      description: 'If the authenticated user is the only user to have rated the series, returns 0',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RatingDtoSchema) },
            'application/json': { schema: resolver(RatingDtoSchema) },
            'text/json': { schema: resolver(RatingDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Rating/overall-chapter',
    describeRoute({
      tags: ['Rating'],
      summary: 'Overall rating from all Kavita users for a given Chapter',
      description:
        'If the authenticated user is the only user to have rated the chapter, returns 0',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RatingDtoSchema) },
            'application/json': { schema: resolver(RatingDtoSchema) },
            'text/json': { schema: resolver(RatingDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/pdf',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns the PDF for the chapterId.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        chapterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        apiKey: v.optional(v.string()),
        extractPdf: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/image',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns an image for a given chapter. Will perform bounding checks',
      description: 'This will cache the chapter images for reading',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        chapterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        apiKey: v.optional(v.string()),
        extractPdf: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/thumbnail',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns a thumbnail for the given page number',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageNum: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/bookmark-image',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Returns an image for a given bookmark series. Side effect: This will cache the bookmark images for reading.',
      description: 'We must use api key as bookmarks could be leaked to other users via the API',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          apiKey: v.string(),
          page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/file-dimensions',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Returns the file dimensions for all pages in a chapter. If the underlying chapter is PDF, use extractPDF to unpack as images.',
      description:
        'This has a side effect of caching the images.\n            This will only be populated on archive filetypes and not in bookmark mode',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(FileDimensionDtoSchema)) },
            'application/json': { schema: resolver(v.array(FileDimensionDtoSchema)) },
            'text/json': { schema: resolver(v.array(FileDimensionDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        chapterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        extractPdf: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/chapter-info',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Returns various information about a Chapter. Side effect: This will cache the chapter images for reading.',
      description:
        'This is generally the first call when attempting to read to allow pre-generation of assets needed for reading',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ChapterInfoDtoSchema) },
            'application/json': { schema: resolver(ChapterInfoDtoSchema) },
            'text/json': { schema: resolver(ChapterInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        chapterId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        extractPdf: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        includeDimensions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/bookmark-info',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Returns various information about all bookmark files for a Series. Side effect: This will cache the bookmark images for reading.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookmarkInfoDtoSchema) },
            'application/json': { schema: resolver(BookmarkInfoDtoSchema) },
            'text/json': { schema: resolver(BookmarkInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        seriesId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        includeDimensions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-chapter-read',
    describeRoute({
      tags: ['Reader'],
      summary: 'Mark a single chapter as read',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkChapterReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-read',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Marks a Series as read. All volumes and chapters will be marked as read during this process.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-unread',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Marks a Series as Unread. All volumes and chapters will be marked as unread during this process.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-volume-unread',
    describeRoute({
      tags: ['Reader'],
      summary: 'Marks all chapters within a volume as unread',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkVolumeReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-volume-read',
    describeRoute({
      tags: ['Reader'],
      summary: 'Marks all chapters within a volume as Read',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkVolumeReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-read',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Marks all chapters within a list of volumes as Read. All volumes must belong to the same Series.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkVolumesReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-unread',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Marks all chapters within a list of volumes as Unread. All volumes must belong to the same Series.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkVolumesReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-series-read',
    describeRoute({
      tags: ['Reader'],
      summary: 'Marks all chapters within a list of series as Read.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkMultipleSeriesAsReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/mark-multiple-series-unread',
    describeRoute({
      tags: ['Reader'],
      summary: 'Marks all chapters within a list of series as Unread.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', MarkMultipleSeriesAsReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/get-progress',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns Progress (page number) for a chapter for the logged in user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ProgressDtoSchema) },
            'application/json': { schema: resolver(ProgressDtoSchema) },
            'text/json': { schema: resolver(ProgressDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/progress',
    describeRoute({
      tags: ['Reader'],
      summary: 'Save page against Chapter for authenticated user',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', ProgressDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/continue-point',
    describeRoute({
      tags: ['Reader'],
      summary:
        'Continue point is the chapter which you should start reading again from. If there is no progress on a series, then the first chapter will be returned (non-special unless only specials).\nOtherwise, loop through the chapters and volumes in order to find the next chapter which has progress.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ChapterDtoSchema) },
            'application/json': { schema: resolver(ChapterDtoSchema) },
            'text/json': { schema: resolver(ChapterDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/has-progress',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns if the user has reading progress on the Series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/chapter-bookmarks',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns a list of bookmarked pages for a given Chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'application/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'text/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/all-bookmarks',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns a list of all bookmarked pages for a User',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'application/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'text/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
          },
        },
      },
    }),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/remove-bookmarks',
    describeRoute({
      tags: ['Reader'],
      summary: 'Removes all bookmarks for all chapters linked to a Series',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', RemoveBookmarkForSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/bulk-remove-bookmarks',
    describeRoute({
      tags: ['Reader'],
      summary: 'Removes all bookmarks for all chapters linked to a Series',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', BulkRemoveBookmarkForSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/volume-bookmarks',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns all bookmarked pages for a given volume',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'application/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'text/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/series-bookmarks',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns all bookmarked pages for a given series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'application/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
            'text/json': { schema: resolver(v.array(BookmarkDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/bookmark',
    describeRoute({
      tags: ['Reader'],
      summary: 'Bookmarks a page against a Chapter',
      description: 'This has a side effect of caching the chapter files to disk',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', BookmarkDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/unbookmark',
    describeRoute({
      tags: ['Reader'],
      summary: 'Removes a bookmarked page for a Chapter',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', BookmarkDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/next-chapter',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns the next logical chapter from the series.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          currentChapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prev-chapter',
    describeRoute({
      tags: ['Reader'],
      summary: 'Returns the previous logical chapter from the series.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          currentChapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/time-left',
    describeRoute({
      tags: ['Reader'],
      summary:
        'For the current user, returns an estimate on how long it would take to finish reading the series.',
      description:
        'For Epubs, this does not check words inside a chapter due to overhead so may not work in all cases.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(HourEstimateRangeDtoSchema) },
            'application/json': { schema: resolver(HourEstimateRangeDtoSchema) },
            'text/json': { schema: resolver(HourEstimateRangeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/time-left-for-chapter',
    describeRoute({
      tags: ['Reader'],
      summary:
        'For the current user, returns an estimate on how long it would take to finish reading the chapter.',
      description:
        'For Epubs, this does not check words inside a chapter due to overhead so may not work in all cases.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(HourEstimateRangeDtoSchema) },
            'application/json': { schema: resolver(HourEstimateRangeDtoSchema) },
            'text/json': { schema: resolver(HourEstimateRangeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/ptoc',
    describeRoute({
      tags: ['Reader'],
      summary: "Returns the user's personal table of contents for the given chapter",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonalToCDtoSchema)) },
            'application/json': { schema: resolver(v.array(PersonalToCDtoSchema)) },
            'text/json': { schema: resolver(v.array(PersonalToCDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Reader/ptoc',
    describeRoute({
      tags: ['Reader'],
      summary: "Deletes the user's personal table of content for the given chapter",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          pageNum: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          title: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Reader/create-ptoc',
    describeRoute({
      tags: ['Reader'],
      summary: 'Create a new personal table of content entry for a given chapter',
      description: 'The title and page number must be unique to that book',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', CreatePersonalToCDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prompt-reread/series',
    describeRoute({
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RereadDtoSchema) },
            'application/json': { schema: resolver(RereadDtoSchema) },
            'text/json': { schema: resolver(RereadDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prompt-reread/volume',
    describeRoute({
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given volume',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RereadDtoSchema) },
            'application/json': { schema: resolver(RereadDtoSchema) },
            'text/json': { schema: resolver(RereadDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/prompt-reread/chapter',
    describeRoute({
      tags: ['Reader'],
      summary: 'Check if we should prompt the user for rereads for the given chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RereadDtoSchema) },
            'application/json': { schema: resolver(RereadDtoSchema) },
            'text/json': { schema: resolver(RereadDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reader/first-progress-date',
    describeRoute({
      tags: ['Reader'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Fetches a single Reading List',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReadingListDtoSchema) },
            'application/json': { schema: resolver(ReadingListDtoSchema) },
            'text/json': { schema: resolver(ReadingListDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/ReadingList',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Deletes a reading list',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/lists',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns reading lists (paginated) for a given user.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        PageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        includePromoted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        sortByLastModified: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/all',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns reading lists (paginated) for a given user.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', ReadingListFilterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/lists-for-series',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns all Reading Lists the user has access to that the given series within it.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/lists-for-chapter',
    describeRoute({
      tags: ['ReadingList'],
      summary:
        'Returns all Reading Lists the user has access to that has the given chapter within it.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingListDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/items',
    describeRoute({
      tags: ['ReadingList'],
      summary:
        'Fetches all reading list items for a given list including rich metadata around series, volume, chapters, and progress',
      description: 'This call is expensive',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingListItemDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingListItemDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingListItemDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-position',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Updates an items position',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateReadingListPositionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/delete-item',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Deletes a list item from the list. Item orders will update as a result.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateReadingListPositionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/remove-read',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Removes all entries that are fully read from the reading list',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/create',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Creates a new List with a unique title. Returns the new ReadingList back',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReadingListDtoSchema) },
            'application/json': { schema: resolver(ReadingListDtoSchema) },
            'text/json': { schema: resolver(ReadingListDtoSchema) },
          },
        },
      },
    }),
    validator('json', CreateReadingListDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Update the properties (title, summary) of a reading list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReadingListDtoSchema) },
            'application/json': { schema: resolver(ReadingListDtoSchema) },
            'text/json': { schema: resolver(ReadingListDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateReadingListDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-series',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a Series to a reading list',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateReadingListBySeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-multiple',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a list of volumes and chapters to a reading list',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateReadingListByMultipleDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-multiple-series',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Adds all chapters from a list of series to a reading list',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateReadingListByMultipleSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-volume',
    describeRoute({ tags: ['ReadingList'], responses: { '200': { description: 'OK' } } }),
    validator('json', UpdateReadingListByVolumeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/update-by-chapter',
    describeRoute({ tags: ['ReadingList'], responses: { '200': { description: 'OK' } } }),
    validator('json', UpdateReadingListByChapterDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/people',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns a list of a given role associated with the reading list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonDtoSchema)) },
            'application/json': { schema: resolver(v.array(PersonDtoSchema)) },
            'text/json': { schema: resolver(v.array(PersonDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          role: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
              ]),
            ),
            v.description(
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/all-people',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns all people in given roles for a reading list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonDtoSchema)) },
            'application/json': { schema: resolver(v.array(PersonDtoSchema)) },
            'text/json': { schema: resolver(v.array(PersonDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/next-chapter',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns the next chapter within the reading list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          currentChapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/prev-chapter',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns the prev chapter within the reading list',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          currentChapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/name-exists',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Checks if a reading list exists with the name',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/promote-multiple',
    describeRoute({
      tags: ['ReadingList'],
      summary:
        "Promote/UnPromote multiple reading lists in one go. Will only update the authenticated user's reading lists and will only work if the user has promotion role",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', PromoteReadingListsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/delete-multiple',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Delete multiple reading lists in one go',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', DeleteReadingListsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ReadingList/info',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Returns random information about a Reading List',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReadingListInfoDtoSchema) },
            'application/json': { schema: resolver(ReadingListInfoDtoSchema) },
            'text/json': { schema: resolver(ReadingListInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/export-as-cbl',
    describeRoute({
      tags: ['ReadingList'],
      summary: 'Export a Reading List to CBL format',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.object({
        readingListId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        asV2: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/ReadingList/regenerate-cover',
    describeRoute({
      tags: ['ReadingList'],
      summary:
        'Regenerates the cover image for a reading list, you must own the given reading list to do this',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          readingListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reading-profile/all',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Gets all non-implicit reading profiles for a user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
            'application/json': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
            'text/json': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reading-profile/:libraryId/:seriesId',
    describeRoute({
      tags: ['ReadingProfile'],
      summary:
        'Returns the ReadingProfile that should be applied to the given series, walks up the tree.\nSeries -> Library -> Default',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadingProfileDtoSchema) },
            'application/json': { schema: resolver(UserReadingProfileDtoSchema) },
            'text/json': { schema: resolver(UserReadingProfileDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        libraryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          skipImplicit: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reading-profile/series',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Returns all Reading Profiles bound to a series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
            'application/json': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
            'text/json': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/series',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Update the implicit reading profile for a series, creates one if none exists',
      description:
        'Any modification to the reader settings during reading will create an implicit profile. Use "update-parent" to save to the bound series profile.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadingProfileDtoSchema) },
            'application/json': { schema: resolver(UserReadingProfileDtoSchema) },
            'text/json': { schema: resolver(UserReadingProfileDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', UserReadingProfileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/reading-profile/library',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Returns all the Reading profiles bound to the library',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
            'application/json': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
            'text/json': { schema: resolver(v.array(UserReadingProfileDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/create',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Creates a new reading profile for the current user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadingProfileDtoSchema) },
            'application/json': { schema: resolver(UserReadingProfileDtoSchema) },
            'text/json': { schema: resolver(UserReadingProfileDtoSchema) },
          },
        },
      },
    }),
    validator('json', UserReadingProfileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/promote',
    describeRoute({
      tags: ['ReadingProfile'],
      summary:
        'Promotes the implicit profile to a user profile. Removes the series from other profiles',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadingProfileDtoSchema) },
            'application/json': { schema: resolver(UserReadingProfileDtoSchema) },
            'text/json': { schema: resolver(UserReadingProfileDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          profileId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/update-parent',
    describeRoute({
      tags: ['ReadingProfile'],
      summary:
        'Updates the non-implicit reading profile for the given series, and removes implicit profiles',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadingProfileDtoSchema) },
            'application/json': { schema: resolver(UserReadingProfileDtoSchema) },
            'text/json': { schema: resolver(UserReadingProfileDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          deviceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', UserReadingProfileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Updates the given reading profile, must belong to the current user',
      description: 'This does not update connected series and libraries.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadingProfileDtoSchema) },
            'application/json': { schema: resolver(UserReadingProfileDtoSchema) },
            'text/json': { schema: resolver(UserReadingProfileDtoSchema) },
          },
        },
      },
    }),
    validator('json', UserReadingProfileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reading-profile',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Deletes the given profile, requires the profile to belong to the logged-in user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          profileId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/series/:seriesId',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Sets the reading profile for a given series, removes the old one',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reading-profile/series/:seriesId',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Clears the reading profile for the given series for the currently logged-in user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/library/:libraryId',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Sets the reading profile for a given library, removes the old one',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        libraryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/reading-profile/library/:libraryId',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Clears the reading profile for the given library for the currently logged-in user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'param',
      v.object({
        libraryId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/bulk',
    describeRoute({
      tags: ['ReadingProfile'],
      summary:
        'Assigns the reading profile to all passes series, and deletes their implicit profiles',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', BulkSetSeriesProfilesSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/reading-profile/set-devices',
    describeRoute({
      tags: ['ReadingProfile'],
      summary: 'Set the assigned devices for a reading profile',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          profileId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Review/series',
    describeRoute({
      tags: ['Review'],
      summary: "Updates the user's review for a given series",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReviewDtoSchema) },
            'application/json': { schema: resolver(UserReviewDtoSchema) },
            'text/json': { schema: resolver(UserReviewDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateUserReviewDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Review/series',
    describeRoute({
      tags: ['Review'],
      summary: "Deletes the user's review for the given series",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Review/chapter',
    describeRoute({
      tags: ['Review'],
      summary: "Update the user's review for a given chapter",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReviewDtoSchema) },
            'application/json': { schema: resolver(UserReviewDtoSchema) },
            'text/json': { schema: resolver(UserReviewDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateUserReviewDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Review/chapter',
    describeRoute({
      tags: ['Review'],
      summary: "Deletes the user's review for the given chapter",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Review/all',
    describeRoute({
      tags: ['Review'],
      summary:
        'Returns all reviews for the user. If you are authenticated as the user, will always return data, regardless of ShareReviews setting',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UserReviewExtendedDtoSchema)) },
            'application/json': { schema: resolver(v.array(UserReviewExtendedDtoSchema)) },
            'text/json': { schema: resolver(v.array(UserReviewExtendedDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          rating: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          filterQuery: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Review/my-series',
    describeRoute({
      tags: ['Review'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserRatingAndReviewDtoSchema) },
            'application/json': { schema: resolver(UserRatingAndReviewDtoSchema) },
            'text/json': { schema: resolver(UserRatingAndReviewDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/scrobble-settings',
    describeRoute({
      tags: ['Scrobbling'],
      summary:
        'Returns all scrobble providers for a user. This list is guaranteed to contain an entry for each currently\nvalid scrobble provider. If the user has none setup, returns the empty default values.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ScrobbleProviderDtoSchema)) },
            'application/json': { schema: resolver(v.array(ScrobbleProviderDtoSchema)) },
            'text/json': { schema: resolver(v.array(ScrobbleProviderDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/update-scrobble-settings',
    describeRoute({
      tags: ['Scrobbling'],
      summary:
        'Updates the scrobble settings for a given provider. Libraries are filtered on supported types',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          provider: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 5, 6] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(4),
                v.literal(5),
                v.literal(6),
              ]),
            ),
            v.description(
              'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
            ),
          ),
        }),
      ),
    ),
    validator('json', ScrobbleProviderSettingsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/update-user-scrobble-provider',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Update authentication details for the given provider',
      description: 'Kicks of a sync background job, listen on signalr for when it completes',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateScrobbleProviderDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/generate-scrobble-events',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Generate scrobble events from history. Should only be ran once per user.',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          scrobbleProvider: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 5, 6] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(4),
                v.literal(5),
                v.literal(6),
              ]),
            ),
            v.description(
              'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/generate-scrobble-events-all',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Generate scrobble events from history for all valid providers.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/token-expired',
    describeRoute({
      tags: ['Scrobbling'],
      summary:
        'Checks if the current Scrobbling token for the given Provider has expired for the current user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          provider: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1, 2, 4, 5, 6] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1),
                v.literal(2),
                v.literal(4),
                v.literal(5),
                v.literal(6),
              ]),
            ),
            v.description(
              'Members:\n- `0` — Kavita\n- `1` — AniList\n- `2` — Mal\n- `4` — Cbr\n- `5` — Hardcover\n- `6` — MangaBaka',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/expired-tokens',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Returns all expired tokens for the current user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ScrobbleProviderSchema)) },
            'application/json': { schema: resolver(v.array(ScrobbleProviderSchema)) },
            'text/json': { schema: resolver(v.array(ScrobbleProviderSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/scrobble-errors',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Returns all scrobbling errors for the instance',
      description: 'Requires admin',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ScrobbleErrorDtoSchema)) },
            'application/json': { schema: resolver(v.array(ScrobbleErrorDtoSchema)) },
            'text/json': { schema: resolver(v.array(ScrobbleErrorDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/clear-errors',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Clears the scrobbling errors table',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/scrobble-events',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Returns the scrobbling history for the user',
      description: 'User must have a valid license',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ScrobbleEventDtoSchema)) },
            'application/json': { schema: resolver(v.array(ScrobbleEventDtoSchema)) },
            'text/json': { schema: resolver(v.array(ScrobbleEventDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', ScrobbleEventFilterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/holds',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Returns all scrobble holds for the current user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ScrobbleHoldDtoSchema)) },
            'application/json': { schema: resolver(v.array(ScrobbleHoldDtoSchema)) },
            'text/json': { schema: resolver(v.array(ScrobbleHoldDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/has-hold',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'If there is an active hold on the series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/library-allows-scrobbling',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Does the library the series is in allow scrobbling?',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/add-hold',
    describeRoute({
      tags: ['Scrobbling'],
      summary: "Adds a hold against the Series for user's scrobbling",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Scrobbling/remove-hold',
    describeRoute({
      tags: ['Scrobbling'],
      summary: "Remove a hold against the Series for user's scrobbling",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/bulk-remove-events',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Delete the given scrobble events if they belong to that user',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Scrobbling/remove-error/:id',
    describeRoute({ tags: ['Scrobbling'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Scrobbling/retry-scrobble',
    describeRoute({
      tags: ['Scrobbling'],
      summary:
        'Attempts to retry Scrobble Events for the current authenticated user (or admin-allowed).',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('json', KavitaPlusAuditEntryDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Scrobbling/next-scrobble-time',
    describeRoute({
      tags: ['Scrobbling'],
      summary: 'Returns when Scrobbling upload will next execute',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            },
            'application/json': {
              schema: resolver(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            },
            'text/json': {
              schema: resolver(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/series-for-mangafile',
    describeRoute({
      tags: ['Search'],
      summary:
        "Returns the series for the MangaFile id. If the user does not have access (shouldn't happen by the UI),\nthen null is returned",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesDtoSchema) },
            'application/json': { schema: resolver(SeriesDtoSchema) },
            'text/json': { schema: resolver(SeriesDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          mangaFileId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/series-for-chapter',
    describeRoute({
      tags: ['Search'],
      summary:
        "Returns the series for the Chapter id. If the user does not have access (shouldn't happen by the UI),\nthen null is returned",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesDtoSchema) },
            'application/json': { schema: resolver(SeriesDtoSchema) },
            'text/json': { schema: resolver(SeriesDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/search',
    describeRoute({
      tags: ['Search'],
      summary: 'Searches against different entities in the system against a query string',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SearchResultGroupDtoSchema) },
            'application/json': { schema: resolver(SearchResultGroupDtoSchema) },
            'text/json': { schema: resolver(SearchResultGroupDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        queryString: v.optional(v.string()),
        includeChapterAndFiles: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Search/chapters-by-series',
    describeRoute({
      tags: ['Search'],
      summary:
        'Returns all chapters for a given series with localized titles. Used for CBL chapter-level matching.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ChapterDtoSchema)) },
            'application/json': { schema: resolver(v.array(ChapterDtoSchema)) },
            'text/json': { schema: resolver(v.array(ChapterDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/v2',
    describeRoute({
      tags: ['Series'],
      summary: 'Gets series with the applied Filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/:seriesId',
    describeRoute({
      tags: ['Series'],
      summary: 'Fetches a Series for a given Id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesDtoSchema) },
            'application/json': { schema: resolver(SeriesDtoSchema) },
            'text/json': { schema: resolver(SeriesDtoSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Series/:seriesId',
    describeRoute({
      tags: ['Series'],
      summary: 'Deletes a series from Kavita',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/delete-multiple',
    describeRoute({
      tags: ['Series'],
      summary: 'Deletes multiple series from Kavita at once',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', DeleteSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/volumes',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns All volumes for a series with progress information and Chapters',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(VolumeDtoSchema)) },
            'application/json': { schema: resolver(v.array(VolumeDtoSchema)) },
            'text/json': { schema: resolver(v.array(VolumeDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/volume',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns a single Volume with progress information and Chapters',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(VolumeDtoSchema) },
            'application/json': { schema: resolver(VolumeDtoSchema) },
            'text/json': { schema: resolver(VolumeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/chapter',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns a single Chapter with progress information',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ChapterDtoSchema) },
            'application/json': { schema: resolver(ChapterDtoSchema) },
            'text/json': { schema: resolver(ChapterDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/update',
    describeRoute({
      tags: ['Series'],
      summary: 'Updates the Series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesDtoSchema) },
            'application/json': { schema: resolver(SeriesDtoSchema) },
            'text/json': { schema: resolver(SeriesDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/recently-added-v2',
    describeRoute({
      tags: ['Series'],
      summary: 'Gets all recently added series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/recently-updated-series',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns series that were recently updated, like adding or removing a chapter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(GroupedSeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(GroupedSeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(GroupedSeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/all-v2',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns all series for the library',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          context: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [1, 2, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(4)]),
            ),
            v.description('Members:\n- `1` — None\n- `2` — Search\n- `4` — Dashboard'),
          ),
        }),
      ),
    ),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/on-deck',
    describeRoute({
      tags: ['Series'],
      summary: 'Fetches series that are on deck aka have progress on them.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        PageNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        PageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        libraryId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/remove-from-on-deck',
    describeRoute({
      tags: ['Series'],
      summary: 'Removes a series from displaying on deck until the next read event on that series',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/currently-reading',
    describeRoute({
      tags: ['Series'],
      summary: 'Get series a user is currently reading, requires the user to share their profile',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/refresh-metadata',
    describeRoute({
      tags: ['Series'],
      summary: 'Runs a Cover Image Generation task',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', RefreshSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/scan',
    describeRoute({
      tags: ['Series'],
      summary:
        'Scan a series and force each file to be updated. This should be invoked via the User, hence why we force.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', RefreshSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/analyze',
    describeRoute({
      tags: ['Series'],
      summary: 'Run a file analysis on the series.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', RefreshSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/metadata',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns metadata for a given series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesMetadataDtoSchema) },
            'application/json': { schema: resolver(SeriesMetadataDtoSchema) },
            'text/json': { schema: resolver(SeriesMetadataDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/metadata',
    describeRoute({
      tags: ['Series'],
      summary: 'Update series metadata',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateSeriesMetadataDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/series-by-collection',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns all Series grouped by the passed Collection Id with Pagination.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          collectionId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/series-by-ids',
    describeRoute({
      tags: ['Series'],
      summary:
        "Fetches Series for a set of Ids. This will check User for permission access and filter out any Ids that don't exist or\nthe user does not have access to.",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator('json', SeriesByIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/age-rating',
    describeRoute({
      tags: ['Series'],
      summary: 'Get the age rating for the Kavita.Models.Entities.Enums.AgeRating enum value',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          ageRating: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/series-detail',
    describeRoute({
      tags: ['Series'],
      summary: 'Get a special DTO for Series Detail page.',
      description: 'Do not rely on this API externally. May change without hesitation.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SeriesDetailDtoSchema) },
            'application/json': { schema: resolver(SeriesDetailDtoSchema) },
            'text/json': { schema: resolver(SeriesDetailDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/related',
    describeRoute({
      tags: ['Series'],
      summary: 'Fetches the related series for a given series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          relation: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 16],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(1),
                v.literal(2),
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(16),
              ]),
            ),
            v.description(
              'Members:\n- `1` — Prequel\n- `2` — Sequel\n- `3` — Spin Off (SpinOff)\n- `4` — Adaptation\n- `5` — Side Story (SideStory)\n- `6` — Character\n- `7` — Contains\n- `8` — Other\n- `9` — Alternative Setting (AlternativeSetting)\n- `10` — Alternative Version (AlternativeVersion)\n- `11` — Doujinshi\n- `12` — Parent\n- `13` — Edition\n- `14` — Annual\n- `16` — Cameo',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/all-related',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns all related series against the passed series Id',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RelatedSeriesDtoSchema) },
            'application/json': { schema: resolver(RelatedSeriesDtoSchema) },
            'text/json': { schema: resolver(RelatedSeriesDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/update-related',
    describeRoute({
      tags: ['Series'],
      summary:
        'Update the relations attached to the Series. Does not generate associated Sequel/Prequel pairs on target series.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateRelatedSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/external-series-detail',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns external series metadata around a Given External Series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ExternalSeriesDetailDtoSchema) },
            'application/json': { schema: resolver(ExternalSeriesDetailDtoSchema) },
            'text/json': { schema: resolver(ExternalSeriesDetailDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          aniListId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          malId: v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          mangaBakaId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          hardcoverId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          recommendedSeriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/next-expected',
    describeRoute({
      tags: ['Series'],
      summary:
        'Based on the delta times between when chapters are added, for series that are not Completed/Cancelled/Hiatus, forecast the next\ndate when it will be available.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(NextExpectedChapterDtoSchema) },
            'application/json': { schema: resolver(NextExpectedChapterDtoSchema) },
            'text/json': { schema: resolver(NextExpectedChapterDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/match',
    describeRoute({
      tags: ['Series'],
      summary: 'Sends a request to Kavita+ API for all potential matches, sorted by relevance',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MatchSeriesResultDtoSchema) },
            'application/json': { schema: resolver(MatchSeriesResultDtoSchema) },
            'text/json': { schema: resolver(MatchSeriesResultDtoSchema) },
          },
        },
      },
    }),
    validator('json', MatchSeriesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/update-match',
    describeRoute({
      tags: ['Series'],
      summary: 'This will perform the fix match',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          provider: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [2, 3, 4] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(2), v.literal(3), v.literal(4)]),
            ),
            v.description(
              'Members:\n- `2` — Hardcover\n- `3` — Mangabaka\n- `4` — ComicBookRoundup',
            ),
          ),
        }),
      ),
    ),
    validator('json', ExternalMetadataIdsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Series/dont-match',
    describeRoute({
      tags: ['Series'],
      summary:
        'When true, will not perform a match and will prevent Kavita from attempting to match/scrobble against this series',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          dontMatch: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/match-info',
    describeRoute({
      tags: ['Series'],
      summary:
        'Returns extra information around an existing match (and series) to display on the Match Screen.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MatchSeriesInfoDtoSchema) },
            'application/json': { schema: resolver(MatchSeriesInfoDtoSchema) },
            'text/json': { schema: resolver(MatchSeriesInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Series/series-with-annotations',
    describeRoute({
      tags: ['Series'],
      summary: 'Returns all Series that a user has access to',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/clear-cache',
    describeRoute({
      tags: ['Server'],
      summary: 'Performs an ad-hoc cleanup of Cache',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/cleanup-want-to-read',
    describeRoute({
      tags: ['Server'],
      summary:
        'Performs an ad-hoc cleanup of Want To Read, by removing want to read series for users, where the series are fully read and in Completed publication status.',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/cleanup',
    describeRoute({
      tags: ['Server'],
      summary: 'Performs the nightly maintenance work on the Server. Can be heavy.',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/backup-db',
    describeRoute({
      tags: ['Server'],
      summary: 'Performs an ad-hoc backup of the Database',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/analyze-files',
    describeRoute({
      tags: ['Server'],
      summary: 'This is a one time task that needs to be ran for v0.7 statistics to work',
      responses: { '200': { description: 'OK' } },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/server-info-slim',
    describeRoute({
      tags: ['Server'],
      summary: 'Returns non-sensitive information about the current system',
      description: 'This is just for the UI and is extremely lightweight',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerInfoSlimDtoSchema) },
            'application/json': { schema: resolver(ServerInfoSlimDtoSchema) },
            'text/json': { schema: resolver(ServerInfoSlimDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/convert-media',
    describeRoute({
      tags: ['Server'],
      summary:
        'Triggers the scheduling of the convert media job. This will convert all media to the target encoding. Only one job will run at a time.',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/logs',
    describeRoute({
      tags: ['Server'],
      summary: 'Downloads all the log files via a zip',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/debug-export',
    describeRoute({
      tags: ['Server'],
      summary:
        'Starts building a scrubbed debug export. Admins get `DebugExportReady` with the export id when it is done',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/debug-export/:exportId',
    describeRoute({
      tags: ['Server'],
      summary: 'Downloads a finished debug export',
      responses: { '200': { description: 'OK' } },
    }),
    validator('param', v.object({ exportId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/check-for-updates',
    describeRoute({
      tags: ['Server'],
      summary: 'Checks for updates and pushes an event to the UI',
      description:
        'Some users have websocket issues so this is not always reliable to alert the user',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/check-update',
    describeRoute({
      tags: ['Server'],
      summary:
        'Checks for updates, if no updates that are > current version installed, returns null',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UpdateNotificationDtoSchema) },
            'application/json': { schema: resolver(UpdateNotificationDtoSchema) },
            'text/json': { schema: resolver(UpdateNotificationDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceRefresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/check-out-of-date',
    describeRoute({
      tags: ['Server'],
      summary: 'Returns how many versions out of date this install is',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        stableOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/changelog',
    describeRoute({
      tags: ['Server'],
      summary: 'Pull the Changelog for Kavita from Github and display',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UpdateNotificationDtoSchema)) },
            'application/json': { schema: resolver(v.array(UpdateNotificationDtoSchema)) },
            'text/json': { schema: resolver(v.array(UpdateNotificationDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/jobs',
    describeRoute({
      tags: ['Server'],
      summary: 'Returns a list of reoccurring jobs. Scheduled ad-hoc jobs will not be returned.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(JobDtoSchema)) },
            'application/json': { schema: resolver(v.array(JobDtoSchema)) },
            'text/json': { schema: resolver(v.array(JobDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/activity',
    describeRoute({
      tags: ['Server'],
      summary:
        'What is running, delayed and coming up, so a client can rebuild its activity list after a refresh or a server restart',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ActivitySnapshotDtoSchema) },
            'application/json': { schema: resolver(ActivitySnapshotDtoSchema) },
            'text/json': { schema: resolver(ActivitySnapshotDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/media-errors',
    describeRoute({
      tags: ['Server'],
      summary:
        'Returns a list of issues found during scanning or reading in which files may have corruption or bad metadata (structural metadata)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MediaErrorDtoSchema)) },
            'application/json': { schema: resolver(v.array(MediaErrorDtoSchema)) },
            'text/json': { schema: resolver(v.array(MediaErrorDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/media-errors/dismiss',
    describeRoute({
      tags: ['Server'],
      summary: 'Dismiss one or more media error',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/media-errors/undismiss',
    describeRoute({
      tags: ['Server'],
      summary: 'Undismiss one or more media error',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/media-errors-for-series',
    describeRoute({
      tags: ['Server'],
      summary: 'Get the media errors for a given series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MediaErrorDtoSchema)) },
            'application/json': { schema: resolver(v.array(MediaErrorDtoSchema)) },
            'text/json': { schema: resolver(v.array(MediaErrorDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/clear-media-alerts',
    describeRoute({
      tags: ['Server'],
      summary: 'Deletes all media errors',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/bust-kavitaplus-cache',
    describeRoute({
      tags: ['Server'],
      summary: 'Bust Kavita+ Cache',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Server/sync-themes',
    describeRoute({
      tags: ['Server'],
      summary: 'Runs the Sync Themes task',
      responses: { '200': { description: 'OK' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Server/is-task-running',
    describeRoute({
      tags: ['Server'],
      summary:
        'Returns true if a task is currently running or has been queued. Can be scoped to a queue, default to the default queue',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ methodName: v.string(), queue: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/base-url',
    describeRoute({
      tags: ['Settings'],
      summary: 'Returns the base url for this instance (if set)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Returns the server settings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerSettingDtoSchema) },
            'application/json': { schema: resolver(ServerSettingDtoSchema) },
            'text/json': { schema: resolver(ServerSettingDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update Server settings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerSettingDtoSchema) },
            'application/json': { schema: resolver(ServerSettingDtoSchema) },
            'text/json': { schema: resolver(ServerSettingDtoSchema) },
          },
        },
      },
    }),
    validator('json', ServerSettingDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/reset',
    describeRoute({
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerSettingDtoSchema) },
            'application/json': { schema: resolver(ServerSettingDtoSchema) },
            'text/json': { schema: resolver(ServerSettingDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/reset-ip-addresses',
    describeRoute({
      tags: ['Settings'],
      summary: 'Resets the IP Addresses',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerSettingDtoSchema) },
            'application/json': { schema: resolver(ServerSettingDtoSchema) },
            'text/json': { schema: resolver(ServerSettingDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/reset-base-url',
    describeRoute({
      tags: ['Settings'],
      summary: 'Resets the Base url',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerSettingDtoSchema) },
            'application/json': { schema: resolver(ServerSettingDtoSchema) },
            'text/json': { schema: resolver(ServerSettingDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/is-email-setup',
    describeRoute({
      tags: ['Settings'],
      summary: 'Is the minimum information setup for Email to work',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forDevice: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/task-frequencies',
    describeRoute({
      tags: ['Settings'],
      summary:
        'All values allowed for Task Scheduling APIs. A custom cron job is not included. Disabled is not applicable for Cleanup.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(v.string())) },
            'application/json': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/library-types',
    describeRoute({
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(v.string())) },
            'application/json': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/log-levels',
    describeRoute({
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(v.string())) },
            'application/json': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/opds-enabled',
    describeRoute({
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/kobo-enabled',
    describeRoute({
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/kepubify-supported',
    describeRoute({
      tags: ['Settings'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KepubifyStatusDtoSchema) },
            'application/json': { schema: resolver(KepubifyStatusDtoSchema) },
            'text/json': { schema: resolver(KepubifyStatusDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/kepubify',
    describeRoute({
      tags: ['Settings'],
      summary:
        'Saves EnableKepubify and queues the check. Returns Checking, the result comes as a kepubify-checked event',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(KepubifyStatusDtoSchema) },
            'application/json': { schema: resolver(KepubifyStatusDtoSchema) },
            'text/json': { schema: resolver(KepubifyStatusDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateKepubifyDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/is-valid-cron',
    describeRoute({
      tags: ['Settings'],
      summary: "Is the cron expression valid for Kavita's scheduler",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ cronExpression: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/test-email-url',
    describeRoute({
      tags: ['Settings'],
      summary: 'Sends a test email to see if email settings are hooked up correctly',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(EmailTestResultDtoSchema) },
            'application/json': { schema: resolver(EmailTestResultDtoSchema) },
            'text/json': { schema: resolver(EmailTestResultDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/metadata-settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Get the metadata settings for Kavita+ users.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataSettingsDtoSchema) },
            'application/json': { schema: resolver(MetadataSettingsDtoSchema) },
            'text/json': { schema: resolver(MetadataSettingsDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/metadata-settings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Update the metadata settings for Kavita+ Metadata feature',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataSettingsDtoSchema) },
            'application/json': { schema: resolver(MetadataSettingsDtoSchema) },
            'text/json': { schema: resolver(MetadataSettingsDtoSchema) },
          },
        },
      },
    }),
    validator('json', MetadataSettingsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/run-metadata-mappings',
    describeRoute({ tags: ['Settings'], responses: { '200': { description: 'OK' } } }),
    validator('json', RunMetadataMappingsRequestDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/import-field-mappings',
    describeRoute({
      tags: ['Settings'],
      summary: 'Import field mappings',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(FieldMappingsImportResultDtoSchema) },
            'application/json': { schema: resolver(FieldMappingsImportResultDtoSchema) },
            'text/json': { schema: resolver(FieldMappingsImportResultDtoSchema) },
          },
        },
      },
    }),
    validator('json', ImportFieldMappingsDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Settings/oidc',
    describeRoute({
      tags: ['Settings'],
      summary: 'Retrieve publicly required configuration regarding Oidc',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(OidcPublicConfigDtoSchema) },
            'application/json': { schema: resolver(OidcPublicConfigDtoSchema) },
            'text/json': { schema: resolver(OidcPublicConfigDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/reset-external-ids',
    describeRoute({ tags: ['Settings'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Settings/is-valid-authority',
    describeRoute({
      tags: ['Settings'],
      summary: 'Validate if the given authority is reachable from the server',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AuthorityValidationResultSchema) },
            'application/json': { schema: resolver(AuthorityValidationResultSchema) },
            'text/json': { schema: resolver(AuthorityValidationResultSchema) },
          },
        },
      },
    }),
    validator('json', AuthorityValidationDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/server/stats',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ServerStatisticsDtoSchema) },
            'application/json': { schema: resolver(ServerStatisticsDtoSchema) },
            'text/json': { schema: resolver(ServerStatisticsDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/server/count/publication-status',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PublicationStatusStatCountSchema)) },
            'application/json': { schema: resolver(v.array(PublicationStatusStatCountSchema)) },
            'text/json': { schema: resolver(v.array(PublicationStatusStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/server/count/manga-format',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MangaFormatStatCountSchema)) },
            'application/json': { schema: resolver(v.array(MangaFormatStatCountSchema)) },
            'text/json': { schema: resolver(v.array(MangaFormatStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-decades',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(StatBucketDtoSchema)) },
            'application/json': { schema: resolver(v.array(StatBucketDtoSchema)) },
            'text/json': { schema: resolver(v.array(StatBucketDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-libraries',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LibraryDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(LibraryDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(LibraryDtoStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-series',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-reading-list',
    describeRoute({
      tags: ['Stats'],
      summary:
        'Gets the top 5 most popular reading lists. Counts a reading list as active if a user has read at least some',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-genres',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(GenreTagDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(GenreTagDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(GenreTagDtoStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-tags',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(TagDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(TagDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(TagDtoStatCountSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/popular-people',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(PersonDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(PersonDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(PersonDtoStatCountSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          role: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(3),
                v.literal(4),
                v.literal(5),
                v.literal(6),
                v.literal(7),
                v.literal(8),
                v.literal(9),
                v.literal(10),
                v.literal(11),
                v.literal(12),
                v.literal(13),
                v.literal(14),
                v.literal(15),
              ]),
            ),
            v.description(
              'Members:\n- `3` — Writer\n- `4` — Penciller\n- `5` — Inker\n- `6` — Colorist\n- `7` — Letterer\n- `8` — CoverArtist\n- `9` — Editor\n- `10` — Publisher\n- `11` — Character\n- `12` — Translator\n- `13` — Imprint\n- `14` — Team\n- `15` — Location',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/most-active-users',
    describeRoute({
      tags: ['Stats'],
      summary: 'Top 5 most active readers for the given timeframe',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(TopReadDtoSchema)) },
            'application/json': { schema: resolver(v.array(TopReadDtoSchema)) },
            'text/json': { schema: resolver(v.array(TopReadDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/server/file-breakdown',
    describeRoute({
      tags: ['Stats'],
      summary: 'A breakdown of different files, their size, and format',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(FileExtensionBreakdownDtoSchema)) },
            'application/json': { schema: resolver(v.array(FileExtensionBreakdownDtoSchema)) },
            'text/json': { schema: resolver(v.array(FileExtensionBreakdownDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/server/file-extension',
    describeRoute({
      tags: ['Stats'],
      summary: 'Generates a csv of all file paths for a given extension',
      responses: { '200': { description: 'OK' } },
    }),
    validator('query', v.partial(v.object({ fileExtension: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-counts',
    describeRoute({
      tags: ['Stats'],
      summary:
        'Returns reading history events for a give or all users, broken up by day, and format',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DateTimeStatCountWithFormatSchema)) },
            'application/json': { schema: resolver(v.array(DateTimeStatCountWithFormatSchema)) },
            'text/json': { schema: resolver(v.array(DateTimeStatCountWithFormatSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/day-breakdown',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DayOfWeekStatCountSchema)) },
            'application/json': { schema: resolver(v.array(DayOfWeekStatCountSchema)) },
            'text/json': { schema: resolver(v.array(DayOfWeekStatCountSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        userId: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/pages-per-year',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns a count of pages read per year for a given userId.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(Int32StatCountSchema)) },
            'application/json': { schema: resolver(v.array(Int32StatCountSchema)) },
            'text/json': { schema: resolver(v.array(Int32StatCountSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/words-per-year',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns a count of words read per year for a given userId.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(Int32StatCountSchema)) },
            'application/json': { schema: resolver(v.array(Int32StatCountSchema)) },
            'text/json': { schema: resolver(v.array(Int32StatCountSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/files-added-over-time',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DateTimeStatCountWithFormatSchema)) },
            'application/json': { schema: resolver(v.array(DateTimeStatCountWithFormatSchema)) },
            'text/json': { schema: resolver(v.array(DateTimeStatCountWithFormatSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/device/client-type',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns client type breakdown for the current month',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DeviceClientBreakdownDtoSchema) },
            'application/json': { schema: resolver(DeviceClientBreakdownDtoSchema) },
            'text/json': { schema: resolver(DeviceClientBreakdownDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/device/device-type',
    describeRoute({
      tags: ['Stats'],
      summary: 'Desktop vs Mobile spread over this month',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(StringStatCountSchema) },
            'application/json': { schema: resolver(StringStatCountSchema) },
            'text/json': { schema: resolver(StringStatCountSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-activity',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(v.record(v.string(), ReadingActivityGraphEntryDtoSchema)),
            },
            'application/json': {
              schema: resolver(v.record(v.string(), ReadingActivityGraphEntryDtoSchema)),
            },
            'text/json': {
              schema: resolver(v.record(v.string(), ReadingActivityGraphEntryDtoSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-pace',
    describeRoute({
      tags: ['Stats'],
      summary: '',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReadingPaceDtoSchema) },
            'application/json': { schema: resolver(ReadingPaceDtoSchema) },
            'text/json': { schema: resolver(ReadingPaceDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          year: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          booksOnly: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/genre-breakdown',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns the top 10 genres that the user likes reading',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(StringBreakDownDtoSchema) },
            'application/json': { schema: resolver(StringBreakDownDtoSchema) },
            'text/json': { schema: resolver(StringBreakDownDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/tag-breakdown',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns top 10 tags that user likes reading',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(StringBreakDownDtoSchema) },
            'application/json': { schema: resolver(StringBreakDownDtoSchema) },
            'text/json': { schema: resolver(StringBreakDownDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/page-spread',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SpreadStatsDtoSchema) },
            'application/json': { schema: resolver(SpreadStatsDtoSchema) },
            'text/json': { schema: resolver(SpreadStatsDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/word-spread',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SpreadStatsDtoSchema) },
            'application/json': { schema: resolver(SpreadStatsDtoSchema) },
            'text/json': { schema: resolver(SpreadStatsDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/favorite-authors',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MostReadAuthorsDtoSchema) },
            'application/json': { schema: resolver(MostReadAuthorsDtoSchema) },
            'text/json': { schema: resolver(MostReadAuthorsDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/avg-time-by-hour',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns the avg time read by hour in the given filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReadTimeByHourDtoSchema) },
            'application/json': { schema: resolver(ReadTimeByHourDtoSchema) },
            'text/json': { schema: resolver(ReadTimeByHourDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reads-by-month',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(YearMonthGroupingDtoStatCountSchema)) },
            'application/json': { schema: resolver(v.array(YearMonthGroupingDtoStatCountSchema)) },
            'text/json': { schema: resolver(v.array(YearMonthGroupingDtoStatCountSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/total-reads',
    describeRoute({
      tags: ['Stats'],
      summary: 'Returns the total amount reads in the given filter',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'application/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
            'text/json': {
              schema: resolver(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/user-stats',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ProfileStatBarDtoSchema) },
            'application/json': { schema: resolver(ProfileStatBarDtoSchema) },
            'text/json': { schema: resolver(ProfileStatBarDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/user-read',
    describeRoute({
      tags: ['Stats'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserReadStatisticsSchema) },
            'application/json': { schema: resolver(UserReadStatisticsSchema) },
            'text/json': { schema: resolver(UserReadStatisticsSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-history',
    describeRoute({
      tags: ['Stats'],
      summary: "Return a user's reading session history",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingHistoryItemDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingHistoryItemDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingHistoryItemDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          StartDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          TimeZoneId: v.string(),
          EndDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          Libraries: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stats/reading-history/series/:seriesId',
    describeRoute({
      tags: ['Stats'],
      summary: 'Return the authenticated users reading session history for a given series',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReadingHistoryItemDtoSchema)) },
            'application/json': { schema: resolver(v.array(ReadingHistoryItemDtoSchema)) },
            'text/json': { schema: resolver(v.array(ReadingHistoryItemDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        seriesId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          tzId: v.string(),
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stream/dashboard',
    describeRoute({
      tags: ['Stream'],
      summary: "Returns the layout of the user's dashboard",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DashboardStreamDtoSchema)) },
            'application/json': { schema: resolver(v.array(DashboardStreamDtoSchema)) },
            'text/json': { schema: resolver(v.array(DashboardStreamDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        visibleOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stream/sidenav',
    describeRoute({
      tags: ['Stream'],
      summary: "Return's the user's side nav",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SideNavStreamDtoSchema)) },
            'application/json': { schema: resolver(v.array(SideNavStreamDtoSchema)) },
            'text/json': { schema: resolver(v.array(SideNavStreamDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        visibleOnly: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Stream/external-sources',
    describeRoute({
      tags: ['Stream'],
      summary: "Return's the user's external sources",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ExternalSourceDtoSchema)) },
            'application/json': { schema: resolver(v.array(ExternalSourceDtoSchema)) },
            'text/json': { schema: resolver(v.array(ExternalSourceDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/create-external-source',
    describeRoute({
      tags: ['Stream'],
      summary: 'Create an external Source',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ExternalSourceDtoSchema) },
            'application/json': { schema: resolver(ExternalSourceDtoSchema) },
            'text/json': { schema: resolver(ExternalSourceDtoSchema) },
          },
        },
      },
    }),
    validator('json', ExternalSourceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-external-source',
    describeRoute({
      tags: ['Stream'],
      summary: 'Updates an existing external source',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ExternalSourceDtoSchema) },
            'application/json': { schema: resolver(ExternalSourceDtoSchema) },
            'text/json': { schema: resolver(ExternalSourceDtoSchema) },
          },
        },
      },
    }),
    validator('json', ExternalSourceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/external-source-exists',
    describeRoute({
      tags: ['Stream'],
      summary: 'Validates the external source by host is unique (for this user)',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator('json', ExternalSourceDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Stream/delete-external-source',
    describeRoute({
      tags: ['Stream'],
      summary: "Delete's the external source",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          externalSourceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/add-dashboard-stream',
    describeRoute({
      tags: ['Stream'],
      summary:
        "Creates a Dashboard Stream from a SmartFilter and adds it to the user's dashboard as visible",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DashboardStreamDtoSchema) },
            'application/json': { schema: resolver(DashboardStreamDtoSchema) },
            'text/json': { schema: resolver(DashboardStreamDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          smartFilterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-dashboard-stream',
    describeRoute({
      tags: ['Stream'],
      summary: 'Updates the visibility of a dashboard stream',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', DashboardStreamDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-dashboard-position',
    describeRoute({
      tags: ['Stream'],
      summary: 'Updates the position of a dashboard stream',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateStreamPositionDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/add-sidenav-stream',
    describeRoute({
      tags: ['Stream'],
      summary:
        "Creates a SideNav Stream from a SmartFilter and adds it to the user's sidenav as visible",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SideNavStreamDtoSchema) },
            'application/json': { schema: resolver(SideNavStreamDtoSchema) },
            'text/json': { schema: resolver(SideNavStreamDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          smartFilterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/add-sidenav-stream-from-external-source',
    describeRoute({
      tags: ['Stream'],
      summary:
        "Creates a SideNav Stream from a SmartFilter and adds it to the user's sidenav as visible",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SideNavStreamDtoSchema) },
            'application/json': { schema: resolver(SideNavStreamDtoSchema) },
            'text/json': { schema: resolver(SideNavStreamDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          externalSourceId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-sidenav-stream',
    describeRoute({
      tags: ['Stream'],
      summary: 'Updates the visibility of a dashboard stream',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', SideNavStreamDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/update-sidenav-position',
    describeRoute({
      tags: ['Stream'],
      summary: 'Updates the position of a dashboard stream',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateStreamPositionDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Stream/bulk-sidenav-stream-visibility',
    describeRoute({ tags: ['Stream'], responses: { '200': { description: 'OK' } } }),
    validator('json', BulkUpdateSideNavStreamVisibilityDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Stream/smart-filter-side-nav-stream',
    describeRoute({
      tags: ['Stream'],
      summary: "Removes a Smart Filter from a user's SideNav Streams",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          sideNavStreamId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Stream/smart-filter-dashboard-stream',
    describeRoute({
      tags: ['Stream'],
      summary: "Removes a Smart Filter from a user's Dashboard Streams",
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          dashboardStreamId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tachiyomi/latest-chapter',
    describeRoute({
      tags: ['Tachiyomi'],
      summary:
        'Given the series Id, this should return the latest chapter that has been fully read.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TachiyomiChapterDtoSchema) },
            'application/json': { schema: resolver(TachiyomiChapterDtoSchema) },
            'text/json': { schema: resolver(TachiyomiChapterDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Tachiyomi/mark-chapter-until-as-read',
    describeRoute({
      tags: ['Tachiyomi'],
      summary:
        'Marks every chapter that is sorted below the passed number as Read. This will not mark any specials as read.',
      description:
        'This is built for Tachiyomi and is not expected to be called by any other place',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        seriesId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        chapterNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        generateReadingSessions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Theme',
    describeRoute({
      tags: ['Theme'],
      summary: 'Returns all Themes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SiteThemeDtoSchema)) },
            'application/json': { schema: resolver(v.array(SiteThemeDtoSchema)) },
            'text/json': { schema: resolver(v.array(SiteThemeDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Theme',
    describeRoute({
      tags: ['Theme'],
      summary: 'Attempts to delete a theme. If already in use by users, will not allow',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DownloadableSiteThemeDtoSchema)) },
            'application/json': { schema: resolver(v.array(DownloadableSiteThemeDtoSchema)) },
            'text/json': { schema: resolver(v.array(DownloadableSiteThemeDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          themeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Theme/update-default',
    describeRoute({ tags: ['Theme'], responses: { '200': { description: 'OK' } } }),
    validator('json', UpdateDefaultThemeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Theme/download-content',
    describeRoute({
      tags: ['Theme'],
      summary: 'Returns css content to the UI. UI is expected to escape the content',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          themeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Theme/browse',
    describeRoute({
      tags: ['Theme'],
      summary: 'Browse themes that can be used on this server',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DownloadableSiteThemeDtoSchema)) },
            'application/json': { schema: resolver(v.array(DownloadableSiteThemeDtoSchema)) },
            'text/json': { schema: resolver(v.array(DownloadableSiteThemeDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Theme/download-theme',
    describeRoute({
      tags: ['Theme'],
      summary: 'Downloads a SiteTheme from upstream',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SiteThemeDtoSchema) },
            'application/json': { schema: resolver(SiteThemeDtoSchema) },
            'text/json': { schema: resolver(SiteThemeDtoSchema) },
          },
        },
      },
    }),
    validator('json', DownloadableSiteThemeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Theme/upload-theme',
    describeRoute({
      tags: ['Theme'],
      summary: 'Uploads a new theme file',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SiteThemeDtoSchema) },
            'application/json': { schema: resolver(SiteThemeDtoSchema) },
            'text/json': { schema: resolver(SiteThemeDtoSchema) },
          },
        },
      },
    }),
    validator('form', v.partial(v.object({ formFile: v.pipe(v.file(), v.description('')) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-by-url',
    describeRoute({
      tags: ['Upload'],
      summary:
        'This stores a file (image) in temp directory for use in a cover image replacement flow.\nThis is automatically cleaned up.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator('json', UploadUrlDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-chapter-cover',
    describeRoute({
      tags: ['Upload'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          chapterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-volume-cover',
    describeRoute({
      tags: ['Upload'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-series-cover',
    describeRoute({
      tags: ['Upload'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/upload-by-file',
    describeRoute({
      tags: ['Upload'],
      summary:
        'Stages an uploaded image file in the temp directory for use in a cover image replacement flow.\nThis is automatically cleaned up.',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    validator(
      'form',
      v.partial(v.object({ file: v.pipe(v.file(), v.description('The image file to stage')) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/series',
    describeRoute({
      tags: ['Upload'],
      summary: 'Replaces series cover image and locks it with a base64 encoded image',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/collection',
    describeRoute({
      tags: ['Upload'],
      summary: 'Replaces collection tag cover image and locks it with a base64 encoded image',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/reading-list',
    describeRoute({
      tags: ['Upload'],
      summary: 'Replaces reading list cover image and locks it with a base64 encoded image',
      description:
        'This is the only API that can be called by non-admins, but the authenticated user must have a readinglist permission',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/chapter',
    describeRoute({
      tags: ['Upload'],
      summary:
        "Replaces chapter cover image and locks it with a base64 encoded image. This will update the parent volume's cover image.",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/volume',
    describeRoute({
      tags: ['Upload'],
      summary: 'Replaces volume cover image and locks it with a base64 encoded image.',
      description: 'This will not update the underlying chapter',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/library',
    describeRoute({
      tags: ['Upload'],
      summary:
        'Replaces library cover image with a base64 encoded image. If empty string passed, will reset to null.',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/person',
    describeRoute({
      tags: ['Upload'],
      summary: 'Replaces person tag cover image and locks it with a base64 encoded image',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Upload/user',
    describeRoute({
      tags: ['Upload'],
      summary: 'Replaces user cover image and locks it with a base64 encoded image',
      description: 'You MUST be the user in question',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UploadCoverFileDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Users/delete-user',
    describeRoute({ tags: ['Users'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users',
    describeRoute({
      tags: ['Users'],
      summary: 'Returns all users of this server',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MemberDtoSchema)) },
            'application/json': { schema: resolver(v.array(MemberDtoSchema)) },
            'text/json': { schema: resolver(v.array(MemberDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        includePending: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/profile-info',
    describeRoute({
      tags: ['Users'],
      summary: 'Get Information about a given user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MemberInfoDtoSchema) },
            'application/json': { schema: resolver(MemberInfoDtoSchema) },
            'text/json': { schema: resolver(MemberInfoDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/has-profile-shared',
    describeRoute({
      tags: ['Users'],
      summary: 'Does the requested user have their profile sharing on',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/has-reading-progress',
    describeRoute({
      tags: ['Users'],
      summary: 'Is there any reading progress on this library',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/has-library-access',
    describeRoute({
      tags: ['Users'],
      summary: 'Does the user have access to this library',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          libraryId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Users/update-preferences',
    describeRoute({
      tags: ['Users'],
      summary: 'Update the user preferences',
      description: 'If the user has ReadOnly role, they will not be able to perform this action',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserPreferencesDtoSchema) },
            'application/json': { schema: resolver(UserPreferencesDtoSchema) },
            'text/json': { schema: resolver(UserPreferencesDtoSchema) },
          },
        },
      },
    }),
    validator('json', UserPreferencesDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/get-preferences',
    describeRoute({
      tags: ['Users'],
      summary: 'Returns the preferences of the user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UserPreferencesDtoSchema) },
            'application/json': { schema: resolver(UserPreferencesDtoSchema) },
            'text/json': { schema: resolver(UserPreferencesDtoSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/kobo-sync-points',
    describeRoute({
      tags: ['Users'],
      summary: 'Returns all sync points for the currently active user',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(KoboSyncPointDtoSchema)) },
            'application/json': { schema: resolver(v.array(KoboSyncPointDtoSchema)) },
            'text/json': { schema: resolver(v.array(KoboSyncPointDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Users/kobo-sync-point',
    describeRoute({
      tags: ['Users'],
      summary: 'Delete a kobo sync point. By id',
      responses: { '200': { description: 'OK' } },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          syncPointId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Users/kobo-sync-point/undo-remove-books',
    describeRoute({
      tags: ['Users'],
      summary: 'Undo removal of books for the given sync point',
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UndoKoboRemoveBookDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/names',
    describeRoute({
      tags: ['Users'],
      summary: 'Returns a list of the user names within the system',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(v.string())) },
            'application/json': { schema: resolver(v.array(v.string())) },
            'text/json': { schema: resolver(v.array(v.string())) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Users/tokens',
    describeRoute({
      tags: ['Users'],
      summary:
        'Returns all users with tokens registered and their token information. Does not send the tokens.',
      description: 'Kavita+ only',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UserTokenInfoDtoSchema)) },
            'application/json': { schema: resolver(v.array(UserTokenInfoDtoSchema)) },
            'text/json': { schema: resolver(v.array(UserTokenInfoDtoSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Volume',
    describeRoute({
      tags: ['Volume'],
      summary: 'Returns the appropriate Volume',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(VolumeDtoSchema) },
            'application/json': { schema: resolver(VolumeDtoSchema) },
            'text/json': { schema: resolver(VolumeDtoSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/Volume',
    describeRoute({
      tags: ['Volume'],
      summary: 'Delete the Volume from the DB',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          volumeId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Volume/update',
    describeRoute({
      tags: ['Volume'],
      summary: 'Updates the information on the Volume',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(VolumeDtoSchema) },
            'application/json': { schema: resolver(VolumeDtoSchema) },
            'text/json': { schema: resolver(VolumeDtoSchema) },
          },
        },
      },
    }),
    validator('json', UpdateVolumeDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/Volume/multiple',
    describeRoute({
      tags: ['Volume'],
      summary: 'Delete multiple Volumes from the DB',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'json',
      v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/want-to-read/v2',
    describeRoute({
      tags: ['WantToRead'],
      summary:
        "Return all Series that are in the current logged in user's Want to Read list, filtered",
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesDtoSchema)) },
            'application/json': { schema: resolver(v.array(SeriesDtoSchema)) },
            'text/json': { schema: resolver(v.array(SeriesDtoSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          PageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          PageSize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          userId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    validator('json', SeriesFilterV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/want-to-read',
    describeRoute({
      tags: ['WantToRead'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.boolean()) },
            'application/json': { schema: resolver(v.boolean()) },
            'text/json': { schema: resolver(v.boolean()) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          seriesId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/want-to-read/add-series',
    describeRoute({
      tags: ['WantToRead'],
      summary:
        "Given a list of Series Ids, add them to the current logged in user's Want To Read list",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateWantToReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/want-to-read/remove-series',
    describeRoute({
      tags: ['WantToRead'],
      summary:
        "Given a list of Series Ids, remove them from the current logged in user's Want To Read list",
      responses: { '200': { description: 'OK' } },
    }),
    validator('json', UpdateWantToReadDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
