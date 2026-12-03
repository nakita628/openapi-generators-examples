import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const TeamTemplateSimpleVOSchema = Schema.Struct({
  team_template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  team_template_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample team_template_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateSimpleVO' })

export type TeamTemplateSimpleVO = Schema.Schema.Type<typeof TeamTemplateSimpleVOSchema>

export const AutomaticInvitationVOSchema = Schema.Struct({
  automatic_invitation_type_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample automatic_invitation_type_name'],
    }),
  ),
  team_template: Schema.optionalKey(TeamTemplateSimpleVOSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationVO' })

export type AutomaticInvitationVO = Schema.Schema.Type<typeof AutomaticInvitationVOSchema>

export const AutomaticInvitationsListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(AutomaticInvitationVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationsListVO' })

export type AutomaticInvitationsListVO = Schema.Schema.Type<typeof AutomaticInvitationsListVOSchema>

export const BigDecimalSchema = Schema.Unknown.annotate({
  description: 'Java type: java.math.BigDecimal',
})

export type BigDecimal = Schema.Schema.Type<typeof BigDecimalSchema>

export const BreakoutVOSchema = Schema.Struct({
  breakout_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  breakout_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample breakout_name'] }),
  ),
  breakout_pre_markup: Schema.optionalKey(BigDecimalSchema),
  breakout_price: Schema.optionalKey(BigDecimalSchema),
  transactional_breakout_pre_markup: Schema.optionalKey(BigDecimalSchema),
  transactional_breakout_price: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.BreakoutVO' })

export type BreakoutVO = Schema.Schema.Type<typeof BreakoutVOSchema>

export const PropertyPaAndAttVOSchema = Schema.Struct({
  date_value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  number_value: Schema.optionalKey(BigDecimalSchema),
  param_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  param_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample param_name'] }),
  ),
  property_attribute_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  string_value: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample string_value'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.PropertyPaAndAttVO' })

export type PropertyPaAndAttVO = Schema.Schema.Type<typeof PropertyPaAndAttVOSchema>

export const ClientWorkgroupDetailVOSchema = Schema.Struct({
  client_ac_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample client_workgroup_name'],
    }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  margin_percent: Schema.optionalKey(BigDecimalSchema),
  markup: Schema.optionalKey(BigDecimalSchema),
  markup_percent: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupDetailVO' })

export type ClientWorkgroupDetailVO = Schema.Schema.Type<typeof ClientWorkgroupDetailVOSchema>

export const ClientWorkgroupExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(ClientWorkgroupDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupExpandVO' })

export type ClientWorkgroupExpandVO = Schema.Schema.Type<typeof ClientWorkgroupExpandVOSchema>

export const ClientWorkgroupSimpleVOSchema = Schema.Struct({
  client_ac_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample client_workgroup_name'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupSimpleVO' })

export type ClientWorkgroupSimpleVO = Schema.Schema.Type<typeof ClientWorkgroupSimpleVOSchema>

export const ClientWorkgroupListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(ClientWorkgroupSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupListVO' })

export type ClientWorkgroupListVO = Schema.Schema.Type<typeof ClientWorkgroupListVOSchema>

export const ContactUserVOSchema = Schema.Struct({
  role_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  user_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '', jsonSchemaExamples: ['1'] }),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ContactUserVO' })

export type ContactUserVO = Schema.Schema.Type<typeof ContactUserVOSchema>

export const ContactsSimpleVOSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address'] }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample company_name'] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  primary_phone: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample primary_phone'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ContactsSimpleVO' })

export type ContactsSimpleVO = Schema.Schema.Type<typeof ContactsSimpleVOSchema>

export const ContactsListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(ContactsSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ContactsListVO' })

export type ContactsListVO = Schema.Schema.Type<typeof ContactsListVOSchema>

export const CountryVOSchema = Schema.Struct({
  constant_token: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample constant_token'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country'] }),
  ),
  country_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.CountryVO' })

export type CountryVO = Schema.Schema.Type<typeof CountryVOSchema>

export const CountryListVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(CountryVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.CountryListVO' })

export type CountryListVO = Schema.Schema.Type<typeof CountryListVOSchema>

export const CustomFieldPersistVOSchema = Schema.Struct({
  date_value: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  number_value: Schema.optionalKey(BigDecimalSchema),
  param_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample param_name'] }),
  ),
  string_value: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample string_value'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.CustomFieldPersistVO' })

export type CustomFieldPersistVO = Schema.Schema.Type<typeof CustomFieldPersistVOSchema>

export const DeactivationReasonVOSchema = Schema.Struct({
  deactivation_reason_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  deactivation_reason_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample deactivation_reason_name'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonVO' })

export type DeactivationReasonVO = Schema.Schema.Type<typeof DeactivationReasonVOSchema>

export const DeactivationReasonListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(DeactivationReasonVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonListVO' })

export type DeactivationReasonListVO = Schema.Schema.Type<typeof DeactivationReasonListVOSchema>

export const ErgoSpecSimpleVOSchema = Schema.Struct({
  is_active: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  is_template: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_1: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ergo.ErgoSpecSimpleVO' })

export type ErgoSpecSimpleVO = Schema.Schema.Type<typeof ErgoSpecSimpleVOSchema>

export const ProjectBaseVOSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_number'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectBaseVO' })

export type ProjectBaseVO = Schema.Schema.Type<typeof ProjectBaseVOSchema>

export const RfeBaseVOSchema = Schema.Struct({
  rfe_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  rfe_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfe_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfe_title'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeBaseVO' })

export type RfeBaseVO = Schema.Schema.Type<typeof RfeBaseVOSchema>

export const WorkgroupBaseVOSchema = Schema.Struct({
  workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupBaseVO' })

export type WorkgroupBaseVO = Schema.Schema.Type<typeof WorkgroupBaseVOSchema>

export const EstimateBaseVOSchema = Schema.Struct({
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  estimate_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  estimate_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample estimate_title'] }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  rfe: Schema.optionalKey(RfeBaseVOSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateBaseVO' })

export type EstimateBaseVO = Schema.Schema.Type<typeof EstimateBaseVOSchema>

export const ItemOptionVOSchema = Schema.Struct({
  item_option_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample quantity'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ItemOptionVO' })

export type ItemOptionVO = Schema.Schema.Type<typeof ItemOptionVOSchema>

export const EstimateItemPriceVOSchema = Schema.Struct({
  add_price: Schema.optionalKey(BigDecimalSchema),
  breakouts: Schema.optionalKey(Schema.Array(BreakoutVOSchema).annotate({ description: '' })),
  em_estimate_item_price_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_option: Schema.optionalKey(ItemOptionVOSchema),
  price: Schema.optionalKey(BigDecimalSchema),
  shipping: Schema.optionalKey(BigDecimalSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  total_price: Schema.optionalKey(BigDecimalSchema),
  transactional_add_price: Schema.optionalKey(BigDecimalSchema),
  transactional_price: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  transactional_total_price: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateItemPriceVO' })

export type EstimateItemPriceVO = Schema.Schema.Type<typeof EstimateItemPriceVOSchema>

export const EstimateItemDetailsVOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  estimate_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  option_prices: Schema.optionalKey(
    Schema.Array(EstimateItemPriceVOSchema).annotate({ description: '' }),
  ),
  pc_job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  spec_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_reference'] }),
  ),
  spec_reference_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateItemDetailsVO' })

export type EstimateItemDetailsVO = Schema.Schema.Type<typeof EstimateItemDetailsVOSchema>

export const EstimateDetailsVOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  estimate_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  estimate_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample estimate_title'] }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(EstimateItemDetailsVOSchema).annotate({ description: '' }),
  ),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  rfe: Schema.optionalKey(RfeBaseVOSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  submitted_by: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample submitted_by'] }),
  ),
  submitted_by_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateDetailsVO' })

export type EstimateDetailsVO = Schema.Schema.Type<typeof EstimateDetailsVOSchema>

export const EstimateExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(EstimateDetailsVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateExpandVO' })

export type EstimateExpandVO = Schema.Schema.Type<typeof EstimateExpandVOSchema>

export const PaperItemPOSchema = Schema.Struct({
  min_uom_qty: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  paper_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  price_1: Schema.optionalKey(BigDecimalSchema),
  price_2: Schema.optionalKey(BigDecimalSchema),
  price_3: Schema.optionalKey(BigDecimalSchema),
  price_4: Schema.optionalKey(BigDecimalSchema),
  price_5: Schema.optionalKey(BigDecimalSchema),
  price_per_tonne: Schema.optionalKey(BigDecimalSchema),
  qty_uom: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample qty_uom'] }),
  ),
  quantity_1: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  size: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample size'] }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
  ),
  unit_price_1: Schema.optionalKey(BigDecimalSchema),
  unit_price_2: Schema.optionalKey(BigDecimalSchema),
  unit_price_3: Schema.optionalKey(BigDecimalSchema),
  unit_price_4: Schema.optionalKey(BigDecimalSchema),
  unit_price_5: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.PaperItemPO' })

export type PaperItemPO = Schema.Schema.Type<typeof PaperItemPOSchema>

export const EstimateItemPOSchema = Schema.Struct({
  paper_items: Schema.optionalKey(Schema.Array(PaperItemPOSchema).annotate({ description: '' })),
  quantity_1_price: Schema.optionalKey(BigDecimalSchema),
  quantity_1_shipping: Schema.optionalKey(BigDecimalSchema),
  quantity_1_tax: Schema.optionalKey(BigDecimalSchema),
  quantity_2_price: Schema.optionalKey(BigDecimalSchema),
  quantity_2_shipping: Schema.optionalKey(BigDecimalSchema),
  quantity_2_tax: Schema.optionalKey(BigDecimalSchema),
  quantity_3_price: Schema.optionalKey(BigDecimalSchema),
  quantity_3_shipping: Schema.optionalKey(BigDecimalSchema),
  quantity_3_tax: Schema.optionalKey(BigDecimalSchema),
  quantity_4_price: Schema.optionalKey(BigDecimalSchema),
  quantity_4_shipping: Schema.optionalKey(BigDecimalSchema),
  quantity_4_tax: Schema.optionalKey(BigDecimalSchema),
  quantity_5_price: Schema.optionalKey(BigDecimalSchema),
  quantity_5_shipping: Schema.optionalKey(BigDecimalSchema),
  quantity_5_tax: Schema.optionalKey(BigDecimalSchema),
  rfe_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimateItemPO' })

export type EstimateItemPO = Schema.Schema.Type<typeof EstimateItemPOSchema>

export const EstimateListExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(EstimateBaseVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateListExpandVO' })

export type EstimateListExpandVO = Schema.Schema.Type<typeof EstimateListExpandVOSchema>

export const EstimatePOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  estimate_items: Schema.optionalKey(
    Schema.Array(EstimateItemPOSchema).annotate({ description: '' }),
  ),
  estimate_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample estimate_title'] }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  owner_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample owner_reference'] }),
  ),
  rfe_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimatePO' })

export type EstimatePO = Schema.Schema.Type<typeof EstimatePOSchema>

export const EstimateSimpleVOSchema = Schema.Struct({
  estimate_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  estimate_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample estimate_title'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.EstimateSimpleVO' })

export type EstimateSimpleVO = Schema.Schema.Type<typeof EstimateSimpleVOSchema>

export const TagVOSchema = Schema.Struct({
  isSpec: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  tagId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  tagName: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample tagName'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.collaboration.vo.TagVO' })

export type TagVO = Schema.Schema.Type<typeof TagVOSchema>

export const FileVOSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  download_link: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample download_link'] }),
  ),
  file_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  file_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample file_name'] }),
  ),
  file_size: Schema.optionalKey(BigDecimalSchema),
  file_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample file_type'] }),
  ),
  is_remote: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  modified_date: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample modified_date'] }),
  ),
  tagList: Schema.optionalKey(Schema.Array(TagVOSchema).annotate({ description: '' })),
  upload_date: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample upload_date'] }),
  ),
  uploaded_by: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample uploaded_by'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.file.FileVO' })

