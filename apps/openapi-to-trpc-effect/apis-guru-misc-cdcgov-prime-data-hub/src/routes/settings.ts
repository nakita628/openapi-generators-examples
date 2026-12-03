import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
  getSettingsOrganizations: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headSettingsOrganizations: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSettingsOrganizationsOrganizationName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationName: Schema.String,
          countyName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the county name (must match FIPS name)',
              jsonSchemaExamples: ['Pima'],
            }),
          ),
          description: Schema.String.annotate({
            description: 'the displayable description of the organization',
            jsonSchemaExamples: ['Arizona PHD'],
          }),
          jurisdiction: Schema.Literals(['National', 'State', 'County']),
          meta: Schema.optionalKey(SettingMetadataSchema),
          name: Schema.String.annotate({
            description: 'the unique id for the organization',
            jsonSchemaExamples: ['az-phd'],
          }),
          stateCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'the two letter code for the organization',
              jsonSchemaExamples: ['AZ'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })))
    .output(Schema.toStandardSchemaV1(OrganizationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceivers: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(ReceiverSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, receiverName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            organizationName: Schema.String,
            receiverName: Schema.String,
            description: Schema.String.annotate({
              description: 'Display ready description of the receiver',
              jsonSchemaExamples: ['Arizona PHD ELR feed'],
            }),
            jurisdictionalFilters: Schema.Array(
              Schema.Struct({
                doesNotMatch: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Ensure that the result does not match' }),
                matchFields: Schema.optionalKey(
                  Schema.Literals([
                    'FACILITY_OR_PATIENT_ADDRESS',
                    'FACILITY_ADDRESS',
                    'FACILITY_NAME',
                    'ABNORMAL_VALUE',
                  ]).annotate({ description: 'What fields to match in the filter' }),
                ),
                matchValues: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'What is the value to match against',
                  }),
                ),
              }).annotate({ description: 'A single filter' }),
            ).annotate({ description: 'What items to include in the report.' }),
            meta: Schema.optionalKey(SettingMetadataSchema),
            name: Schema.String.annotate({
              description:
                'The unique name for the receiver. Should include the organization name as a prefix.',
              jsonSchemaExamples: ['az-phd.elr'],
            }),
            timing: Schema.Struct({
              dailyAt: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The UTC hour to send a daily batch' }),
              ),
              frequency: Schema.Literals(['REAL_TIME', 'HOURLY', 'DAILY']).annotate({
                description: 'How often send a report',
              }),
            }).annotate({ description: 'When the report is sent if not immediately' }),
            topic: Schema.String.annotate({
              description: 'The topic of for this receiver. Must match the supported topics.',
              jsonSchemaExamples: ['covid-19'],
            }),
            translations: Schema.optionalKey(
              Schema.Array(
                Schema.Union([
                  CustomConfigurationSchema,
                  StandardHL7ConfigurationSchema,
                  RedoxConfigurationSchema,
                ]),
              ).annotate({
                description:
                  'How the report is translated from the sender. A report can be sent in multiple ways.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            ['jurisdictionalFilter', 'reportConfiguations'].every((key) => key in input),
          ),
        ),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameReceiversReceiverName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, receiverName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceiverSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSenders: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ organizationName: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(SenderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, senderName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SenderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organizationName: Schema.String,
          senderName: Schema.String,
          description: Schema.String.annotate({
            description: 'Display ready description of the sender',
          }),
          format: Schema.Literal('CSV').annotate({ description: 'the payload format' }),
          meta: Schema.optionalKey(SettingMetadataSchema),
          name: Schema.String.annotate({
            description: 'Unique name for the senders, includes the orgninzation name',
            jsonSchemaExamples: ['simple_report.default'],
          }),
          schema: Schema.String.annotate({
            description: 'the schema name for this sender',
            jsonSchemaExamples: ['az-phd-covid-19'],
          }),
          topic: Schema.String.annotate({
            description: 'Topic of for this sender. Must match the supported topics.',
            jsonSchemaExamples: ['covid-19'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SenderSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSettingsOrganizationsOrganizationNameSendersSenderName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationName: Schema.String, senderName: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SenderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
