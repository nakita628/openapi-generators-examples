import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  FilesystemConfigSchema,
  GroupMappingSchema,
  PermissionSchema,
  UserFiltersSchema,
  UserSchema,
  VirtualFolderSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(UserSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        'confidential_data?': 'number.integer',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'status?': type('0 | 1').describe(
          'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
        ),
        'username?': type('string').describe('username is unique'),
        'email?': 'string.email',
        'description?': type('string').describe(
          'optional description, for example the user full name',
        ),
        'expiration_date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
          ),
        'password?': type('string').describe(
          'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
        ),
        'public_keys?': type('string[]').describe('Public keys in OpenSSH format.'),
        'has_password?': type('boolean').describe('Indicates whether the password is set'),
        'home_dir?': type('string').describe(
          'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
        ),
        'virtual_folders?': type(VirtualFolderSchema)
          .array()
          .describe('mapping between virtual SFTPGo paths and virtual folders'),
        'uid?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
        ),
        'gid?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
        ),
        'max_sessions?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
        ),
        'quota_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        'quota_files?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        ),
        'permissions?': type({})
          .narrow((data) => Object.keys(data).length >= 1)
          .narrow((data) =>
            Object.values(data).every((value) =>
              type(type(PermissionSchema).array()).and(type('unknown[] >= 1')).allows(value),
            ),
          )
          .describe(
            'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
          ),
        'used_quota_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_quota_update?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Last quota update as unix timestamp in milliseconds'),
        'upload_bandwidth?': type('number.integer').describe(
          'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
        ),
        'download_bandwidth?': type('number.integer').describe(
          'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
        ),
        'upload_data_transfer?': type('number.integer').describe(
          'Maximum data transfer allowed for uploads as MB. 0 means no limit',
        ),
        'download_data_transfer?': type('number.integer').describe(
          'Maximum data transfer allowed for downloads as MB. 0 means no limit',
        ),
        'total_data_transfer?': type('number.integer').describe(
          'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
        ),
        'used_upload_data_transfer?': type('number.integer').describe(
          'Uploaded size, as bytes, since the last reset',
        ),
        'used_download_data_transfer?': type('number.integer').describe(
          'Downloaded size, as bytes, since the last reset',
        ),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
          ),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in milliseconds'),
        'last_login?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        'first_download?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('first download time as unix timestamp in milliseconds'),
        'first_upload?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('first upload time as unix timestamp in milliseconds'),
        'last_password_change?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last password change time as unix timestamp in milliseconds'),
        'filters?': UserFiltersSchema,
        'filesystem?': FilesystemConfigSchema,
        'additional_info?': type('string').describe('Free form text field for external systems'),
        'groups?': type(GroupMappingSchema).array(),
        'oidc_custom_fields?': type({}).describe(
          'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
        ),
        'role?': 'string',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUsername: t.procedure
    .input(type({ username: 'string', 'confidential_data?': 'number.integer' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsername: t.procedure
    .input(
      type({
        username: 'string',
        'disconnect?': '0 | 1',
        'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
        'status?': type('0 | 1').describe(
          'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
        ),
        'email?': 'string.email',
        'description?': type('string').describe(
          'optional description, for example the user full name',
        ),
        'expiration_date?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
          ),
        'password?': type('string').describe(
          'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
        ),
        'public_keys?': type('string[]').describe('Public keys in OpenSSH format.'),
        'has_password?': type('boolean').describe('Indicates whether the password is set'),
        'home_dir?': type('string').describe(
          'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
        ),
        'virtual_folders?': type(VirtualFolderSchema)
          .array()
          .describe('mapping between virtual SFTPGo paths and virtual folders'),
        'uid?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
        ),
        'gid?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
        ).describe(
          'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
        ),
        'max_sessions?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
        ),
        'quota_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        'quota_files?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe(
          'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        ),
        'permissions?': type({})
          .narrow((data) => Object.keys(data).length >= 1)
          .narrow((data) =>
            Object.values(data).every((value) =>
              type(type(PermissionSchema).array()).and(type('unknown[] >= 1')).allows(value),
            ),
          )
          .describe(
            'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
          ),
        'used_quota_size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'last_quota_update?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Last quota update as unix timestamp in milliseconds'),
        'upload_bandwidth?': type('number.integer').describe(
          'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
        ),
        'download_bandwidth?': type('number.integer').describe(
          'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
        ),
        'upload_data_transfer?': type('number.integer').describe(
          'Maximum data transfer allowed for uploads as MB. 0 means no limit',
        ),
        'download_data_transfer?': type('number.integer').describe(
          'Maximum data transfer allowed for downloads as MB. 0 means no limit',
        ),
        'total_data_transfer?': type('number.integer').describe(
          'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
        ),
        'used_upload_data_transfer?': type('number.integer').describe(
          'Uploaded size, as bytes, since the last reset',
        ),
        'used_download_data_transfer?': type('number.integer').describe(
          'Downloaded size, as bytes, since the last reset',
        ),
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
          ),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in milliseconds'),
        'last_login?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
          ),
        'first_download?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('first download time as unix timestamp in milliseconds'),
        'first_upload?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('first upload time as unix timestamp in milliseconds'),
        'last_password_change?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last password change time as unix timestamp in milliseconds'),
        'filters?': UserFiltersSchema,
        'filesystem?': FilesystemConfigSchema,
        'additional_info?': type('string').describe('Free form text field for external systems'),
        'groups?': type(GroupMappingSchema).array(),
        'oidc_custom_fields?': type({}).describe(
          'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
        ),
        'role?': 'string',
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUsername: t.procedure
    .input(type({ username: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUsername2faDisable: t.procedure
    .input(type({ username: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameForgotPassword: t.procedure
    .input(type({ username: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUsernameResetPassword: t.procedure
    .input(type({ username: 'string', 'code?': 'string', 'password?': 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