export type FileVO = Schema.Schema.Type<typeof FileVOSchema>

export const FileListResponseVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(FileVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.file.FileListResponseVO' })

export type FileListResponseVO = Schema.Schema.Type<typeof FileListResponseVOSchema>

export const FileResponseVOSchema = Schema.Struct({
  result: Schema.optionalKey(FileVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.file.FileResponseVO' })

export type FileResponseVO = Schema.Schema.Type<typeof FileResponseVOSchema>

export const TagRepoVOSchema = Schema.Struct({
  isSpec: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  tagId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  tagName: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample tagName'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.collaboration.vo.TagRepoVO' })

export type TagRepoVO = Schema.Schema.Type<typeof TagRepoVOSchema>

export const FileTagResponseVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(TagRepoVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.file.FileTagResponseVO' })

export type FileTagResponseVO = Schema.Schema.Type<typeof FileTagResponseVOSchema>

export const HTTPStatusSchema = Schema.Unknown.annotate({
  description: 'Java type: com.noosh.domain.constant.HTTPStatus',
})

export type HTTPStatus = Schema.Schema.Type<typeof HTTPStatusSchema>

export const HTTPStatusVOSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.core.vo.HTTPStatusVO' })

export type HTTPStatusVO = Schema.Schema.Type<typeof HTTPStatusVOSchema>

export const InvoiceItemSimpleVOSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  invoice_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_cost: Schema.optionalKey(BigDecimalSchema),
  item_quantity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_shipping: Schema.optionalKey(BigDecimalSchema),
  item_sub_total: Schema.optionalKey(BigDecimalSchema),
  item_tax: Schema.optionalKey(BigDecimalSchema),
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  transactional_item_cost: Schema.optionalKey(BigDecimalSchema),
  transactional_item_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_item_sub_total: Schema.optionalKey(BigDecimalSchema),
  transactional_item_tax: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemSimpleVO' })

export type InvoiceItemSimpleVO = Schema.Schema.Type<typeof InvoiceItemSimpleVOSchema>

export const InvoiceSimpleVOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  invoice_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  invoice_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample invoice_number'] }),
  ),
  invoice_to: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample invoice_to'] }),
  ),
  is_final: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  is_nonBillable: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  items: Schema.optionalKey(Schema.Array(InvoiceItemSimpleVOSchema).annotate({ description: '' })),
  order_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_reference'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_method'] }),
  ),
  prepared_by: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample prepared_by'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  sub_total: Schema.optionalKey(BigDecimalSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_sub_total: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceSimpleVO' })

export type InvoiceSimpleVO = Schema.Schema.Type<typeof InvoiceSimpleVOSchema>

export const InvoiceDetailListExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(InvoiceSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailListExpandVO' })

export type InvoiceDetailListExpandVO = Schema.Schema.Type<typeof InvoiceDetailListExpandVOSchema>

export const InvoiceItemDetailVOSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  invoice_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_cost: Schema.optionalKey(BigDecimalSchema),
  item_quantity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_shipping: Schema.optionalKey(BigDecimalSchema),
  item_sub_total: Schema.optionalKey(BigDecimalSchema),
  item_tax: Schema.optionalKey(BigDecimalSchema),
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  transactional_item_cost: Schema.optionalKey(BigDecimalSchema),
  transactional_item_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_item_sub_total: Schema.optionalKey(BigDecimalSchema),
  transactional_item_tax: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemDetailVO' })

export type InvoiceItemDetailVO = Schema.Schema.Type<typeof InvoiceItemDetailVOSchema>

export const InvoiceDetailVOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  invoice_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  invoice_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  invoice_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  invoice_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample invoice_number'] }),
  ),
  invoice_to: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample invoice_to'] }),
  ),
  is_final: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  is_nonBillable: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  items: Schema.optionalKey(Schema.Array(InvoiceItemDetailVOSchema).annotate({ description: '' })),
  order_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_reference'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  payment_method: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_method'] }),
  ),
  prepared_by: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample prepared_by'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  sub_total: Schema.optionalKey(BigDecimalSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_sub_total: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailVO' })

export type InvoiceDetailVO = Schema.Schema.Type<typeof InvoiceDetailVOSchema>

