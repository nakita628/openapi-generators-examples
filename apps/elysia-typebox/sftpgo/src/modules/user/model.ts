import { t, type UnwrapSchema } from 'elysia'
import {
  DirEntrySchema,
  RecoveryCodeSchema,
  ShareSchema,
  TOTPConfigSchema,
} from '../../components/schemas'

export const UserModel = {
  get_user_tokenHeaders: t.Object({ 'x-sftpgo-otp': t.Optional(t.String()) }),
  get_user_recovery_codesResponse200: t.Array(RecoveryCodeSchema),
  generate_user_recovery_codesResponse200: t.Array(t.String()),
  get_user_totp_configsResponse200: t.Array(TOTPConfigSchema),
  generate_user_totp_secretBody: t.Object({
    config_name: t.Optional(
      t.String({ description: 'name of the configuration to use to generate the secret' }),
    ),
  }),
  generate_user_totp_secretResponse200: t.Object({
    config_name: t.Optional(t.String()),
    issuer: t.Optional(t.String()),
    secret: t.Optional(t.String()),
    qr_code: t.Optional(t.String({ format: 'byte', description: 'QR code png encoded as BASE64' })),
  }),
  validate_user_totp_secretBody: t.Object({
    config_name: t.Optional(
      t.String({ description: 'name of the configuration to use to validate the passcode' }),
    ),
    passcode: t.Optional(t.String({ description: 'passcode to validate' })),
    secret: t.Optional(t.String({ description: 'secret to use to validate the passcode' })),
  }),
  get_user_sharesQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_user_sharesResponse200: t.Array(ShareSchema),
  get_user_share_by_idParams: t.Object({ id: t.String() }),
  update_user_shareParams: t.Object({ id: t.String() }),
  delete_user_shareParams: t.Object({ id: t.String() }),
  postUserFileActionsCopyQuery: t.Object({ path: t.String(), target: t.String() }),
  postUserFileActionsMoveQuery: t.Object({ path: t.String(), target: t.String() }),
  get_user_dir_contentsQuery: t.Object({ path: t.Optional(t.String()) }),
  get_user_dir_contentsResponse200: t.Array(DirEntrySchema),
  create_user_dirQuery: t.Object({ path: t.String(), mkdir_parents: t.Optional(t.Boolean()) }),
  delete_user_dirQuery: t.Object({ path: t.String() }),
  rename_user_dirQuery: t.Object({ path: t.String(), target: t.String() }),
  download_user_fileQuery: t.Object({ path: t.String() }),
  create_user_filesQuery: t.Object({
    path: t.Optional(t.String()),
    mkdir_parents: t.Optional(t.Boolean()),
  }),
  create_user_filesBody: t.Form({ filenames: t.Optional(t.Files({ minItems: 1 })) }),
  delete_user_fileQuery: t.Object({ path: t.String() }),
  rename_user_fileQuery: t.Object({ path: t.String(), target: t.String() }),
  create_user_fileQuery: t.Object({ path: t.String(), mkdir_parents: t.Optional(t.Boolean()) }),
  create_user_fileHeaders: t.Object({
    'x-sftpgo-mtime': t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  setprops_user_fileQuery: t.Object({ path: t.String() }),
  setprops_user_fileBody: t.Object({
    modification_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'File modification time as unix timestamp in milliseconds',
      }),
    ),
  }),
  streamzipBody: t.Array(t.String({ description: 'Absolute file or folder path' })),
} as const

export type UserModel = { [k in keyof typeof UserModel]: UnwrapSchema<(typeof UserModel)[k]> }
