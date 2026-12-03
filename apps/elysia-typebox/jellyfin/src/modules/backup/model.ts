import { t, type UnwrapSchema } from 'elysia'
import {
  BackupManifestDtoSchema,
  BackupOptionsDtoSchema,
  BackupRestoreRequestDtoSchema,
} from '../../components/schemas'

export const BackupModel = {
  ListBackupsResponse200: t.Array(BackupManifestDtoSchema),
  CreateBackupBody: BackupOptionsDtoSchema,
  GetBackupQuery: t.Object({ path: t.String() }),
  StartRestoreBackupBody: BackupRestoreRequestDtoSchema,
} as const

export type BackupModel = { [k in keyof typeof BackupModel]: UnwrapSchema<(typeof BackupModel)[k]> }