export const InvoiceExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(InvoiceDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceExpandVO' })

export type InvoiceExpandVO = Schema.Schema.Type<typeof InvoiceExpandVOSchema>

export const MapSchema = Schema.Unknown.annotate({ description: 'Java type: java.util.Map' })

export type Map = Schema.Schema.Type<typeof MapSchema>

export const MultiExchangeRateListVOSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.MultiExchangeRateListVO' })

export type MultiExchangeRateListVO = Schema.Schema.Type<typeof MultiExchangeRateListVOSchema>

export const MultiExchangeRatePersisitVOSchema = Schema.Struct({
  activate_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  buClientWorkgroupId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  rate: Schema.optionalKey(BigDecimalSchema),
  target: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample target'] }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersisitVO',
})

export type MultiExchangeRatePersisitVO = Schema.Schema.Type<
  typeof MultiExchangeRatePersisitVOSchema
>

export const MultiExchangeRatePersistListVOSchema = Schema.Struct({
  exchange_rates: Schema.optionalKey(
    Schema.Array(MultiExchangeRatePersisitVOSchema).annotate({ description: '' }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersistListVO',
})

export type MultiExchangeRatePersistListVO = Schema.Schema.Type<
  typeof MultiExchangeRatePersistListVOSchema
>

export const ObjectSchema = Schema.Unknown.annotate({ description: 'Java type: java.lang.Object' })

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const ObjectStateSimpleVOSchema = Schema.Struct({
  object_state_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  object_state_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample object_state_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ObjectStateSimpleVO' })

export type ObjectStateSimpleVO = Schema.Schema.Type<typeof ObjectStateSimpleVOSchema>

export const ObjectStateListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(ObjectStateSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ObjectStateListVO' })

export type ObjectStateListVO = Schema.Schema.Type<typeof ObjectStateListVOSchema>

export const UserVOSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.UserVO' })

export type UserVO = Schema.Schema.Type<typeof UserVOSchema>

export const OrderDetailBaseVOSchema = Schema.Struct({
  accepted_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  annulled_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  approved_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  awarded_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  budget_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample budget_type'] }),
  ),
  buyer: Schema.optionalKey(UserVOSchema),
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  classification: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample classification'] }),
  ),
  closed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  creator_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  last_activity_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  misc_cost: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  order_total: Schema.optionalKey(BigDecimalSchema),
  overs_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  parent_order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier: Schema.optionalKey(UserVOSchema),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_selection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample supplier_selection_reason'],
    }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_order_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  unders_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailBaseVO' })

export type OrderDetailBaseVO = Schema.Schema.Type<typeof OrderDetailBaseVOSchema>

export const SpecBaseVOSchema = Schema.Struct({
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecBaseVO' })

export type SpecBaseVO = Schema.Schema.Type<typeof SpecBaseVOSchema>

export const OrderItemSimpleVOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_price: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  spec: Schema.optionalKey(SpecBaseVOSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_item_price: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  transactional_unit_price: Schema.optionalKey(BigDecimalSchema),
  unit_description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample unit_description'] }),
  ),
  unit_price: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderItemSimpleVO' })

export type OrderItemSimpleVO = Schema.Schema.Type<typeof OrderItemSimpleVOSchema>

export const OrderDetailVOSchema = Schema.Struct({
  accepted_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  annulled_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  approved_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  awarded_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  budget_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample budget_type'] }),
  ),
  buyer: Schema.optionalKey(UserVOSchema),
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  change_orders: Schema.optionalKey(
    Schema.Array(OrderDetailBaseVOSchema).annotate({ description: '' }),
  ),
  classification: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample classification'] }),
  ),
  closed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  closing_change_orders: Schema.optionalKey(
    Schema.Array(OrderDetailBaseVOSchema).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  creator_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  last_activity_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  misc_cost: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_items: Schema.optionalKey(
    Schema.Array(OrderItemSimpleVOSchema).annotate({ description: '' }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  order_total: Schema.optionalKey(BigDecimalSchema),
  overs_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  parent_order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier: Schema.optionalKey(UserVOSchema),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_selection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample supplier_selection_reason'],
    }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  transactional_order_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  unders_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailVO' })

export type OrderDetailVO = Schema.Schema.Type<typeof OrderDetailVOSchema>

export const OrderDetailWithIndicatorVOSchema = Schema.Struct({
  accepted_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  annulled_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  approved_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  awarded_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  budget_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample budget_type'] }),
  ),
  buyer: Schema.optionalKey(UserVOSchema),
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  change_orders: Schema.optionalKey(
    Schema.Array(OrderDetailBaseVOSchema).annotate({ description: '' }),
  ),
  classification: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample classification'] }),
  ),
  closed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  closing_change_orders: Schema.optionalKey(
    Schema.Array(OrderDetailBaseVOSchema).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  creator_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  is_sell_order: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  last_activity_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  misc_cost: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_items: Schema.optionalKey(
    Schema.Array(OrderItemSimpleVOSchema).annotate({ description: '' }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  order_total: Schema.optionalKey(BigDecimalSchema),
  overs_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  parent_order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier: Schema.optionalKey(UserVOSchema),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_selection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample supplier_selection_reason'],
    }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  transactional_order_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  unders_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWithIndicatorVO' })

export type OrderDetailWithIndicatorVO = Schema.Schema.Type<typeof OrderDetailWithIndicatorVOSchema>

export const OrderDetailWorkgroupLevelVOSchema = Schema.Struct({
  accepted_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  annulled_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  approved_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  awarded_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  budget_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample budget_type'] }),
  ),
  buyer: Schema.optionalKey(UserVOSchema),
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  change_orders: Schema.optionalKey(
    Schema.Array(OrderDetailBaseVOSchema).annotate({ description: '' }),
  ),
  classification: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample classification'] }),
  ),
  closed_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  closing_change_orders: Schema.optionalKey(
    Schema.Array(OrderDetailBaseVOSchema).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  creator_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  item_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  last_activity_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  misc_cost: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_items: Schema.optionalKey(
    Schema.Array(OrderItemSimpleVOSchema).annotate({ description: '' }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  order_total: Schema.optionalKey(BigDecimalSchema),
  overs_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  parent_order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier: Schema.optionalKey(UserVOSchema),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_selection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample supplier_selection_reason'],
    }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  transactional_order_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  unders_percent: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWorkgroupLevelVO' })

export type OrderDetailWorkgroupLevelVO = Schema.Schema.Type<
  typeof OrderDetailWorkgroupLevelVOSchema
>

export const OrderExpandWorkgroupLevelVOSchema = Schema.Struct({
  result: Schema.optionalKey(OrderDetailWorkgroupLevelVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderExpandWorkgroupLevelVO' })

export type OrderExpandWorkgroupLevelVO = Schema.Schema.Type<
  typeof OrderExpandWorkgroupLevelVOSchema
>

export const OrderItemPersistVOSchema = Schema.Struct({
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  ex_tax_value_calculated: Schema.optionalKey(BigDecimalSchema),
  notes: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample notes'] }),
  ),
  per: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  price: Schema.optionalKey(BigDecimalSchema),
  quantity: Schema.optionalKey(BigDecimalSchema),
  shipping: Schema.optionalKey(BigDecimalSchema),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_reference_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  tax: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample tax'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.OrderItemPersistVO' })

export type OrderItemPersistVO = Schema.Schema.Type<typeof OrderItemPersistVOSchema>

export const OrderSimpleBaseVOSchema = Schema.Struct({
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleBaseVO' })

export type OrderSimpleBaseVO = Schema.Schema.Type<typeof OrderSimpleBaseVOSchema>

export const OrderSimpleVOSchema = Schema.Struct({
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  change_orders: Schema.optionalKey(
    Schema.Array(OrderSimpleBaseVOSchema).annotate({ description: '' }),
  ),
  closing_change_orders: Schema.optionalKey(
    Schema.Array(OrderSimpleBaseVOSchema).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleVO' })

export type OrderSimpleVO = Schema.Schema.Type<typeof OrderSimpleVOSchema>

export const OrderListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(OrderSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderListVO' })

export type OrderListVO = Schema.Schema.Type<typeof OrderListVOSchema>

export const OrderPOSchema = Schema.Struct({
  buyer_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  invoice_or_billing_recipient: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  order_items: Schema.optionalKey(
    Schema.Array(OrderItemPersistVOSchema).annotate({ description: '' }),
  ),
  other_selection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample other_selection_reason'],
    }),
  ),
  payment_method_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  payment_reference_no: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample payment_reference_no'],
    }),
  ),
  sellOrder: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_selection_reason_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  supplier_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  tax: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample tax'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample title'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.OrderPO' })

export type OrderPO = Schema.Schema.Type<typeof OrderPOSchema>

export const OrderUpdPersistVOSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({
      description: 'accept or reject',
      jsonSchemaExamples: ['sample action'],
    }),
  ),
  budget_type_field_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  order_completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  other_selection_reason: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample other_selection_reason'],
    }),
  ),
  overs_percent: Schema.optionalKey(BigDecimalSchema),
  payment_method_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  payment_reference_no: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample payment_reference_no'],
    }),
  ),
  reject_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reject_reason'] }),
  ),
  supplier_selection_reason_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  unders_percent: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderUpdPersistVO' })

export type OrderUpdPersistVO = Schema.Schema.Type<typeof OrderUpdPersistVOSchema>

export const OrderVOSchema = Schema.Struct({
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderVO' })

export type OrderVO = Schema.Schema.Type<typeof OrderVOSchema>

export const OrderWorkgroupLevelSimpleVOSchema = Schema.Struct({
  buyer_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  change_orders: Schema.optionalKey(
    Schema.Array(OrderSimpleBaseVOSchema).annotate({ description: '' }),
  ),
  closing_change_orders: Schema.optionalKey(
    Schema.Array(OrderSimpleBaseVOSchema).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
  last_changed: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  last_status_change: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  order_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  order_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_number'] }),
  ),
  order_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample order_title'] }),
  ),
  payment_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample payment_reference'] }),
  ),
  print_order_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  status_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_comments'] }),
  ),
  supplier_reference: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_reference'] }),
  ),
  supplier_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_grand_total_with_changes: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelSimpleVO' })

export type OrderWorkgroupLevelSimpleVO = Schema.Schema.Type<
  typeof OrderWorkgroupLevelSimpleVOSchema
>

export const OrderWorkgroupLevelListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(OrderWorkgroupLevelSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelListVO' })

export type OrderWorkgroupLevelListVO = Schema.Schema.Type<typeof OrderWorkgroupLevelListVOSchema>

export const PersonVOSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.PersonVO' })

export type PersonVO = Schema.Schema.Type<typeof PersonVOSchema>

export const ProductTypeVOSchema = Schema.Struct({
  label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample label'] }),
  ),
  product_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProductTypeVO' })

export type ProductTypeVO = Schema.Schema.Type<typeof ProductTypeVOSchema>

export const ProfileImageVOSchema = Schema.Struct({
  profileImgUrl: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample profileImgUrl'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProfileImageVO' })

export type ProfileImageVO = Schema.Schema.Type<typeof ProfileImageVOSchema>

export const ProjectCategorySimpleVOSchema = Schema.Struct({
  project_category_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_category_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample project_category_name'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectCategorySimpleVO' })

export type ProjectCategorySimpleVO = Schema.Schema.Type<typeof ProjectCategorySimpleVOSchema>

export const ProjectCategoryListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(ProjectCategorySimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectCategoryListVO' })

export type ProjectCategoryListVO = Schema.Schema.Type<typeof ProjectCategoryListVOSchema>

export const ProjectParentVOSchema = Schema.Struct({
  client_account: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_account'] }),
  ),
  client_user: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_user'] }),
  ),
  client_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  created_by: Schema.optionalKey(PersonVOSchema),
  project_create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  project_description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_description'] }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_number'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectParentVO' })

export type ProjectParentVO = Schema.Schema.Type<typeof ProjectParentVOSchema>

export const ProjectDetailVOSchema = Schema.Struct({
  category: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample category'] }),
  ),
  client_account: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_account'] }),
  ),
  client_user: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_user'] }),
  ),
  client_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  deactivation_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample deactivation_reason'] }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_hot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_spec_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  mod_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  owner_workgroup: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample owner_workgroup'] }),
  ),
  parent_project: Schema.optionalKey(ProjectParentVOSchema),
  project_create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  project_description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_description'] }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_number'] }),
  ),
  project_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_status'] }),
  ),
  team_owners: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample team_owners'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectDetailVO' })

export type ProjectDetailVO = Schema.Schema.Type<typeof ProjectDetailVOSchema>

export const ProjectExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(ProjectDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectExpandVO' })

export type ProjectExpandVO = Schema.Schema.Type<typeof ProjectExpandVOSchema>

export const UserFieldsSimpleVOSchema = Schema.Struct({
  is_required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample label'] }),
  ),
  ordinal_number: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  param_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample param_name'] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample type'] }),
  ),
  user_field_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.UserFieldsSimpleVO' })

export type UserFieldsSimpleVO = Schema.Schema.Type<typeof UserFieldsSimpleVOSchema>

export const ProjectHomeUserFieldsListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(UserFieldsSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectHomeUserFieldsListVO' })

export type ProjectHomeUserFieldsListVO = Schema.Schema.Type<
  typeof ProjectHomeUserFieldsListVOSchema
>

export const ProjectIdListVOSchema = Schema.Struct({
  childProjectIds: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectIdListVO' })

export type ProjectIdListVO = Schema.Schema.Type<typeof ProjectIdListVOSchema>

export const ProjectSimpleVOSchema = Schema.Struct({
  client_account: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_account'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_hot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_spec_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_number'] }),
  ),
  project_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_status'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectSimpleVO' })

export type ProjectSimpleVO = Schema.Schema.Type<typeof ProjectSimpleVOSchema>

export const ProjectListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(ProjectSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectListVO' })

export type ProjectListVO = Schema.Schema.Type<typeof ProjectListVOSchema>

export const ProjectPatchPOSchema = Schema.Struct({
  client_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  deactivation_reason_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_hot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  project_category_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_description'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_number'] }),
  ),
  project_status_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.ProjectPatchPO' })

export type ProjectPatchPO = Schema.Schema.Type<typeof ProjectPatchPOSchema>

export const ProjectPersistVOSchema = Schema.Struct({
  client_account: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_account'] }),
  ),
  client_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  deactivation_reason_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_hot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_paper_direct: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  project_category_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_description'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
  project_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_number'] }),
  ),
  project_owner_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_status_id: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: '', jsonSchemaExamples: ['1'] }),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectPersistVO' })

export type ProjectPersistVO = Schema.Schema.Type<typeof ProjectPersistVOSchema>

