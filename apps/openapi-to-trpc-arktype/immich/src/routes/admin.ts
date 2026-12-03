import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminConfigDtoSchema,
  AdminConfigSmtpDtoSchema,
  AlbumsUpdateSchema,
  AssetStatsResponseDtoSchema,
  AssetVisibilitySchema,
  AvatarUpdateSchema,
  CalendarHeatmapResponseDtoSchema,
  CalendarHeatmapTypeSchema,
  CastUpdateSchema,
  DatabaseBackupDeleteDtoSchema,
  DatabaseBackupListResponseDtoSchema,
  DownloadUpdateSchema,
  EmailNotificationsUpdateSchema,
  EmailTemplateSchema,
  FoldersUpdateSchema,
  IntegrityReportResponseDtoSchema,
  IntegrityReportSchema,
  IntegrityReportSummaryResponseDtoSchema,
  MaintenanceAuthDtoSchema,
  MaintenanceDetectInstallResponseDtoSchema,
  MaintenanceLoginDtoSchema,
  MaintenanceStatusResponseDtoSchema,
  MemoriesUpdateSchema,
  NotificationCreateDtoSchema,
  NotificationDtoSchema,
  PeopleUpdateSchema,
  PurchaseUpdateSchema,
  RatingsUpdateSchema,
  RecentlyAddedUpdateSchema,
  SessionResponseDtoSchema,
  SetMaintenanceModeDtoSchema,
  SharedLinksUpdateSchema,
  StorageTemplateOptionsResponseDtoSchema,
  StorageTemplatePreviewDtoSchema,
  StorageTemplatePreviewResponseDtoSchema,
  TagsUpdateSchema,
  TemplateResponseDtoSchema,
  TestEmailResponseDtoSchema,
  UserAdminCreateDtoSchema,
  UserAdminResponseDtoSchema,
  UserAvatarColorSchema,
  UserPreferencesResponseDtoSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminAuthUnlinkAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfig: t.procedure.output(AdminConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminConfig: t.procedure
    .input(AdminConfigDtoSchema)
    .output(AdminConfigDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminConfigDefaults: t.procedure.output(AdminConfigDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminConfigStorageTemplate: t.procedure
    .output(StorageTemplateOptionsResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminConfigStorageTemplatePreview: t.procedure
    .input(StorageTemplatePreviewDtoSchema)
    .output(StorageTemplatePreviewResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminDatabaseBackups: t.procedure.output(DatabaseBackupListResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteAdminDatabaseBackups: t.procedure.input(DatabaseBackupDeleteDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminDatabaseBackupsStartRestore: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminDatabaseBackupsUpload: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminDatabaseBackupsFilename: t.procedure
    .input(type({ filename: type('string').and(/^[a-zA-Z0-9_\-.]+$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReport: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number.integer > 0 & number.integer <= 9007199254740991',
        type: IntegrityReportSchema,
      }),
    )
    .output(IntegrityReportResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminIntegrityReportId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportIdFile: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegrityReportTypeCsv: t.procedure
    .input(type({ type: IntegrityReportSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminIntegritySummary: t.procedure
    .output(IntegrityReportSummaryResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMaintenance: t.procedure.input(SetMaintenanceModeDtoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminMaintenanceDetectInstall: t.procedure
    .output(MaintenanceDetectInstallResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminMaintenanceLogin: t.procedure
    .input(MaintenanceLoginDtoSchema)
    .output(MaintenanceAuthDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminMaintenanceStatus: t.procedure.output(MaintenanceStatusResponseDtoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminNotifications: t.procedure
    .input(NotificationCreateDtoSchema)
    .output(NotificationDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesName: t.procedure
    .input(type({ name: 'string', template: type('string').describe('Template name') }))
    .output(TemplateResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTemplatesNamePreview: t.procedure
    .input(type({ name: EmailTemplateSchema, template: type('string').describe('Template name') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminNotificationsTestEmail: t.procedure
    .input(AdminConfigSmtpDtoSchema)
    .output(TestEmailResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      type({
        'id?': type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'withDeleted?': 'boolean',
      }),
    )
    .output(type(UserAdminResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsers: t.procedure
    .input(UserAdminCreateDtoSchema)
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(UserAdminResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'avatarColor?': type(UserAvatarColorSchema).or('null'),
        'email?': type('string.email')
          .and(
            /^[\p{L}\p{M}\p{N}.!#$%&'*+\/=?^_`{|}~-]+@[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?(?:\.[\p{L}\p{N}](?:[\p{L}\p{M}\p{N}-]{0,61}[\p{L}\p{M}\p{N}])?)*$/u,
          )
          .describe('User email'),
        'isAdmin?': type('boolean').describe('Grant admin privileges'),
        'name?': type('string | null').describe('User name'),
        'password?': type('string').describe('User password'),
        'pinCode?': type(type('string').and(/^\d{6}$/))
          .or('null')
          .describe('PIN code'),
        'quotaSizeInBytes?': type(
          'number.integer >= 0 & number.integer <= 9007199254740991 | null',
        ).describe('Storage quota in bytes'),
        'shouldChangePassword?': type('boolean').describe('Require password change on next login'),
        'storageLabel?': type('string | null').describe('Storage label'),
      }),
    )
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersId: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'force?': type('boolean').describe('Force delete even if user has assets'),
      }),
    )
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdCalendarHeatmap: t.procedure
    .input(
      type({
        'from?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'to?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).and(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'type?': CalendarHeatmapTypeSchema,
      }),
    )
    .output(CalendarHeatmapResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdPreferences: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(UserPreferencesResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersIdPreferences: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'albums?': AlbumsUpdateSchema,
        'avatar?': AvatarUpdateSchema,
        'cast?': CastUpdateSchema,
        'download?': DownloadUpdateSchema,
        'emailNotifications?': EmailNotificationsUpdateSchema,
        'folders?': FoldersUpdateSchema,
        'memories?': MemoriesUpdateSchema,
        'people?': PeopleUpdateSchema,
        'purchase?': PurchaseUpdateSchema,
        'ratings?': RatingsUpdateSchema,
        'recentlyAdded?': RecentlyAddedUpdateSchema,
        'sharedLinks?': SharedLinksUpdateSchema,
        'tags?': TagsUpdateSchema,
      }),
    )
    .output(UserPreferencesResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminUsersIdRestore: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(UserAdminResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdSessions: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      }),
    )
    .output(type(SessionResponseDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersIdStatistics: t.procedure
    .input(
      type({
        id: type('string.uuid').and(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
        'isFavorite?': 'boolean',
        'isTrashed?': 'boolean',
        'visibility?': AssetVisibilitySchema,
      }),
    )
    .output(AssetStatsResponseDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
