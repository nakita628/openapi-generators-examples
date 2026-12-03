import { t, type UnwrapSchema } from 'elysia'
import {
  LicenseTypesLicenseSchema,
  LicenseTypesLicenseStatusSchema,
  LicenseTypesLicenseTypeSchema,
  LicenseGetLicenseInformationSchema,
  LicensePostAcknowledgementSchema,
} from '../../components/schemas'

export const LicenseModel = {
  licenseGetQuery: t.Object({
    accept_enterprise: t.Optional(t.Boolean({ default: true })),
    local: t.Optional(t.Boolean({ default: true })),
  }),
  licenseGetResponse200: t.Object({ license: LicenseGetLicenseInformationSchema }),
  licensePostQuery: t.Object({
    acknowledge: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  licensePostBody: t.Object({
    license: t.Optional(LicenseTypesLicenseSchema),
    licenses: t.Optional(
      t.Array(LicenseTypesLicenseSchema, {
        description: 'A sequence of one or more JSON documents containing the license information.',
      }),
    ),
  }),
  licensePostResponse200: t.Object({
    acknowledge: t.Optional(LicensePostAcknowledgementSchema),
    acknowledged: t.Boolean(),
    license_status: LicenseTypesLicenseStatusSchema,
  }),
  licensePost1Query: t.Object({
    acknowledge: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  licensePost1Body: t.Object({
    license: t.Optional(LicenseTypesLicenseSchema),
    licenses: t.Optional(
      t.Array(LicenseTypesLicenseSchema, {
        description: 'A sequence of one or more JSON documents containing the license information.',
      }),
    ),
  }),
  licensePost1Response200: t.Object({
    acknowledge: t.Optional(LicensePostAcknowledgementSchema),
    acknowledged: t.Boolean(),
    license_status: LicenseTypesLicenseStatusSchema,
  }),
  licenseDeleteQuery: t.Object({
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  licenseGetBasicStatusResponse200: t.Object({ eligible_to_start_basic: t.Boolean() }),
  licenseGetTrialStatusResponse200: t.Object({ eligible_to_start_trial: t.Boolean() }),
  licensePostStartBasicQuery: t.Object({
    acknowledge: t.Optional(t.Boolean({ default: false })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  licensePostStartBasicResponse200: t.Object({
    acknowledged: t.Boolean(),
    basic_was_started: t.Boolean(),
    error_message: t.Optional(t.String()),
    type: t.Optional(LicenseTypesLicenseTypeSchema),
    acknowledge: t.Optional(t.Record(t.String(), t.Union([t.String(), t.Array(t.String())]))),
  }),
  licensePostStartTrialQuery: t.Object({
    acknowledge: t.Optional(t.Boolean({ default: false })),
    type: t.Optional(t.String({ default: 'trial' })),
    master_timeout: t.Optional(
      t.Union([t.String(), t.Literal('-1'), t.Literal('0')], {
        externalDocs: {
          url: 'https://www.elastic.co/docs/reference/elasticsearch/rest-apis/api-conventions#time-units',
        },
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and\n`d` (days). Also accepts "0" without a unit and "-1" to indicate an unspecified value.',
      }),
    ),
  }),
  licensePostStartTrialResponse200: t.Object({
    acknowledged: t.Boolean(),
    error_message: t.Optional(t.String()),
    trial_was_started: t.Boolean(),
    type: t.Optional(LicenseTypesLicenseTypeSchema),
  }),
} as const

export type LicenseModel = {
  [k in keyof typeof LicenseModel]: UnwrapSchema<(typeof LicenseModel)[k]>
}