export const ProjectStatusSimpleVOSchema = Schema.Struct({
  project_status_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_status_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_status_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusSimpleVO' })

export type ProjectStatusSimpleVO = Schema.Schema.Type<typeof ProjectStatusSimpleVOSchema>

export const ProjectStatusListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(ProjectStatusSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusListVO' })

export type ProjectStatusListVO = Schema.Schema.Type<typeof ProjectStatusListVOSchema>

export const ProjectTimeCardVOSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  project_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample project_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectTimeCardVO' })

export type ProjectTimeCardVO = Schema.Schema.Type<typeof ProjectTimeCardVOSchema>

export const ProjectVOSchema = Schema.Struct({
  project_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ProjectVO' })

export type ProjectVO = Schema.Schema.Type<typeof ProjectVOSchema>

export const PropertyParamSimpleVOSchema = Schema.Struct({
  data_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample data_type'] }),
  ),
  param_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample param_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.PropertyParamSimpleVO' })

export type PropertyParamSimpleVO = Schema.Schema.Type<typeof PropertyParamSimpleVOSchema>

export const PropertyParamListVOSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(PropertyParamSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.PropertyParamListVO' })

export type PropertyParamListVO = Schema.Schema.Type<typeof PropertyParamListVOSchema>

export const PropertyPersistVOSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  paper_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.PropertyPersistVO' })

export type PropertyPersistVO = Schema.Schema.Type<typeof PropertyPersistVOSchema>

export const QuoteBaseVOSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quote_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample quote_title'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteBaseVO' })

export type QuoteBaseVO = Schema.Schema.Type<typeof QuoteBaseVOSchema>

export const QuotePriceSourceVOSchema = Schema.Unknown.annotate({
  description: 'Java type: com.noosh.nooshapi.vo.QuotePriceSourceVO',
})

export type QuotePriceSourceVO = Schema.Schema.Type<typeof QuotePriceSourceVOSchema>

export const QuotePriceDetailVOSchema = Schema.Struct({
  breakouts: Schema.optionalKey(Schema.Array(BreakoutVOSchema).annotate({ description: '' })),
  cost: Schema.optionalKey(BigDecimalSchema),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  fixed: Schema.optionalKey(BigDecimalSchema),
  is_chosen: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_included: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_quoted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  parent_price_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  price_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity: Schema.optionalKey(BigDecimalSchema),
  sell_price: Schema.optionalKey(BigDecimalSchema),
  shipping: Schema.optionalKey(BigDecimalSchema),
  source: Schema.optionalKey(QuotePriceSourceVOSchema),
  supplier: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier'] }),
  ),
  tax: Schema.optionalKey(BigDecimalSchema),
  total: Schema.optionalKey(BigDecimalSchema),
  transactional_cost: Schema.optionalKey(BigDecimalSchema),
  transactional_fixed: Schema.optionalKey(BigDecimalSchema),
  transactional_sell_price: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  transactional_total: Schema.optionalKey(BigDecimalSchema),
  transactional_variable: Schema.optionalKey(BigDecimalSchema),
  variable: Schema.optionalKey(BigDecimalSchema),
  variable_percent: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuotePriceDetailVO' })

export type QuotePriceDetailVO = Schema.Schema.Type<typeof QuotePriceDetailVOSchema>

export const QuoteItemDetailVOSchema = Schema.Struct({
  chosen_quantity: Schema.optionalKey(BigDecimalSchema),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  item_prices: Schema.optionalKey(
    Schema.Array(QuotePriceDetailVOSchema).annotate({ description: '' }),
  ),
  item_shipping_total: Schema.optionalKey(BigDecimalSchema),
  item_tax_total: Schema.optionalKey(BigDecimalSchema),
  item_total: Schema.optionalKey(BigDecimalSchema),
  reason_for_quote_selection: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample reason_for_quote_selection'],
    }),
  ),
  show_cost_prices_and_markup: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  spec: Schema.optionalKey(SpecBaseVOSchema),
  transactional_item_shipping_total: Schema.optionalKey(BigDecimalSchema),
  transactional_item_tax_total: Schema.optionalKey(BigDecimalSchema),
  transactional_item_total: Schema.optionalKey(BigDecimalSchema),
  vat_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample vat_code'] }),
  ),
  vat_rate: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteItemDetailVO' })

export type QuoteItemDetailVO = Schema.Schema.Type<typeof QuoteItemDetailVOSchema>

export const QuoteDetailVOSchema = Schema.Struct({
  client: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client'] }),
  ),
  client_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  creator_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  is_show_supplier_information: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_update_by_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  proposed_order_completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  quote_expiration_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quote_items: Schema.optionalKey(
    Schema.Array(QuoteItemDetailVOSchema).annotate({ description: '' }),
  ),
  quote_items_total: Schema.optionalKey(BigDecimalSchema),
  quote_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample quote_title'] }),
  ),
  shipping: Schema.optionalKey(BigDecimalSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  tax: Schema.optionalKey(BigDecimalSchema),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
  transactional_quote_items_total: Schema.optionalKey(BigDecimalSchema),
  transactional_shipping: Schema.optionalKey(BigDecimalSchema),
  transactional_tax: Schema.optionalKey(BigDecimalSchema),
  vat_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample vat_code'] }),
  ),
  vat_rate: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteDetailVO' })

export type QuoteDetailVO = Schema.Schema.Type<typeof QuoteDetailVOSchema>

export const QuoteExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(QuoteDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteExpandVO' })

export type QuoteExpandVO = Schema.Schema.Type<typeof QuoteExpandVOSchema>

export const RfqBaseVOSchema = Schema.Struct({
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  rfq_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfq_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfq_title'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqBaseVO' })

export type RfqBaseVO = Schema.Schema.Type<typeof RfqBaseVOSchema>

export const QuoteSimpleVOSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quote_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample quote_title'] }),
  ),
  rfq: Schema.optionalKey(RfqBaseVOSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteSimpleVO' })

export type QuoteSimpleVO = Schema.Schema.Type<typeof QuoteSimpleVOSchema>

export const QuoteListVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(QuoteSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteListVO' })

export type QuoteListVO = Schema.Schema.Type<typeof QuoteListVOSchema>

export const QuoteOfWgLevelSimpleVOSchema = Schema.Struct({
  currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample currency'] }),
  ),
  grand_total: Schema.optionalKey(BigDecimalSchema),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quote_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample quote_title'] }),
  ),
  rfq: Schema.optionalKey(RfqBaseVOSchema),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  transactional_currency: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample transactional_currency'],
    }),
  ),
  transactional_grand_total: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.QuoteOfWgLevelSimpleVO' })

export type QuoteOfWgLevelSimpleVO = Schema.Schema.Type<typeof QuoteOfWgLevelSimpleVOSchema>

export const QuotePutPersistVOSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample action'] }),
  ),
  po_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample po_number'] }),
  ),
  quote_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  state_change_comments: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample state_change_comments'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.QuotePutPersistVO' })

export type QuotePutPersistVO = Schema.Schema.Type<typeof QuotePutPersistVOSchema>

export const RfeItemOptionVOSchema = Schema.Struct({
  item_option_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity: Schema.optionalKey(BigDecimalSchema),
  quantity_index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeItemOptionVO' })

export type RfeItemOptionVO = Schema.Schema.Type<typeof RfeItemOptionVOSchema>

export const RfeItemSimpleEXTVOSchema = Schema.Struct({
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfe_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfe_item_options: Schema.optionalKey(
    Schema.Array(RfeItemOptionVOSchema).annotate({ description: '' }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleEXTVO' })

export type RfeItemSimpleEXTVO = Schema.Schema.Type<typeof RfeItemSimpleEXTVOSchema>

export const RfeSuEstimateSimpleVOSchema = Schema.Struct({
  supplier_estimates: Schema.optionalKey(
    Schema.Array(EstimateSimpleVOSchema).annotate({ description: '' }),
  ),
  workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeSuEstimateSimpleVO' })

export type RfeSuEstimateSimpleVO = Schema.Schema.Type<typeof RfeSuEstimateSimpleVOSchema>

export const RfeDetailsVOSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  details: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample details'] }),
  ),
  estimate_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  estimators: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['sample estimators'] })).annotate({
      description: '',
    }),
  ),
  itemized_tax_and_shipping: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  proposed_order_completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  requestor: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample requestor'] }),
  ),
  rfe_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfe_items: Schema.optionalKey(
    Schema.Array(RfeItemSimpleEXTVOSchema).annotate({ description: '' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  submitted_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  supplier_estimates: Schema.optionalKey(
    Schema.Array(RfeSuEstimateSimpleVOSchema).annotate({ description: '' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample title'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeDetailsVO' })

export type RfeDetailsVO = Schema.Schema.Type<typeof RfeDetailsVOSchema>

export const RfeExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(RfeDetailsVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeExpandVO' })

export type RfeExpandVO = Schema.Schema.Type<typeof RfeExpandVOSchema>

export const RfeItemSimpleVOSchema = Schema.Struct({
  rfe_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleVO' })

export type RfeItemSimpleVO = Schema.Schema.Type<typeof RfeItemSimpleVOSchema>

export const RfeSimpleVOSchema = Schema.Struct({
  estimate_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  rfe_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfe_items: Schema.optionalKey(Schema.Array(RfeItemSimpleVOSchema).annotate({ description: '' })),
  rfe_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfe_title'] }),
  ),
  supplier_estimates: Schema.optionalKey(
    Schema.Array(RfeSuEstimateSimpleVOSchema).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeSimpleVO' })

export type RfeSimpleVO = Schema.Schema.Type<typeof RfeSimpleVOSchema>

export const RfeListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(RfeSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfeListVO' })

export type RfeListVO = Schema.Schema.Type<typeof RfeListVOSchema>

export const RfeSpecPOSchema = Schema.Struct({
  quantity_1: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfeSpecPO' })

export type RfeSpecPO = Schema.Schema.Type<typeof RfeSpecPOSchema>

export const RfePOSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  details: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample details'] }),
  ),
  estimate_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  proposed_order_completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  rfe_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfe_number'] }),
  ),
  rfe_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfe_title'] }),
  ),
  specs: Schema.optionalKey(Schema.Array(RfeSpecPOSchema).annotate({ description: '' })),
  supplier_user_ids: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ jsonSchemaExamples: ['1'] }),
    ).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfePO' })

export type RfePO = Schema.Schema.Type<typeof RfePOSchema>

export const RfqItemBaseVOSchema = Schema.Struct({
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfq_item_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec: Schema.optionalKey(ErgoSpecSimpleVOSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqItemBaseVO' })

export type RfqItemBaseVO = Schema.Schema.Type<typeof RfqItemBaseVOSchema>

export const RfqDetailsVOSchema = Schema.Struct({
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  proposed_completion_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  quote_due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  quotes: Schema.optionalKey(Schema.Array(QuoteBaseVOSchema).annotate({ description: '' })),
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  recipient_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample recipient_name'] }),
  ),
  requestor_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample requestor_name'] }),
  ),
  rfq_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfq_items: Schema.optionalKey(Schema.Array(RfqItemBaseVOSchema).annotate({ description: '' })),
  rfq_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfq_title'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqDetailsVO' })

export type RfqDetailsVO = Schema.Schema.Type<typeof RfqDetailsVOSchema>

export const RfqExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(RfqDetailsVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqExpandVO' })

export type RfqExpandVO = Schema.Schema.Type<typeof RfqExpandVOSchema>

export const RfqSimpleVOSchema = Schema.Struct({
  quotes: Schema.optionalKey(Schema.Array(QuoteBaseVOSchema).annotate({ description: '' })),
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  rfq_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  rfq_title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample rfq_title'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqSimpleVO' })

export type RfqSimpleVO = Schema.Schema.Type<typeof RfqSimpleVOSchema>

export const RfqListVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(RfqSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqListVO' })

export type RfqListVO = Schema.Schema.Type<typeof RfqListVOSchema>

export const RfqVOSchema = Schema.Struct({
  rfq_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RfqVO' })

export type RfqVO = Schema.Schema.Type<typeof RfqVOSchema>

export const RoleSimpleVOSchema = Schema.Struct({
  role_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  role_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample role_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RoleSimpleVO' })

export type RoleSimpleVO = Schema.Schema.Type<typeof RoleSimpleVOSchema>

export const RoleListVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(RoleSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.RoleListVO' })

export type RoleListVO = Schema.Schema.Type<typeof RoleListVOSchema>

export const ShipmentRequestBaseVOSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample city'] }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample company_name'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country'] }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country_code'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  description_or_title: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample description_or_title'],
    }),
  ),
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  is_use_spec_packaging: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  line_1: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample line_1'] }),
  ),
  line_2: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample line_2'] }),
  ),
  line_3: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample line_3'] }),
  ),
  location_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
  ),
  postal: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample postal'] }),
  ),
  proof_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample proof_type'] }),
  ),
  qty_received: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_requested: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_shipped: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  received_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample received_comments'] }),
  ),
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  requested_shipping_carrier: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample requested_shipping_carrier'],
    }),
  ),
  requested_shipping_method: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample requested_shipping_method'],
    }),
  ),
  shipped_comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample shipped_comments'] }),
  ),
  shipped_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  shipped_in_units: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipped_in_uofm: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample shipped_in_uofm'] }),
  ),
  shipped_shipping_carrier: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample shipped_shipping_carrier'],
    }),
  ),
  shipped_shipping_method: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample shipped_shipping_method'],
    }),
  ),
  shipping_cost: Schema.optionalKey(BigDecimalSchema),
  shipping_instruction: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample shipping_instruction'],
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample state'] }),
  ),
  tax: Schema.optionalKey(BigDecimalSchema),
  tracking_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample tracking_number'] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample type'] }),
  ),
  weight: Schema.optionalKey(BigDecimalSchema),
  weight_uofm: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample weight_uofm'] }),
  ),
  work_phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample work_phone_number'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentRequestBaseVO' })

