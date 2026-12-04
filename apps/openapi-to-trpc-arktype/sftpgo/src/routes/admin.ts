import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AdminProfileSchema,
  AdminTOTPConfigSchema,
  ApiResponseSchema,
  PwdChangeSchema,
  RecoveryCodeSchema,
  TOTPConfigSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  putAdminChangepwd: t.procedure
    .input(PwdChangeSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminProfile: t.procedure.output(AdminProfileSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAdminProfile: t.procedure
    .input(AdminProfileSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmin2faRecoverycodes: t.procedure.output(type(RecoveryCodeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdmin2faRecoverycodes: t.procedure.output(type('string[]')).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdminTotpConfigs: t.procedure.output(type(TOTPConfigSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAdminTotpGenerate: t.procedure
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
        'url?': 'string',
        'qr_code?': type('string').describe('QR code png encoded as BASE64'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminTotpValidate: t.procedure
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
  postAdminTotpSave: t.procedure
    .input(AdminTOTPConfigSchema)
    .output(ApiResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
