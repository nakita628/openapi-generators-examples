import { t, type UnwrapSchema } from 'elysia'
import { SessionResponseDtoSchema, UserAdminResponseDtoSchema } from '../../components/schemas'

export const AdminModel = {
  uploadDatabaseBackupBody: t.Form({
    file: t.Optional(t.File({ description: 'Database backup file' })),
  }),
  downloadDatabaseBackupParams: t.Object({
    filename: t.String({ pattern: '^[a-zA-Z0-9_\\-.]+$' }),
  }),
  getIntegrityReportQuery: t.Object({
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0, default: 500 })),
    type: t.UnionEnum(['untracked_file', 'missing_file', 'checksum_mismatch'], {
      description: 'Integrity report type',
      default: undefined,
    }),
  }),
  deleteIntegrityReportParams: t.Object({
    type: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getIntegrityReportFileParams: t.Object({
    type: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-7[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getIntegrityReportCsvParams: t.Object({
    type: t.UnionEnum(['untracked_file', 'missing_file', 'checksum_mismatch'], {
      description: 'Integrity report type',
      default: undefined,
    }),
  }),
  getNotificationTemplateAdminParams: t.Object({ name: t.String() }),
  previewNotificationTemplateAdminParams: t.Object({
    name: t.UnionEnum(['test', 'welcome', 'reset-password', 'album-invite', 'album-update'], {
      description: 'Email template name',
      default: undefined,
    }),
  }),
  searchUsersAdminQuery: t.Object({
    id: t.Optional(
      t.String({
        format: 'uuid',
        pattern:
          '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
      }),
    ),
    withDeleted: t.Optional(t.Boolean()),
  }),
  searchUsersAdminResponse200: t.Array(UserAdminResponseDtoSchema),
  getUserAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateUserAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  deleteUserAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getUserCalendarHeatmapAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getUserCalendarHeatmapAdminQuery: t.Object({
    from: t.Optional(t.Date({ example: '2024-01-01' })),
    to: t.Optional(t.Date({ example: '2024-01-01' })),
    type: t.Optional(
      t.UnionEnum(['Upload', 'Taken'], {
        description: 'Type of calendar heatmap',
        default: 'Upload',
      }),
    ),
  }),
  getUserPreferencesAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  updateUserPreferencesAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  restoreUserAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getUserSessionsAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getUserSessionsAdminResponse200: t.Array(SessionResponseDtoSchema),
  getUserStatisticsAdminParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  getUserStatisticsAdminQuery: t.Object({
    isFavorite: t.Optional(t.Boolean()),
    isTrashed: t.Optional(t.Boolean()),
    visibility: t.Optional(
      t.UnionEnum(['archive', 'timeline', 'hidden', 'locked'], {
        description: 'Asset visibility',
        default: undefined,
      }),
    ),
  }),
} as const

export type AdminModel = { [k in keyof typeof AdminModel]: UnwrapSchema<(typeof AdminModel)[k]> }