export type ShipmentRequestBaseVO = Schema.Schema.Type<typeof ShipmentRequestBaseVOSchema>

export const ShipmentDetailVOSchema = Schema.Struct({
  locations: Schema.optionalKey(
    Schema.Array(ShipmentRequestBaseVOSchema).annotate({ description: '' }),
  ),
  locations_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_received: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_requested: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_shipped: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  shipment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipment_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample shipment_status'] }),
  ),
  shipped_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  spec: Schema.optionalKey(SpecBaseVOSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentDetailVO' })

export type ShipmentDetailVO = Schema.Schema.Type<typeof ShipmentDetailVOSchema>

export const ShipmentExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(ShipmentDetailVOSchema),
  resut: Schema.optionalKey(ShipmentDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentExpandVO' })

export type ShipmentExpandVO = Schema.Schema.Type<typeof ShipmentExpandVOSchema>

export const ShipmentSimpleVOSchema = Schema.Struct({
  locations_count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_received: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_requested: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_shipped: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  shipment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipment_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample shipment_status'] }),
  ),
  shipped_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  spec: Schema.optionalKey(SpecBaseVOSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentSimpleVO' })

export type ShipmentSimpleVO = Schema.Schema.Type<typeof ShipmentSimpleVOSchema>

export const ShipmentListVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(ShipmentSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentListVO' })

export type ShipmentListVO = Schema.Schema.Type<typeof ShipmentListVOSchema>

export const ShipmentLocationPersistVOSchema = Schema.Struct({
  due_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  qty_received: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_requested: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  qty_shipped: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  received_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  shipped_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  shipping_cost: Schema.optionalKey(BigDecimalSchema),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample type'] }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPersistVO',
})

export type ShipmentLocationPersistVO = Schema.Schema.Type<typeof ShipmentLocationPersistVOSchema>

export const ShipmentLocationPostPersistVOSchema = Schema.Struct({
  address_line1: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line1'] }),
  ),
  address_line2: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line2'] }),
  ),
  address_line3: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line3'] }),
  ),
  batch_label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample batch_label'] }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample city'] }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample company_name'] }),
  ),
  country_iso_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country_iso_code'] }),
  ),
  delivery_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  description_or_title: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample description_or_title'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  inner_carton_label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample inner_carton_label'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
  ),
  outer_carton_label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample outer_carton_label'] }),
  ),
  pallet_lablel: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample pallet_lablel'] }),
  ),
  poof_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample poof_type'] }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample postal_code'] }),
  ),
  request_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample request_type'] }),
  ),
  requested_quantity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipment_custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  shipment_request_custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  shipping_carrier: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample shipping_carrier'] }),
  ),
  shipping_instruction: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample shipping_instruction'],
    }),
  ),
  shpping_method: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample shpping_method'] }),
  ),
  spec_ids: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_ids'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample state'] }),
  ),
  work_phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample work_phone_number'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPostPersistVO',
})

export type ShipmentLocationPostPersistVO = Schema.Schema.Type<
  typeof ShipmentLocationPostPersistVOSchema
>

export const ShipmentLocationsPOSTVOSchema = Schema.Struct({
  location_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  shipment_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTVO' })

export type ShipmentLocationsPOSTVO = Schema.Schema.Type<typeof ShipmentLocationsPOSTVOSchema>

export const ShipmentLocationsPOSTResultVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(ShipmentLocationsPOSTVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTResultVO' })

export type ShipmentLocationsPOSTResultVO = Schema.Schema.Type<
  typeof ShipmentLocationsPOSTResultVOSchema
>

export const SpecHTTPStatusVOSchema = Schema.Struct({
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecHTTPStatusVO' })

export type SpecHTTPStatusVO = Schema.Schema.Type<typeof SpecHTTPStatusVOSchema>

export const UofmSimpleVOSchema = Schema.Struct({
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  uofm_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  uofm_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample uofm_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.UofmSimpleVO' })

export type UofmSimpleVO = Schema.Schema.Type<typeof UofmSimpleVOSchema>

type SpecSimpleVOType = {
  client_status?: string
  create_date?: string
  created_by?: Schema.Schema.Type<typeof PersonVOSchema>
  job_id?: number
  last_updated?: string
  reference_number?: string
  spec_id?: number
  spec_name?: string
  spec_options_complete?: readonly SpecSimpleVOType[]
  supplier_status?: string
  uofms?: readonly Schema.Schema.Type<typeof UofmSimpleVOSchema>[]
  user_state?: string
}

export const SpecSimpleVOSchema: Schema.Codec<SpecSimpleVOType, unknown> = Schema.Struct({
  client_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_status'] }),
  ),
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  created_by: Schema.optionalKey(PersonVOSchema),
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  spec_options_complete: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => SpecSimpleVOSchema)).annotate({ description: '' }),
  ),
  supplier_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_status'] }),
  ),
  uofms: Schema.optionalKey(Schema.Array(UofmSimpleVOSchema).annotate({ description: '' })),
  user_state: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample user_state'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecSimpleVO' })

export type SpecSimpleVO = Schema.Schema.Type<typeof SpecSimpleVOSchema>

export const SpecListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(SpecSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecListVO' })

export type SpecListVO = Schema.Schema.Type<typeof SpecListVOSchema>

export const SpecVersionPersistVOSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  qty: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecVersionPersistVO' })

export type SpecVersionPersistVO = Schema.Schema.Type<typeof SpecVersionPersistVOSchema>

export const SpecPersistVOSchema = Schema.Struct({
  jsonBody: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  product_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_1: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  spec_template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(SpecVersionPersistVOSchema).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecPersistVO' })

export type SpecPersistVO = Schema.Schema.Type<typeof SpecPersistVOSchema>

export const SpecSimplestVOSchema = Schema.Struct({
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecSimplestVO' })

export type SpecSimplestVO = Schema.Schema.Type<typeof SpecSimplestVOSchema>

export const SpecTypeVOSchema = Schema.Struct({
  spec_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_type_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_type_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecTypeVO' })

export type SpecTypeVO = Schema.Schema.Type<typeof SpecTypeVOSchema>

export const SpecTemplateDetailVOSchema = Schema.Struct({
  created_by: Schema.optionalKey(PersonVOSchema),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_externally_published: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample product_type'] }),
  ),
  product_type_info: Schema.optionalKey(ProductTypeVOSchema),
  spec_template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_template_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_template_name'] }),
  ),
  spec_type: Schema.optionalKey(SpecTypeVOSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateDetailVO' })

export type SpecTemplateDetailVO = Schema.Schema.Type<typeof SpecTemplateDetailVOSchema>

export const SpecTemplateExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(SpecTemplateDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateExpandVO' })

export type SpecTemplateExpandVO = Schema.Schema.Type<typeof SpecTemplateExpandVOSchema>

export const SpecTemplateSimpleVOSchema = Schema.Struct({
  created_by: Schema.optionalKey(PersonVOSchema),
  created_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_externally_published: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  spec_template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_template_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_template_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateSimpleVO' })

export type SpecTemplateSimpleVO = Schema.Schema.Type<typeof SpecTemplateSimpleVOSchema>

export const SpecTemplateListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(SpecTemplateSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateListVO' })

export type SpecTemplateListVO = Schema.Schema.Type<typeof SpecTemplateListVOSchema>

export const SpecTypeFieldsVOSchema = Schema.Unknown.annotate({
  description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsVO',
})

export type SpecTypeFieldsVO = Schema.Schema.Type<typeof SpecTypeFieldsVOSchema>

export const SpecTypeFieldsListVOSchema = Schema.Struct({
  result: Schema.optionalKey(SpecTypeFieldsVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsListVO' })

export type SpecTypeFieldsListVO = Schema.Schema.Type<typeof SpecTypeFieldsListVOSchema>

export const SpecTypePersistVOSchema = Schema.Struct({
  prdType_labels: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: ['sample prdType_labels'] }),
    ).annotate({ description: '' }),
  ),
  spec_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecTypePersistVO' })

export type SpecTypePersistVO = Schema.Schema.Type<typeof SpecTypePersistVOSchema>

export const SpecUpdatePersistVOSchema = Schema.Struct({
  inks_and_paper: Schema.optionalKey(
    Schema.Array(PropertyPersistVOSchema).annotate({ description: '' }),
  ),
  product_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_1: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecUpdatePersistVO' })

export type SpecUpdatePersistVO = Schema.Schema.Type<typeof SpecUpdatePersistVOSchema>

export const SpecVOSchema = Schema.Struct({
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SpecVO' })

export type SpecVO = Schema.Schema.Type<typeof SpecVOSchema>

export const SupplierWorkgroupBasicVOSchema = Schema.Struct({
  bu_supplier_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  bu_supplier_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample bu_supplier_workgroup_name'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupBasicVO' })

export type SupplierWorkgroupBasicVO = Schema.Schema.Type<typeof SupplierWorkgroupBasicVOSchema>

export const SupplierWorkgroupDetailVOSchema = Schema.Struct({
  additional_workgroups_contain_same_supplier: Schema.optionalKey(
    Schema.Array(SupplierWorkgroupBasicVOSchema).annotate({ description: '' }),
  ),
  bu_supplier_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  bu_supplier_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample bu_supplier_workgroup_name'],
    }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample client_workgroup_name'],
    }),
  ),
  is_approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  supplier_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_code'] }),
  ),
  supplier_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  supplier_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample supplier_workgroup_name'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupDetailVO' })

export type SupplierWorkgroupDetailVO = Schema.Schema.Type<typeof SupplierWorkgroupDetailVOSchema>

export const SupplierWorkgroupExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(SupplierWorkgroupDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupExpandVO' })

export type SupplierWorkgroupExpandVO = Schema.Schema.Type<typeof SupplierWorkgroupExpandVOSchema>

export const SupplierWorkgroupSimpleVOSchema = Schema.Struct({
  bu_supplier_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  bu_supplier_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample bu_supplier_workgroup_name'],
    }),
  ),
  client_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  client_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample client_workgroup_name'],
    }),
  ),
  is_approved: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  supplier_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_code'] }),
  ),
  supplier_workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  supplier_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample supplier_workgroup_name'],
    }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupSimpleVO' })

export type SupplierWorkgroupSimpleVO = Schema.Schema.Type<typeof SupplierWorkgroupSimpleVOSchema>

export const SupplierWorkgroupListVOSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(SupplierWorkgroupSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupListVO' })

export type SupplierWorkgroupListVO = Schema.Schema.Type<typeof SupplierWorkgroupListVOSchema>

export const TaskCreatedVOSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.ne.TaskCreatedVO' })

export type TaskCreatedVO = Schema.Schema.Type<typeof TaskCreatedVOSchema>

export const TaskDetailVOSchema = Schema.Struct({
  actual_duration: Schema.optionalKey(BigDecimalSchema),
  actual_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  actual_hours: Schema.optionalKey(BigDecimalSchema),
  actual_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  assign_to: Schema.optionalKey(PersonVOSchema),
  baseline_duration: Schema.optionalKey(BigDecimalSchema),
  baseline_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  baseline_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  creator_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample creator_workgroup_name'],
    }),
  ),
  current_duration: Schema.optionalKey(BigDecimalSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  is_milestone: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_by: Schema.optionalKey(PersonVOSchema),
  mod_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  percent_complete: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  plan_duration: Schema.optionalKey(BigDecimalSchema),
  plan_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  plan_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample priority'] }),
  ),
  requested_by: Schema.optionalKey(PersonVOSchema),
  schedule_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample schedule_code'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_name'] }),
  ),
  task_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_type'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskDetailVO' })

export type TaskDetailVO = Schema.Schema.Type<typeof TaskDetailVOSchema>

export const TaskDetailWorkgroupLevelVOSchema = Schema.Struct({
  actual_duration: Schema.optionalKey(BigDecimalSchema),
  actual_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  actual_hours: Schema.optionalKey(BigDecimalSchema),
  actual_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  assign_to: Schema.optionalKey(PersonVOSchema),
  baseline_duration: Schema.optionalKey(BigDecimalSchema),
  baseline_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  baseline_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  creator_workgroup_name: Schema.optionalKey(
    Schema.String.annotate({
      description: '',
      jsonSchemaExamples: ['sample creator_workgroup_name'],
    }),
  ),
  current_duration: Schema.optionalKey(BigDecimalSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  is_milestone: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_by: Schema.optionalKey(PersonVOSchema),
  mod_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  percent_complete: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  plan_duration: Schema.optionalKey(BigDecimalSchema),
  plan_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  plan_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample priority'] }),
  ),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  requested_by: Schema.optionalKey(PersonVOSchema),
  schedule_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample schedule_code'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_name'] }),
  ),
  task_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_type'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskDetailWorkgroupLevelVO' })

