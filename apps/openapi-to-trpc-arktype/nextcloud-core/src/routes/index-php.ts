import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { LoginFlowV2CredentialsSchema, LoginFlowV2Schema } from '../components'

const t = initTRPC.create()

export const indexPhpRouter = t.router({
  getIndexPhpAvatarUserIdSizeDark: t.procedure
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        'guestFallback?': 'boolean',
        'v?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarUserIdSize: t.procedure
    .input(
      type({
        userId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        'guestFallback?': 'boolean',
        'v?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCsrftoken: t.procedure.output(type({ token: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIndexPhpLoginV2Poll: t.procedure
    .input(type({ token: type('string').describe('Token of the flow') }))
    .output(LoginFlowV2CredentialsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginV2: t.procedure.output(LoginFlowV2Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpAvatarGuestGuestNameSize: t.procedure
    .input(
      type({
        guestName: 'string',
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        'darkTheme?': 'boolean | null',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpAvatarGuestGuestNameSizeDark: t.procedure
    .input(
      type({
        guestName: 'string',
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpLoginConfirm: t.procedure
    .input(type({ password: type('string').describe('The password of the user') }))
    .output(
      type({
        lastLogin: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpOcmProvider: t.procedure
    .output(
      type({
        enabled: 'boolean',
        apiVersion: 'string',
        endPoint: 'string',
        resourceTypes: type(
          type({ name: 'string', shareTypes: 'string[]', protocols: type({ webdav: 'string' }) }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreviewPng: t.procedure
    .input(
      type({
        'file?': 'string',
        'x?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'y?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'a?': 'boolean',
        'forceIcon?': 'boolean',
        'mode?': "'fill' | 'cover'",
        'mimeFallback?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCorePreview: t.procedure
    .input(
      type({
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
        'x?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'y?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1')),
        'a?': 'boolean',
        'forceIcon?': 'boolean',
        'mode?': "'fill' | 'cover'",
        'mimeFallback?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndexPhpCoreMimeicon: t.procedure.input(type({ 'mime?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndexPhpCoreReferencesPreviewReferenceId: t.procedure
    .input(type({ referenceId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeCheck: t.procedure
    .input(type({ token: type('string').describe('App password') }))
    .output(type({ wipe: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndexPhpCoreWipeSuccess: t.procedure
    .input(type({ token: type('string').describe('App password') }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
