import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  DirEntrySchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  ShareSchema,
  ShareScopeSchema,
  TOTPConfigSchema,
  TokenSchema,
  UserProfileSchema,
  UserTOTPConfigSchema,
} from '../components'

const t = initTRPC.create()

export const userRouter = t.router({
  getUserToken: t.procedure.output(TokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserLogout: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserChangepwd: t.procedure
    .input(PwdChangeSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserProfile: t.procedure.output(UserProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putUserProfile: t.procedure
    .input(UserProfileSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUser2faRecoverycodes: t.procedure.output(type(RecoveryCodeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUser2faRecoverycodes: t.procedure.output(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUserTotpConfigs: t.procedure.output(type(TOTPConfigSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserTotpGenerate: t.procedure
    .input(
      type({
        'config_name?': type('string').describe(
          'name of the configuration to use to generate the secret',
        ),
      }),
    )
    .output(
      type({
        'config_name?': 'string',
        'issuer?': 'string',
        'secret?': 'string',
        'qr_code?': type('string').describe('QR code png encoded as BASE64'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserTotpValidate: t.procedure
    .input(
      type({
        'config_name?': type('string').describe(
          'name of the configuration to use to validate the passcode',
        ),
        'passcode?': type('string').describe('passcode to validate'),
        'secret?': type('string').describe('secret to use to validate the passcode'),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserTotpSave: t.procedure
    .input(UserTOTPConfigSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserShares: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'order?': "'ASC' | 'DESC'",
      }),
    )
    .output(type(ShareSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserShares: t.procedure
    .input(ShareSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserSharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ShareSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUserSharesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string',
        'description?': type('string').describe('optional description'),
        'scope?': ShareScopeSchema,
        'paths?': type('string[]').describe(
          'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
        ),
        'username?': 'string',
        'created_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('creation time as unix timestamp in milliseconds'),
        'updated_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last update time as unix timestamp in milliseconds'),
        'last_use_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('last use time as unix timestamp in milliseconds'),
        'expires_at?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
          ),
        'password?': type('string').describe(
          'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
        ),
        'max_tokens?': type('number.integer').describe(
          'maximum allowed access tokens. 0 means no limit',
        ),
        'used_tokens?': 'number.integer',
        'allow_from?': type('string[]').describe(
          'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserSharesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFileActionsCopy: t.procedure
    .input(type({ path: 'string', target: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFileActionsMove: t.procedure
    .input(type({ path: 'string', target: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserDirs: t.procedure
    .input(type({ 'path?': 'string' }))
    .output(type(DirEntrySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserDirs: t.procedure
    .input(type({ path: 'string', 'mkdir_parents?': 'boolean' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserDirs: t.procedure
    .input(type({ path: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserDirs: t.procedure
    .input(type({ path: 'string', target: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserFiles: t.procedure.input(type({ path: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postUserFiles: t.procedure
    .input(type({ 'path?': 'string', 'mkdir_parents?': 'boolean' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFiles: t.procedure
    .input(type({ path: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserFiles: t.procedure
    .input(type({ path: 'string', target: 'string' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserFilesUpload: t.procedure
    .input(type({ path: 'string', 'mkdir_parents?': 'boolean' }))
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUserFilesMetadata: t.procedure
    .input(
      type({
        path: 'string',
        'modification_time?': type('number.integer').describe(
          'File modification time as unix timestamp in milliseconds',
        ),
      }),
    )
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUserStreamzip: t.procedure
    .input(type(type('string').describe('Absolute file or folder path')).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