export type TaskDetailWorkgroupLevelVO = Schema.Schema.Type<typeof TaskDetailWorkgroupLevelVOSchema>

export const TaskExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(TaskDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskExpandVO' })

export type TaskExpandVO = Schema.Schema.Type<typeof TaskExpandVOSchema>

export const TaskExpandWorkgroupLevelVOSchema = Schema.Struct({
  result: Schema.optionalKey(TaskDetailWorkgroupLevelVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskExpandWorkgroupLevelVO' })

export type TaskExpandWorkgroupLevelVO = Schema.Schema.Type<typeof TaskExpandWorkgroupLevelVOSchema>

export const TaskSimpleVOSchema = Schema.Struct({
  actual_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  actual_hours: Schema.optionalKey(BigDecimalSchema),
  actual_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  assign_to: Schema.optionalKey(PersonVOSchema),
  baseline_duration: Schema.optionalKey(BigDecimalSchema),
  baseline_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  baseline_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  current_duration: Schema.optionalKey(BigDecimalSchema),
  is_milestone: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  mod_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  plan_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  plan_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample priority'] }),
  ),
  schedule_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample schedule_code'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_name'] }),
  ),
  task_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_type'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskSimpleVO' })

export type TaskSimpleVO = Schema.Schema.Type<typeof TaskSimpleVOSchema>

export const TaskListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TaskSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskListVO' })

export type TaskListVO = Schema.Schema.Type<typeof TaskListVOSchema>

export const TaskPersistVOSchema = Schema.Struct({
  actual_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  actual_duration_hour: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  actual_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  actual_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  assign_to_user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  comments: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample comments'] }),
  ),
  contributors: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample contributors'] }),
  ),
  custom_status_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample name'] }),
  ),
  percentage_complete: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  priority: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  revised_duration: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  revised_duration_hour: Schema.optionalKey(
    Schema.Number.annotate({ description: '', jsonSchemaExamples: ['1.1'] }),
  ),
  revised_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  revised_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  status_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.TaskPersistVO' })

export type TaskPersistVO = Schema.Schema.Type<typeof TaskPersistVOSchema>

export const TaskPriorityVOSchema = Schema.Struct({
  task_priority_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_priority_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_priority_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityVO' })

export type TaskPriorityVO = Schema.Schema.Type<typeof TaskPriorityVOSchema>

export const TaskPriorityListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TaskPriorityVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityListVO' })

export type TaskPriorityListVO = Schema.Schema.Type<typeof TaskPriorityListVOSchema>

export const TaskStatusVOSchema = Schema.Struct({
  task_status_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_status_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_status_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskStatusVO' })

export type TaskStatusVO = Schema.Schema.Type<typeof TaskStatusVOSchema>

export const TaskStatusListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TaskStatusVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskStatusListVO' })

export type TaskStatusListVO = Schema.Schema.Type<typeof TaskStatusListVOSchema>

export const TaskTimeCardVOSchema = Schema.Struct({
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskTimeCardVO' })

export type TaskTimeCardVO = Schema.Schema.Type<typeof TaskTimeCardVOSchema>

export const TaskTypeSimpleVOSchema = Schema.Struct({
  task_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_type'] }),
  ),
  task_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskTypeSimpleVO' })

export type TaskTypeSimpleVO = Schema.Schema.Type<typeof TaskTypeSimpleVOSchema>

export const TaskTypeListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TaskTypeSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskTypeListVO' })

export type TaskTypeListVO = Schema.Schema.Type<typeof TaskTypeListVOSchema>

export const TaskWorkgroupLevelSimpleVOSchema = Schema.Struct({
  actual_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  actual_hours: Schema.optionalKey(BigDecimalSchema),
  actual_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  assign_to: Schema.optionalKey(PersonVOSchema),
  baseline_duration: Schema.optionalKey(BigDecimalSchema),
  baseline_end_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  baseline_start_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  current_duration: Schema.optionalKey(BigDecimalSchema),
  is_milestone: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  mod_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  plan_end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  plan_start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  priority: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample priority'] }),
  ),
  project: Schema.optionalKey(ProjectBaseVOSchema),
  schedule_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample schedule_code'] }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status'] }),
  ),
  task_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  task_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_name'] }),
  ),
  task_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_type'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelSimpleVO' })

export type TaskWorkgroupLevelSimpleVO = Schema.Schema.Type<typeof TaskWorkgroupLevelSimpleVOSchema>

export const TaskWorkgroupLevelListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(TaskWorkgroupLevelSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelListVO' })

export type TaskWorkgroupLevelListVO = Schema.Schema.Type<typeof TaskWorkgroupLevelListVOSchema>

export const TeamMemberBaseInfVOSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
  teammember_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamMemberBaseInfVO' })

export type TeamMemberBaseInfVO = Schema.Schema.Type<typeof TeamMemberBaseInfVOSchema>

export const TeamMemberSimpleVOSchema = Schema.Struct({
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample company_name'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample name'] }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample phone'] }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample role'] }),
  ),
  teammember_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamMemberSimpleVO' })

export type TeamMemberSimpleVO = Schema.Schema.Type<typeof TeamMemberSimpleVOSchema>

export const TeamMemberListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TeamMemberSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamMemberListVO' })

export type TeamMemberListVO = Schema.Schema.Type<typeof TeamMemberListVOSchema>

