import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceSchema,
  DuoDeviceRequestSchema,
  DuoDeviceSchema,
  EmailDeviceRequestSchema,
  EmailDeviceSchema,
  GoogleEndpointDeviceRequestSchema,
  GoogleEndpointDeviceSchema,
  PaginatedDuoDeviceListSchema,
  PaginatedEmailDeviceListSchema,
  PaginatedGoogleEndpointDeviceListSchema,
  PaginatedSMSDeviceListSchema,
  PaginatedStaticDeviceListSchema,
  PaginatedTOTPDeviceListSchema,
  PaginatedWebAuthnDeviceListSchema,
  SMSDeviceRequestSchema,
  SMSDeviceSchema,
  StaticDeviceRequestSchema,
  StaticDeviceSchema,
  TOTPDeviceRequestSchema,
  TOTPDeviceSchema,
  UsedBySchema,
  WebAuthnDeviceRequestSchema,
  WebAuthnDeviceSchema,
} from '../components'

const t = initTRPC.create()

export const authenticatorsRouter = t.router({
  getAuthenticatorsAdminAll: t.procedure
    .input(type({ 'user?': 'number.integer' }))
    .output(type(DeviceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminDuo: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedDuoDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminDuo: t.procedure
    .input(DuoDeviceRequestSchema)
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminDuoId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(DuoDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminDuoId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminDuoId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminDuoId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEmail: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedEmailDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminEmail: t.procedure
    .input(EmailDeviceRequestSchema)
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEmailId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EmailDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminEmailId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminEmailId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorsAdminEmailId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEndpoint: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGoogleEndpointDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminEndpoint: t.procedure
    .input(GoogleEndpointDeviceRequestSchema)
    .output(GoogleEndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminEndpointUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(GoogleEndpointDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminEndpointUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'pk?': 'string.uuid',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(GoogleEndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminEndpointUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorsAdminEndpointUuid: t.procedure
    .input(
      type({
        uuid: 'string.uuid',
        'pk?': 'string.uuid',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(GoogleEndpointDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminSms: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedSMSDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminSms: t.procedure
    .input(SMSDeviceRequestSchema)
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminSmsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SMSDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminSmsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminSmsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsAdminSmsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminStatic: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedStaticDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminStatic: t.procedure
    .input(StaticDeviceRequestSchema)
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminStaticId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(StaticDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminStaticId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminStaticId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorsAdminStaticId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminTotp: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedTOTPDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminTotp: t.procedure
    .input(TOTPDeviceRequestSchema)
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminTotpId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TOTPDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminTotpId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminTotpId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorsAdminTotpId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminWebauthn: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedWebAuthnDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsAdminWebauthn: t.procedure
    .input(WebAuthnDeviceRequestSchema)
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAdminWebauthnId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WebAuthnDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsAdminWebauthnId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsAdminWebauthnId: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAuthenticatorsAdminWebauthnId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsAll: t.procedure.output(type(DeviceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAuthenticatorsDuo: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedDuoDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsDuoId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(DuoDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsDuoId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsDuoId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsDuoId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(DuoDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsDuoIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEmail: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedEmailDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEmailId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(EmailDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsEmailId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsEmailId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsEmailId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(EmailDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEmailIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEndpoint: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedGoogleEndpointDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEndpointUuid: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(GoogleEndpointDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsEndpointUuidUsedBy: t.procedure
    .input(type({ uuid: 'string.uuid' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsPasswordIdLock: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthenticatorsPasswordIdUnlock: t.procedure
    .input(type({ id: 'number.integer' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsSms: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedSMSDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsSmsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(SMSDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsSmsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsSmsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsSmsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(SMSDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsSmsIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsStatic: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedStaticDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsStaticId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(StaticDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsStaticId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsStaticId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsStaticId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(StaticDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsStaticIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsTotp: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedTOTPDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsTotpId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(TOTPDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsTotpId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsTotpId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsTotpId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The human-readable name of this device.'),
      }),
    )
    .output(TOTPDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsTotpIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsWebauthn: t.procedure
    .input(
      type({
        'name?': 'string',
        'ordering?': 'string',
        'page?': 'number.integer',
        'page_size?': 'number.integer',
        'search?': 'string',
      }),
    )
    .output(PaginatedWebAuthnDeviceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsWebauthnId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(WebAuthnDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthenticatorsWebauthnId: t.procedure
    .input(
      type({
        id: 'number.integer',
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthenticatorsWebauthnId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchAuthenticatorsWebauthnId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
      }),
    )
    .output(WebAuthnDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthenticatorsWebauthnIdUsedBy: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type(UsedBySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
