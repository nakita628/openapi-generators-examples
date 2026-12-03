import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CustomConfigurationSchema,
  OrganizationSchema,
  ReceiverSchema,
  RedoxConfigurationSchema,
  SenderSchema,
  SettingMetadataSchema,
  StandardHL7ConfigurationSchema,
} from '../components'

const t = initTRPC.create()

export const settingsRouter = t.router({
  getSettingsOrganizations: t.procedure.output(type(OrganizationSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headSettingsOrganizations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsOrganizationsOrganizationName: t.procedure
    .input(type({ organizationName: 'string' }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationName: t.procedure
    .input(
      type({
        organizationName: 'string',
        'countyName?': type('string').describe('the county name (must match FIPS name)'),
        description: type('string').describe('the displayable description of the organization'),
        jurisdiction: "'National' | 'State' | 'County'",
        'meta?': SettingMetadataSchema,
        name: type('string').describe('the unique id for the organization'),
        'stateCode?': type('string').describe('the two letter code for the organization'),
      }),
    )
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationName: t.procedure
    .input(type({ organizationName: 'string' }))
    .output(OrganizationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceivers: t.procedure
    .input(type({ organizationName: 'string' }))
    .output(type(ReceiverSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(type({ organizationName: 'string', receiverName: 'string' }))
    .output(ReceiverSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(
      type({
        organizationName: 'string',
        receiverName: 'string',
        description: type('string').describe('Display ready description of the receiver'),
        'jurisdictionalFilters?': type(
          type({
            'doesNotMatch?': type('boolean').describe('Ensure that the result does not match'),
            'matchFields?': type(
              "'FACILITY_OR_PATIENT_ADDRESS' | 'FACILITY_ADDRESS' | 'FACILITY_NAME' | 'ABNORMAL_VALUE'",
            ).describe('What fields to match in the filter'),
            'matchValues?': type('string[]').describe('What is the value to match against'),
          }).describe('A single filter'),
        )
          .array()
          .describe('What items to include in the report.'),
        'meta?': SettingMetadataSchema,
        name: type('string').describe(
          'The unique name for the receiver. Should include the organization name as a prefix.',
        ),
        timing: type({
          'dailyAt?': type('number').describe('The UTC hour to send a daily batch'),
          frequency: type("'REAL_TIME' | 'HOURLY' | 'DAILY'").describe('How often send a report'),
        }).describe('When the report is sent if not immediately'),
        topic: type('string').describe(
          'The topic of for this receiver. Must match the supported topics.',
        ),
        'translations?': type(
          type(type(CustomConfigurationSchema).or(StandardHL7ConfigurationSchema)).or(
            RedoxConfigurationSchema,
          ),
        )
          .array()
          .describe(
            'How the report is translated from the sender. A report can be sent in multiple ways.',
          ),
        jurisdictionalFilter: 'unknown',
        reportConfiguations: 'unknown',
      }),
    )
    .output(ReceiverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(type({ organizationName: 'string', receiverName: 'string' }))
    .output(ReceiverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSenders: t.procedure
    .input(type({ organizationName: 'string' }))
    .output(type(SenderSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(type({ organizationName: 'string', senderName: 'string' }))
    .output(SenderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(
      type({
        organizationName: 'string',
        senderName: 'string',
        description: type('string').describe('Display ready description of the sender'),
        format: type("'CSV'").describe('the payload format'),
        'meta?': SettingMetadataSchema,
        name: type('string').describe(
          'Unique name for the senders, includes the orgninzation name',
        ),
        schema: type('string').describe('the schema name for this sender'),
        topic: type('string').describe(
          'Topic of for this sender. Must match the supported topics.',
        ),
      }),
    )
    .output(type(SenderSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(type({ organizationName: 'string', senderName: 'string' }))
    .output(SenderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