export const TeamMemberPOSchema = Schema.Struct({
  role_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  team_template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.TeamMemberPO' })

export type TeamMemberPO = Schema.Schema.Type<typeof TeamMemberPOSchema>

export const UserPersonVOSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.UserPersonVO' })

export type UserPersonVO = Schema.Schema.Type<typeof UserPersonVOSchema>

export const TeamTemplateItemVOSchema = Schema.Struct({
  role: Schema.optionalKey(RoleSimpleVOSchema),
  user: Schema.optionalKey(UserPersonVOSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateItemVO' })

export type TeamTemplateItemVO = Schema.Schema.Type<typeof TeamTemplateItemVOSchema>

export const TeamTemplateDetailVOSchema = Schema.Struct({
  team_teample_item: Schema.optionalKey(
    Schema.Array(TeamTemplateItemVOSchema).annotate({ description: '' }),
  ),
  team_template_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  team_template_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample team_template_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateDetailVO' })

export type TeamTemplateDetailVO = Schema.Schema.Type<typeof TeamTemplateDetailVOSchema>

export const TeamTemplateExpandVOSchema = Schema.Struct({
  results: Schema.optionalKey(TeamTemplateDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateExpandVO' })

export type TeamTemplateExpandVO = Schema.Schema.Type<typeof TeamTemplateExpandVOSchema>

export const TeamTemplateListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(TeamTemplateSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateListVO' })

export type TeamTemplateListVO = Schema.Schema.Type<typeof TeamTemplateListVOSchema>

export const TimeCardLineVOSchema = Schema.Struct({
  activity_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample activity_name'] }),
  ),
  day1_hours_spent: Schema.optionalKey(BigDecimalSchema),
  day2_hours_spent: Schema.optionalKey(BigDecimalSchema),
  day3_hours_spent: Schema.optionalKey(BigDecimalSchema),
  day4_hours_spent: Schema.optionalKey(BigDecimalSchema),
  day5_hours_spent: Schema.optionalKey(BigDecimalSchema),
  day6_hours_spent: Schema.optionalKey(BigDecimalSchema),
  day7_hours_spent: Schema.optionalKey(BigDecimalSchema),
  project: Schema.optionalKey(ProjectTimeCardVOSchema),
  task: Schema.optionalKey(TaskTimeCardVOSchema),
  time_card_line_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  total_hours_spent: Schema.optionalKey(BigDecimalSchema),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardLineVO' })

export type TimeCardLineVO = Schema.Schema.Type<typeof TimeCardLineVOSchema>

export const TimeCardDetailVOSchema = Schema.Struct({
  billable_hours: Schema.optionalKey(BigDecimalSchema),
  is_submit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  no_of_workdays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  nonbillable_hours: Schema.optionalKey(BigDecimalSchema),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  time_card_line: Schema.optionalKey(
    Schema.Array(TimeCardLineVOSchema).annotate({ description: '' }),
  ),
  timecard_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  total_hours: Schema.optionalKey(BigDecimalSchema),
  week_beginning: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardDetailVO' })

export type TimeCardDetailVO = Schema.Schema.Type<typeof TimeCardDetailVOSchema>

export const TimeCardSimpleVOSchema = Schema.Struct({
  is_submit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  no_of_workdays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  timecard_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  total_hours: Schema.optionalKey(BigDecimalSchema),
  week_beginning: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardSimpleVO' })

export type TimeCardSimpleVO = Schema.Schema.Type<typeof TimeCardSimpleVOSchema>

export const TimeCardListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(TimeCardSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardListVO' })

export type TimeCardListVO = Schema.Schema.Type<typeof TimeCardListVOSchema>

export const TimeCardReceivedDetailVOSchema = Schema.Struct({
  billable_hours: Schema.optionalKey(BigDecimalSchema),
  is_submit: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  last_updated_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  no_of_workdays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  nonbillable_hours: Schema.optionalKey(BigDecimalSchema),
  owner: Schema.optionalKey(PersonVOSchema),
  submit_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  time_card_line: Schema.optionalKey(
    Schema.Array(TimeCardLineVOSchema).annotate({ description: '' }),
  ),
  timecard_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  total_hours: Schema.optionalKey(BigDecimalSchema),
  week_beginning: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardReceivedDetailVO' })

export type TimeCardReceivedDetailVO = Schema.Schema.Type<typeof TimeCardReceivedDetailVOSchema>

export const UserDetailsVOSchema = Schema.Struct({
  address: Schema.optionalKey(MapSchema),
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample company_name'] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  fax_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample fax_number'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample locale'] }),
  ),
  middle_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample middle_name'] }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample organization'] }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample phone_number'] }),
  ),
  time_zone: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample time_zone'] }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample title'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.UserDetailsVO' })

export type UserDetailsVO = Schema.Schema.Type<typeof UserDetailsVOSchema>

export const UserDetailsExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(UserDetailsVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.UserDetailsExpandVO' })

export type UserDetailsExpandVO = Schema.Schema.Type<typeof UserDetailsExpandVOSchema>

export const V1x1SpecPamAndAttPOSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  attribute_value: Schema.optionalKey(ObjectSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample label'] }),
  ),
  param_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  param_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample param_name'] }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1SpecPamAndAttPO',
})

export type V1x1SpecPamAndAttPO = Schema.Schema.Type<typeof V1x1SpecPamAndAttPOSchema>

export const V1x1ProperyPOSchema = Schema.Struct({
  property_attributes: Schema.optionalKey(
    Schema.Array(V1x1SpecPamAndAttPOSchema).annotate({ description: '' }),
  ),
  property_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  property_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample property_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1ProperyPO' })

export type V1x1ProperyPO = Schema.Schema.Type<typeof V1x1ProperyPOSchema>

export const V1X1SpecUpdatingPOSchema = Schema.Struct({
  first_level_custom_fields: Schema.optionalKey(V1x1ProperyPOSchema),
  header_custom_fields: Schema.optionalKey(V1x1ProperyPOSchema),
  product_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_1: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  second_level_custom_fields: Schema.optionalKey(
    Schema.Array(V1x1ProperyPOSchema).annotate({ description: '' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  spec_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  versions: Schema.optionalKey(
    Schema.Array(SpecVersionPersistVOSchema).annotate({ description: '' }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1X1SpecUpdatingPO',
})

export type V1X1SpecUpdatingPO = Schema.Schema.Type<typeof V1X1SpecUpdatingPOSchema>

export const V1x1InvitedTeamMemberVOSchema = Schema.Struct({
  role: Schema.optionalKey(RoleSimpleVOSchema),
  team_member_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  user: Schema.optionalKey(UserPersonVOSchema),
  was_invited_before: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberVO' })

export type V1x1InvitedTeamMemberVO = Schema.Schema.Type<typeof V1x1InvitedTeamMemberVOSchema>

export const V1x1InvitedTeamMemberResultsVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(V1x1InvitedTeamMemberVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberResultsVO' })

export type V1x1InvitedTeamMemberResultsVO = Schema.Schema.Type<
  typeof V1x1InvitedTeamMemberResultsVOSchema
>

export const V1x1SpecPamAndAttVOSchema = Schema.Struct({
  attribute_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  attribute_value: Schema.optionalKey(ObjectSchema),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample label'] }),
  ),
  param_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  param_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample param_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecPamAndAttVO' })

export type V1x1SpecPamAndAttVO = Schema.Schema.Type<typeof V1x1SpecPamAndAttVOSchema>

export const V1x1ProperyVOSchema = Schema.Struct({
  property_attributes: Schema.optionalKey(
    Schema.Array(V1x1SpecPamAndAttVOSchema).annotate({ description: '' }),
  ),
  property_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  property_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample property_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1ProperyVO' })

export type V1x1ProperyVO = Schema.Schema.Type<typeof V1x1ProperyVOSchema>

export const V1x1SpecDetailVOSchema = Schema.Struct({
  client_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample client_status'] }),
  ),
  create_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  created_by: Schema.optionalKey(PersonVOSchema),
  first_level_custom_fields: Schema.optionalKey(V1x1ProperyVOSchema),
  header_custom_fields: Schema.optionalKey(V1x1ProperyVOSchema),
  job_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  last_updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: '' }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample product_type'] }),
  ),
  product_type_info: Schema.optionalKey(ProductTypeVOSchema),
  quantity_1: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_2: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_3: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_4: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  quantity_5: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  reference_number: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample reference_number'] }),
  ),
  second_level_custom_fields: Schema.optionalKey(
    Schema.Array(V1x1ProperyVOSchema).annotate({ description: '' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample sku'] }),
  ),
  spec_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  spec_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample spec_name'] }),
  ),
  spec_options: Schema.optionalKey(
    Schema.Array(SpecSimplestVOSchema).annotate({ description: '' }),
  ),
  spec_options_complete: Schema.optionalKey(
    Schema.Array(SpecSimpleVOSchema).annotate({ description: '' }),
  ),
  spec_original: Schema.optionalKey(SpecSimplestVOSchema),
  spec_type: Schema.optionalKey(SpecTypeVOSchema),
  supplier_status: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample supplier_status'] }),
  ),
  uofms: Schema.optionalKey(Schema.Array(UofmSimpleVOSchema).annotate({ description: '' })),
  user_state: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample user_state'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecDetailVO' })

export type V1x1SpecDetailVO = Schema.Schema.Type<typeof V1x1SpecDetailVOSchema>

export const V1x1SpecExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(V1x1SpecDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecExpandVO' })

export type V1x1SpecExpandVO = Schema.Schema.Type<typeof V1x1SpecExpandVOSchema>

export const WgSpecPrdTypeRegPersistVOSchema = Schema.Struct({
  enableDifferentiatePrdTypePreference: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  spec_prdType_list: Schema.optionalKey(
    Schema.Array(SpecTypePersistVOSchema).annotate({ description: '' }),
  ),
}).annotate({
  description: 'Java type: com.noosh.domain.nooshapi.persist.vo.WgSpecPrdTypeRegPersistVO',
})

export type WgSpecPrdTypeRegPersistVO = Schema.Schema.Type<typeof WgSpecPrdTypeRegPersistVOSchema>

export const WgTaskStatusVOSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample description'] }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  task_status_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample task_status_name'] }),
  ),
  tasks_status_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusVO' })

export type WgTaskStatusVO = Schema.Schema.Type<typeof WgTaskStatusVOSchema>

export const WgTaskStatusListVOSchema = Schema.Struct({
  result: Schema.optionalKey(Schema.Array(WgTaskStatusVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusListVO' })

export type WgTaskStatusListVO = Schema.Schema.Type<typeof WgTaskStatusListVOSchema>

export const WorkgroupAttributeVOSchema = Schema.Struct({
  is_checked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample label'] }),
  ),
  product_type_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeVO' })

export type WorkgroupAttributeVO = Schema.Schema.Type<typeof WorkgroupAttributeVOSchema>

export const WorkgroupAttributeListVOSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Array(WorkgroupAttributeVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeListVO' })

export type WorkgroupAttributeListVO = Schema.Schema.Type<typeof WorkgroupAttributeListVOSchema>

export const WorkgroupDetailVOSchema = Schema.Struct({
  address_line1: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line1'] }),
  ),
  address_line2: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line2'] }),
  ),
  address_line3: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line3'] }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample city'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country'] }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country_code'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(PropertyPaAndAttVOSchema).annotate({ description: '' }),
  ),
  default_currency: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample default_currency'] }),
  ),
  portal: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample portal'] }),
  ),
  postal: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample postal'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample state'] }),
  ),
  workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupDetailVO' })

export type WorkgroupDetailVO = Schema.Schema.Type<typeof WorkgroupDetailVOSchema>

export const WorkgroupExpandVOSchema = Schema.Struct({
  result: Schema.optionalKey(WorkgroupDetailVOSchema),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupExpandVO' })

export type WorkgroupExpandVO = Schema.Schema.Type<typeof WorkgroupExpandVOSchema>

export const WorkgroupHTTPStatusVOSchema = Schema.Struct({
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
  workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupHTTPStatusVO' })

export type WorkgroupHTTPStatusVO = Schema.Schema.Type<typeof WorkgroupHTTPStatusVOSchema>

export const WorkgroupSimpleVOSchema = Schema.Struct({
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({ description: '', jsonSchemaExamples: ['false'] }),
  ),
  parent_workgroup: Schema.optionalKey(WorkgroupBaseVOSchema),
  workgroup_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupSimpleVO' })

export type WorkgroupSimpleVO = Schema.Schema.Type<typeof WorkgroupSimpleVOSchema>

export const WorkgroupListVOSchema = Schema.Struct({
  results: Schema.optionalKey(Schema.Array(WorkgroupSimpleVOSchema).annotate({ description: '' })),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupListVO' })

export type WorkgroupListVO = Schema.Schema.Type<typeof WorkgroupListVOSchema>

export const WorkgroupMembersSimpleVOSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample email'] }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample first_name'] }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample last_name'] }),
  ),
  user_id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersSimpleVO' })

export type WorkgroupMembersSimpleVO = Schema.Schema.Type<typeof WorkgroupMembersSimpleVOSchema>

export const WorkgroupMembersListVOSchema = Schema.Struct({
  results: Schema.optionalKey(
    Schema.Array(WorkgroupMembersSimpleVOSchema).annotate({ description: '' }),
  ),
  status_code: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  status_reason: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample status_reason'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersListVO' })

export type WorkgroupMembersListVO = Schema.Schema.Type<typeof WorkgroupMembersListVOSchema>

export const WorkgroupUpdPersistVOSchema = Schema.Struct({
  address_line1: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line1'] }),
  ),
  address_line2: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line2'] }),
  ),
  address_line3: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample address_line3'] }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample city'] }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample country'] }),
  ),
  custom_fields: Schema.optionalKey(
    Schema.Array(CustomFieldPersistVOSchema).annotate({ description: '' }),
  ),
  decimal_places: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: '', jsonSchemaExamples: ['1'] }),
  ),
  postal: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample postal'] }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample state'] }),
  ),
  workgroup_name: Schema.optionalKey(
    Schema.String.annotate({ description: '', jsonSchemaExamples: ['sample workgroup_name'] }),
  ),
}).annotate({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupUpdPersistVO' })

export type WorkgroupUpdPersistVO = Schema.Schema.Type<typeof WorkgroupUpdPersistVOSchema>

export const HTTPBASICSecurityScheme = { scheme: 'basic', type: 'http' }

export const OrderUpdPersistVORequestBody = {
  content: {
    'application/json': { schema: OrderUpdPersistVOSchema },
    'application/x-json-smile': { schema: OrderUpdPersistVOSchema },
    'application/x-yaml': { schema: OrderUpdPersistVOSchema },
    'application/xml': { schema: OrderUpdPersistVOSchema },
    'text/csv': { schema: OrderUpdPersistVOSchema },
    'text/x-yaml': { schema: OrderUpdPersistVOSchema },
    'text/xml': { schema: OrderUpdPersistVOSchema },
  },
}
export const ProjectPersistVORequestBody = {
  content: {
    'application/json': { schema: ProjectPersistVOSchema },
    'application/x-json-smile': { schema: ProjectPersistVOSchema },
    'application/x-yaml': { schema: ProjectPersistVOSchema },
    'application/xml': { schema: ProjectPersistVOSchema },
    'text/csv': { schema: ProjectPersistVOSchema },
    'text/x-yaml': { schema: ProjectPersistVOSchema },
    'text/xml': { schema: ProjectPersistVOSchema },
  },
}

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFileTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FileTagResponseVOSchema),
})

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FileResponseVOSchema),
})

export const post11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  form: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
  response: Schema.toStandardSchemaV1(FileResponseVOSchema),
})

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      file_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(FileResponseVOSchema),
})

export const get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      spec_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(V1x1SpecExpandVOSchema),
})

export const put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      spec_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(V1X1SpecUpdatingPOSchema),
  response: Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema),
})

