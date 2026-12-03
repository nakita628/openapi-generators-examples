import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LicenseGetLicenseInformationSchema,
  LicensePostAcknowledgementSchema,
  LicenseTypesLicenseSchema,
  LicenseTypesLicenseStatusSchema,
  LicenseTypesLicenseTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure
    .input(type({ 'accept_enterprise?': 'boolean', 'local?': 'boolean' }))
    .output(type({ license: LicenseGetLicenseInformationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLicense: t.procedure
    .input(
      type({
        'acknowledge?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'license?': LicenseTypesLicenseSchema,
        'licenses?': type(LicenseTypesLicenseSchema)
          .array()
          .describe('A sequence of one or more JSON documents containing the license information.'),
      }),
    )
    .output(
      type({
        'acknowledge?': LicensePostAcknowledgementSchema,
        acknowledged: 'boolean',
        license_status: LicenseTypesLicenseStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicense: t.procedure
    .input(
      type({
        'acknowledge?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
        'license?': LicenseTypesLicenseSchema,
        'licenses?': type(LicenseTypesLicenseSchema)
          .array()
          .describe('A sequence of one or more JSON documents containing the license information.'),
      }),
    )
    .output(
      type({
        'acknowledge?': LicensePostAcknowledgementSchema,
        acknowledged: 'boolean',
        license_status: LicenseTypesLicenseStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicense: t.procedure
    .input(type({ 'master_timeout?': TypesDurationSchema, 'timeout?': TypesDurationSchema }))
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseBasicStatus: t.procedure
    .output(type({ eligible_to_start_basic: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseTrialStatus: t.procedure
    .output(type({ eligible_to_start_trial: 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartBasic: t.procedure
    .input(
      type({
        'acknowledge?': 'boolean',
        'master_timeout?': TypesDurationSchema,
        'timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        basic_was_started: 'boolean',
        'error_message?': 'string',
        'type?': LicenseTypesLicenseTypeSchema,
        'acknowledge?': type({ '[string]': 'string | string[]' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartTrial: t.procedure
    .input(
      type({
        'acknowledge?': 'boolean',
        'type?': 'string',
        'master_timeout?': TypesDurationSchema,
      }),
    )
    .output(
      type({
        acknowledged: 'boolean',
        'error_message?': 'string',
        trial_was_started: 'boolean',
        'type?': LicenseTypesLicenseTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