export const post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TeamMemberPOSchema),
  response: Schema.toStandardSchemaV1(V1x1InvitedTeamMemberResultsVOSchema),
})

export const get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SpecTypeFieldsListVOSchema),
})

export const getV1CountriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CountryListVOSchema),
})

export const getV1WorkgroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_name: Schema.optionalKey(Schema.String),
      workgroup_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WorkgroupListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdAutomaticInvitationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(AutomaticInvitationsListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdBillingRecipientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ContactsListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdBuyOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema),
})

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ClientWorkgroupListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ClientWorkgroupExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ProjectCategoryListVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workgroup_id: Schema.String, client_workgroup_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(ProjectStatusListVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ContactsListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdContactsUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(UserDetailsExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdCustomTaskStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WgTaskStatusListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdCustomTaskTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskTypeListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdDeactivationReasonsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(DeactivationReasonListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdDefaultTaskPriorityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskPriorityListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdDefaultTaskStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskStatusListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdDetailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkgroupExpandVOSchema),
})

export const putV1WorkgroupsWorkgroupIdDetailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  json: Schema.toStandardSchemaV1(WorkgroupUpdPersistVOSchema),
  response: Schema.toStandardSchemaV1(WorkgroupHTTPStatusVOSchema),
})

export const getV1WorkgroupsWorkgroupIdExchangeRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MultiExchangeRateListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdExchangeRateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MultiExchangeRatePersistListVOSchema),
  response: Schema.toStandardSchemaV1(HTTPStatusSchema),
})

export const getV1WorkgroupsWorkgroupIdMyTimeCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TimeCardListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TimeCardDetailVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProductTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkgroupAttributeListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  json: Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema),
  response: Schema.toStandardSchemaV1(WgSpecPrdTypeRegPersistVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProfileImageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.instanceOf(File)),
  response: Schema.toStandardSchemaV1(ProfileImageVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectCategoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectCategoryListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectHomeUserFieldsListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectStatusListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ProjectListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  json: Schema.toStandardSchemaV1(ProjectPersistVOSchema),
  response: Schema.toStandardSchemaV1(ProjectVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ProjectExpandVOSchema),
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProjectPersistVOSchema),
  response: Schema.toStandardSchemaV1(HTTPStatusVOSchema),
})

export const deleteV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(HTTPStatusVOSchema),
})

export const patchV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProjectPatchPOSchema),
  response: Schema.toStandardSchemaV1(HTTPStatusVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrderListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(OrderPOSchema),
  response: Schema.toStandardSchemaV1(OrderPOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      order_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderDetailVOSchema),
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      order_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderUpdPersistVOSchema),
  response: Schema.toStandardSchemaV1(OrderVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ProjectIdListVOSchema),
  response: Schema.toStandardSchemaV1(HTTPStatusVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(EstimateListExpandVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(EstimatePOSchema),
  response: Schema.toStandardSchemaV1(EstimatePOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      estimate_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EstimateExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        workgroup_id: Schema.String,
        project_id: Schema.String,
        order_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(InvoiceDetailListExpandVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      invoice_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(InvoiceExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        workgroup_id: Schema.String,
        project_id: Schema.String,
        invoice_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(FileListResponseVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      user_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RoleListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      order_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderDetailWithIndicatorVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'quote_state_id, use filters={"quote_state_id":111111}': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      quote_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteExpandVOSchema),
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      quote_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotePutPersistVOSchema),
  response: Schema.toStandardSchemaV1(HTTPStatusVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RfeListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(RfePOSchema),
  response: Schema.toStandardSchemaV1(RfqVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      rfe_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RfeExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(RfqListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      rfq_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(RfqExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrderListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      order_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(OrderDetailVOSchema),
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      order_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(OrderUpdPersistVOSchema),
  response: Schema.toStandardSchemaV1(OrderVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(ShipmentListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ShipmentLocationPostPersistVOSchema),
  response: Schema.toStandardSchemaV1(ShipmentLocationsPOSTResultVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      shipment_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ShipmentExpandVOSchema),
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        workgroup_id: Schema.String,
        project_id: Schema.String,
        shipment_id: Schema.String,
        location_id: Schema.String,
      }),
    ),
    json: Schema.toStandardSchemaV1(ShipmentLocationPersistVOSchema),
    response: Schema.toStandardSchemaV1(HTTPStatusVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SpecListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(SpecPersistVOSchema),
  response: Schema.toStandardSchemaV1(SpecVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      spec_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(SpecListVOSchema),
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      spec_id: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(SpecUpdatePersistVOSchema),
  response: Schema.toStandardSchemaV1(SpecHTTPStatusVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TaskListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(TaskPersistVOSchema),
  response: Schema.toStandardSchemaV1(TaskCreatedVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      workgroup_id: Schema.String,
      project_id: Schema.String,
      task_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(TaskExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(TeamMemberListVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TeamMemberListVOSchema),
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, project_id: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(ContactUserVOSchema),
  response: Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema),
})

export const deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        workgroup_id: Schema.String,
        project_id: Schema.String,
        teammember_id: Schema.String,
      }),
    ),
    response: Schema.toStandardSchemaV1(TeamMemberBaseInfVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdQuoteStatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ObjectStateListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdQuotesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'quote_state_id, use filters={"quote_state_id":111111}': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QuoteOfWgLevelSimpleVOSchema),
})

export const getV1WorkgroupsWorkgroupIdReceivedTimeCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TimeCardListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, timeCard_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TimeCardReceivedDetailVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSellOrdersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(OrderWorkgroupLevelListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSellOrdersOrderIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, order_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(OrderExpandWorkgroupLevelVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSpecTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SpecTemplateListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, spec_template_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SpecTemplateExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, spec_type_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(PropertyParamListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSupplierWorkgroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(SupplierWorkgroupListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ workgroup_id: Schema.String, bu_supplier_workgroup_id: Schema.String }),
    ),
    response: Schema.toStandardSchemaV1(SupplierWorkgroupExpandVOSchema),
  })

export const getV1WorkgroupsWorkgroupIdTaskTypesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskTypeListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdTasksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TaskWorkgroupLevelListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdTasksTaskIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, task_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TaskExpandWorkgroupLevelVOSchema),
})

export const getV1WorkgroupsWorkgroupIdTeamTemplatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(TeamTemplateListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, team_template_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(TeamTemplateExpandVOSchema),
})

export const getV1WorkgroupsWorkgroupIdWorkgroupMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ workgroup_id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkgroupMembersListVOSchema),
})

export const getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ workgroup_id: Schema.String, user_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(UserDetailsExpandVOSchema),
})
