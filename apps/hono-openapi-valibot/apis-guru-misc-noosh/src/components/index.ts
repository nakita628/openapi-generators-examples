import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TeamTemplateSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        team_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        team_template_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample team_template_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamTemplateSimpleVO'),
  ),
  v.metadata({ ref: 'TeamTemplateSimpleVO' }),
)

export type TeamTemplateSimpleVO = v.InferOutput<typeof TeamTemplateSimpleVOSchema>

export const AutomaticInvitationVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        automatic_invitation_type_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample automatic_invitation_type_name'] }),
        ),
        team_template: TeamTemplateSimpleVOSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.AutomaticInvitationVO'),
  ),
  v.metadata({ ref: 'AutomaticInvitationVO' }),
)

export type AutomaticInvitationVO = v.InferOutput<typeof AutomaticInvitationVOSchema>

export const AutomaticInvitationsListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(AutomaticInvitationVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.AutomaticInvitationsListVO'),
  ),
  v.metadata({ ref: 'AutomaticInvitationsListVO' }),
)

export type AutomaticInvitationsListVO = v.InferOutput<typeof AutomaticInvitationsListVOSchema>

export const BigDecimalSchema = v.pipe(
  v.pipe(v.any(), v.description('Java type: java.math.BigDecimal')),
  v.metadata({ ref: 'BigDecimal' }),
)

export type BigDecimal = v.InferOutput<typeof BigDecimalSchema>

export const BreakoutVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        breakout_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        breakout_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample breakout_name'] }),
        ),
        breakout_pre_markup: BigDecimalSchema,
        breakout_price: BigDecimalSchema,
        transactional_breakout_pre_markup: BigDecimalSchema,
        transactional_breakout_price: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.BreakoutVO'),
  ),
  v.metadata({ ref: 'BreakoutVO' }),
)

export type BreakoutVO = v.InferOutput<typeof BreakoutVOSchema>

export const PropertyPaAndAttVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date_value: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        number_value: BigDecimalSchema,
        param_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        param_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample param_name'] }),
        ),
        property_attribute_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        string_value: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample string_value'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.PropertyPaAndAttVO'),
  ),
  v.metadata({ ref: 'PropertyPaAndAttVO' }),
)

export type PropertyPaAndAttVO = v.InferOutput<typeof PropertyPaAndAttVOSchema>

export const ClientWorkgroupDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_ac_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_workgroup_name'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        margin_percent: BigDecimalSchema,
        markup: BigDecimalSchema,
        markup_percent: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ClientWorkgroupDetailVO'),
  ),
  v.metadata({ ref: 'ClientWorkgroupDetailVO' }),
)

export type ClientWorkgroupDetailVO = v.InferOutput<typeof ClientWorkgroupDetailVOSchema>

export const ClientWorkgroupExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: ClientWorkgroupDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ClientWorkgroupExpandVO'),
  ),
  v.metadata({ ref: 'ClientWorkgroupExpandVO' }),
)

export type ClientWorkgroupExpandVO = v.InferOutput<typeof ClientWorkgroupExpandVOSchema>

export const ClientWorkgroupSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_ac_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ClientWorkgroupSimpleVO'),
  ),
  v.metadata({ ref: 'ClientWorkgroupSimpleVO' }),
)

export type ClientWorkgroupSimpleVO = v.InferOutput<typeof ClientWorkgroupSimpleVOSchema>

export const ClientWorkgroupListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ClientWorkgroupSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ClientWorkgroupListVO'),
  ),
  v.metadata({ ref: 'ClientWorkgroupListVO' }),
)

export type ClientWorkgroupListVO = v.InferOutput<typeof ClientWorkgroupListVOSchema>

export const ContactUserVOSchema = v.pipe(
  v.pipe(
    v.object({
      role_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ examples: ['1'] }),
      ),
      user_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ examples: ['1'] }),
      ),
    }),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.ContactUserVO'),
  ),
  v.metadata({ ref: 'ContactUserVO' }),
)

export type ContactUserVO = v.InferOutput<typeof ContactUserVOSchema>

export const ContactsSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address'] }),
        ),
        company_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample company_name'] }),
        ),
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        primary_phone: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample primary_phone'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ContactsSimpleVO'),
  ),
  v.metadata({ ref: 'ContactsSimpleVO' }),
)

export type ContactsSimpleVO = v.InferOutput<typeof ContactsSimpleVOSchema>

export const ContactsListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ContactsSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ContactsListVO'),
  ),
  v.metadata({ ref: 'ContactsListVO' }),
)

export type ContactsListVO = v.InferOutput<typeof ContactsListVOSchema>

export const CountryVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        constant_token: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample constant_token'] }),
        ),
        country: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country'] }),
        ),
        country_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.CountryVO'),
  ),
  v.metadata({ ref: 'CountryVO' }),
)

export type CountryVO = v.InferOutput<typeof CountryVOSchema>

export const CountryListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(CountryVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.CountryListVO'),
  ),
  v.metadata({ ref: 'CountryListVO' }),
)

export type CountryListVO = v.InferOutput<typeof CountryListVOSchema>

export const CustomFieldPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        date_value: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        number_value: BigDecimalSchema,
        param_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample param_name'] }),
        ),
        string_value: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample string_value'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.CustomFieldPersistVO'),
  ),
  v.metadata({ ref: 'CustomFieldPersistVO' }),
)

export type CustomFieldPersistVO = v.InferOutput<typeof CustomFieldPersistVOSchema>

export const DeactivationReasonVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        deactivation_reason_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        deactivation_reason_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample deactivation_reason_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.DeactivationReasonVO'),
  ),
  v.metadata({ ref: 'DeactivationReasonVO' }),
)

export type DeactivationReasonVO = v.InferOutput<typeof DeactivationReasonVOSchema>

export const DeactivationReasonListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(DeactivationReasonVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.DeactivationReasonListVO'),
  ),
  v.metadata({ ref: 'DeactivationReasonListVO' }),
)

export type DeactivationReasonListVO = v.InferOutput<typeof DeactivationReasonListVOSchema>

export const ErgoSpecSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_active: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        is_template: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_1: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        quantity_2: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        quantity_3: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        quantity_4: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        quantity_5: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ergo.ErgoSpecSimpleVO'),
  ),
  v.metadata({ ref: 'ErgoSpecSimpleVO' }),
)

export type ErgoSpecSimpleVO = v.InferOutput<typeof ErgoSpecSimpleVOSchema>

export const ProjectBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_name'] }),
        ),
        project_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_number'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectBaseVO'),
  ),
  v.metadata({ ref: 'ProjectBaseVO' }),
)

export type ProjectBaseVO = v.InferOutput<typeof ProjectBaseVOSchema>

export const RfeBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rfe_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        rfe_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfe_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfe_title'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeBaseVO'),
  ),
  v.metadata({ ref: 'RfeBaseVO' }),
)

export type RfeBaseVO = v.InferOutput<typeof RfeBaseVOSchema>

export const WorkgroupBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupBaseVO'),
  ),
  v.metadata({ ref: 'WorkgroupBaseVO' }),
)

export type WorkgroupBaseVO = v.InferOutput<typeof WorkgroupBaseVOSchema>

export const EstimateBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        estimate_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        estimate_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample estimate_title'] }),
        ),
        expiration_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        project: ProjectBaseVOSchema,
        rfe: RfeBaseVOSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateBaseVO'),
  ),
  v.metadata({ ref: 'EstimateBaseVO' }),
)

export type EstimateBaseVO = v.InferOutput<typeof EstimateBaseVOSchema>

export const ItemOptionVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_option_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample quantity'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ItemOptionVO'),
  ),
  v.metadata({ ref: 'ItemOptionVO' }),
)

export type ItemOptionVO = v.InferOutput<typeof ItemOptionVOSchema>

export const EstimateItemPriceVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        add_price: BigDecimalSchema,
        breakouts: v.pipe(v.array(BreakoutVOSchema), v.description('')),
        em_estimate_item_price_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_option: ItemOptionVOSchema,
        price: BigDecimalSchema,
        shipping: BigDecimalSchema,
        tax: BigDecimalSchema,
        total_price: BigDecimalSchema,
        transactional_add_price: BigDecimalSchema,
        transactional_price: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        transactional_total_price: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateItemPriceVO'),
  ),
  v.metadata({ ref: 'EstimateItemPriceVO' }),
)

export type EstimateItemPriceVO = v.InferOutput<typeof EstimateItemPriceVOSchema>

export const EstimateItemDetailsVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        estimate_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        option_prices: v.pipe(v.array(EstimateItemPriceVOSchema), v.description('')),
        pc_job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        spec_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_reference'] }),
        ),
        spec_reference_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateItemDetailsVO'),
  ),
  v.metadata({ ref: 'EstimateItemDetailsVO' }),
)

export type EstimateItemDetailsVO = v.InferOutput<typeof EstimateItemDetailsVOSchema>

export const EstimateDetailsVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        estimate_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        estimate_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample estimate_title'] }),
        ),
        expiration_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        items: v.pipe(v.array(EstimateItemDetailsVOSchema), v.description('')),
        project: ProjectBaseVOSchema,
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        rfe: RfeBaseVOSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        submitted_by: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample submitted_by'] }),
        ),
        submitted_by_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateDetailsVO'),
  ),
  v.metadata({ ref: 'EstimateDetailsVO' }),
)

export type EstimateDetailsVO = v.InferOutput<typeof EstimateDetailsVOSchema>

export const EstimateExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: EstimateDetailsVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateExpandVO'),
  ),
  v.metadata({ ref: 'EstimateExpandVO' }),
)

export type EstimateExpandVO = v.InferOutput<typeof EstimateExpandVOSchema>

export const PaperItemPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        min_uom_qty: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        paper_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        price_1: BigDecimalSchema,
        price_2: BigDecimalSchema,
        price_3: BigDecimalSchema,
        price_4: BigDecimalSchema,
        price_5: BigDecimalSchema,
        price_per_tonne: BigDecimalSchema,
        qty_uom: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample qty_uom'] }),
        ),
        quantity_1: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_2: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_3: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_4: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_5: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        size: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample size'] })),
        sku: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        unit_price_1: BigDecimalSchema,
        unit_price_2: BigDecimalSchema,
        unit_price_3: BigDecimalSchema,
        unit_price_4: BigDecimalSchema,
        unit_price_5: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.PaperItemPO'),
  ),
  v.metadata({ ref: 'PaperItemPO' }),
)

export type PaperItemPO = v.InferOutput<typeof PaperItemPOSchema>

export const EstimateItemPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        paper_items: v.pipe(v.array(PaperItemPOSchema), v.description('')),
        quantity_1_price: BigDecimalSchema,
        quantity_1_shipping: BigDecimalSchema,
        quantity_1_tax: BigDecimalSchema,
        quantity_2_price: BigDecimalSchema,
        quantity_2_shipping: BigDecimalSchema,
        quantity_2_tax: BigDecimalSchema,
        quantity_3_price: BigDecimalSchema,
        quantity_3_shipping: BigDecimalSchema,
        quantity_3_tax: BigDecimalSchema,
        quantity_4_price: BigDecimalSchema,
        quantity_4_shipping: BigDecimalSchema,
        quantity_4_tax: BigDecimalSchema,
        quantity_5_price: BigDecimalSchema,
        quantity_5_shipping: BigDecimalSchema,
        quantity_5_tax: BigDecimalSchema,
        rfe_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.EstimateItemPO'),
  ),
  v.metadata({ ref: 'EstimateItemPO' }),
)

export type EstimateItemPO = v.InferOutput<typeof EstimateItemPOSchema>

export const EstimateListExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(EstimateBaseVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateListExpandVO'),
  ),
  v.metadata({ ref: 'EstimateListExpandVO' }),
)

export type EstimateListExpandVO = v.InferOutput<typeof EstimateListExpandVOSchema>

export const EstimatePOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        estimate_items: v.pipe(v.array(EstimateItemPOSchema), v.description('')),
        estimate_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample estimate_title'] }),
        ),
        expiration_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        owner_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample owner_reference'] }),
        ),
        rfe_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.EstimatePO'),
  ),
  v.metadata({ ref: 'EstimatePO' }),
)

export type EstimatePO = v.InferOutput<typeof EstimatePOSchema>

export const EstimateSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimate_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        estimate_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample estimate_title'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.EstimateSimpleVO'),
  ),
  v.metadata({ ref: 'EstimateSimpleVO' }),
)

export type EstimateSimpleVO = v.InferOutput<typeof EstimateSimpleVOSchema>

export const TagVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isSpec: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        tagId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        tagName: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample tagName'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.collaboration.vo.TagVO'),
  ),
  v.metadata({ ref: 'TagVO' }),
)

export type TagVO = v.InferOutput<typeof TagVOSchema>

export const FileVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        download_link: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample download_link'] }),
        ),
        file_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        file_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample file_name'] }),
        ),
        file_size: BigDecimalSchema,
        file_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample file_type'] }),
        ),
        is_remote: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        modified_date: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample modified_date'] }),
        ),
        tagList: v.pipe(v.array(TagVOSchema), v.description('')),
        upload_date: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample upload_date'] }),
        ),
        uploaded_by: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample uploaded_by'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.file.FileVO'),
  ),
  v.metadata({ ref: 'FileVO' }),
)

export type FileVO = v.InferOutput<typeof FileVOSchema>

export const FileListResponseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(FileVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.file.FileListResponseVO'),
  ),
  v.metadata({ ref: 'FileListResponseVO' }),
)

export type FileListResponseVO = v.InferOutput<typeof FileListResponseVOSchema>

export const FileResponseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: FileVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.file.FileResponseVO'),
  ),
  v.metadata({ ref: 'FileResponseVO' }),
)

export type FileResponseVO = v.InferOutput<typeof FileResponseVOSchema>

export const TagRepoVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        isSpec: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        tagId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        tagName: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample tagName'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.collaboration.vo.TagRepoVO'),
  ),
  v.metadata({ ref: 'TagRepoVO' }),
)

export type TagRepoVO = v.InferOutput<typeof TagRepoVOSchema>

export const FileTagResponseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(TagRepoVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.file.FileTagResponseVO'),
  ),
  v.metadata({ ref: 'FileTagResponseVO' }),
)

export type FileTagResponseVO = v.InferOutput<typeof FileTagResponseVOSchema>

export const HTTPStatusSchema = v.pipe(
  v.pipe(v.any(), v.description('Java type: com.noosh.domain.constant.HTTPStatus')),
  v.metadata({ ref: 'HTTPStatus' }),
)

export type HTTPStatus = v.InferOutput<typeof HTTPStatusSchema>

export const HTTPStatusVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.core.vo.HTTPStatusVO'),
  ),
  v.metadata({ ref: 'HTTPStatusVO' }),
)

export type HTTPStatusVO = v.InferOutput<typeof HTTPStatusVOSchema>

export const InvoiceItemSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        invoice_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_cost: BigDecimalSchema,
        item_quantity: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_shipping: BigDecimalSchema,
        item_sub_total: BigDecimalSchema,
        item_tax: BigDecimalSchema,
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        transactional_item_cost: BigDecimalSchema,
        transactional_item_shipping: BigDecimalSchema,
        transactional_item_sub_total: BigDecimalSchema,
        transactional_item_tax: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.InvoiceItemSimpleVO'),
  ),
  v.metadata({ ref: 'InvoiceItemSimpleVO' }),
)

export type InvoiceItemSimpleVO = v.InferOutput<typeof InvoiceItemSimpleVOSchema>

export const InvoiceSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        grand_total: BigDecimalSchema,
        invoice_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        invoice_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        invoice_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        invoice_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample invoice_number'] }),
        ),
        invoice_to: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample invoice_to'] }),
        ),
        is_final: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        is_nonBillable: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        items: v.pipe(v.array(InvoiceItemSimpleVOSchema), v.description('')),
        order_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_reference'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        payment_method: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_method'] }),
        ),
        prepared_by: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample prepared_by'] }),
        ),
        project_number: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        sub_total: BigDecimalSchema,
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_sub_total: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.InvoiceSimpleVO'),
  ),
  v.metadata({ ref: 'InvoiceSimpleVO' }),
)

export type InvoiceSimpleVO = v.InferOutput<typeof InvoiceSimpleVOSchema>

export const InvoiceDetailListExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(InvoiceSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.InvoiceDetailListExpandVO'),
  ),
  v.metadata({ ref: 'InvoiceDetailListExpandVO' }),
)

export type InvoiceDetailListExpandVO = v.InferOutput<typeof InvoiceDetailListExpandVOSchema>

export const InvoiceItemDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        invoice_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_cost: BigDecimalSchema,
        item_quantity: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_shipping: BigDecimalSchema,
        item_sub_total: BigDecimalSchema,
        item_tax: BigDecimalSchema,
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipment_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        transactional_item_cost: BigDecimalSchema,
        transactional_item_shipping: BigDecimalSchema,
        transactional_item_sub_total: BigDecimalSchema,
        transactional_item_tax: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.InvoiceItemDetailVO'),
  ),
  v.metadata({ ref: 'InvoiceItemDetailVO' }),
)

export type InvoiceItemDetailVO = v.InferOutput<typeof InvoiceItemDetailVOSchema>

export const InvoiceDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        grand_total: BigDecimalSchema,
        invoice_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        invoice_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        invoice_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        invoice_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample invoice_number'] }),
        ),
        invoice_to: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample invoice_to'] }),
        ),
        is_final: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        is_nonBillable: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        items: v.pipe(v.array(InvoiceItemDetailVOSchema), v.description('')),
        order_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_reference'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        payment_method: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_method'] }),
        ),
        prepared_by: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample prepared_by'] }),
        ),
        project_number: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        sub_total: BigDecimalSchema,
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_sub_total: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.InvoiceDetailVO'),
  ),
  v.metadata({ ref: 'InvoiceDetailVO' }),
)

export type InvoiceDetailVO = v.InferOutput<typeof InvoiceDetailVOSchema>

export const InvoiceExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: InvoiceDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.InvoiceExpandVO'),
  ),
  v.metadata({ ref: 'InvoiceExpandVO' }),
)

export type InvoiceExpandVO = v.InferOutput<typeof InvoiceExpandVOSchema>

export const MapSchema = v.pipe(
  v.pipe(v.any(), v.description('Java type: java.util.Map')),
  v.metadata({ ref: 'Map' }),
)

export type Map = v.InferOutput<typeof MapSchema>

export const MultiExchangeRateListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.MultiExchangeRateListVO'),
  ),
  v.metadata({ ref: 'MultiExchangeRateListVO' }),
)

export type MultiExchangeRateListVO = v.InferOutput<typeof MultiExchangeRateListVOSchema>

export const MultiExchangeRatePersisitVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activate_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        buClientWorkgroupId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        rate: BigDecimalSchema,
        target: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample target'] })),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersisitVO'),
  ),
  v.metadata({ ref: 'MultiExchangeRatePersisitVO' }),
)

export type MultiExchangeRatePersisitVO = v.InferOutput<typeof MultiExchangeRatePersisitVOSchema>

export const MultiExchangeRatePersistListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exchange_rates: v.pipe(v.array(MultiExchangeRatePersisitVOSchema), v.description('')),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersistListVO'),
  ),
  v.metadata({ ref: 'MultiExchangeRatePersistListVO' }),
)

export type MultiExchangeRatePersistListVO = v.InferOutput<
  typeof MultiExchangeRatePersistListVOSchema
>

export const ObjectSchema = v.pipe(
  v.pipe(v.any(), v.description('Java type: java.lang.Object')),
  v.metadata({ ref: 'Object' }),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const ObjectStateSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        object_state_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        object_state_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample object_state_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ObjectStateSimpleVO'),
  ),
  v.metadata({ ref: 'ObjectStateSimpleVO' }),
)

export type ObjectStateSimpleVO = v.InferOutput<typeof ObjectStateSimpleVOSchema>

export const ObjectStateListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ObjectStateSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ObjectStateListVO'),
  ),
  v.metadata({ ref: 'ObjectStateListVO' }),
)

export type ObjectStateListVO = v.InferOutput<typeof ObjectStateListVOSchema>

export const UserVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        middle_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample middle_name'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.UserVO'),
  ),
  v.metadata({ ref: 'UserVO' }),
)

export type UserVO = v.InferOutput<typeof UserVOSchema>

export const OrderDetailBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accepted_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        annulled_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        approved_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        awarded_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        budget_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample budget_type'] }),
        ),
        buyer: UserVOSchema,
        buyer_workgroup: WorkgroupBaseVOSchema,
        classification: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample classification'] }),
        ),
        closed_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        creator_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        grand_total: BigDecimalSchema,
        item_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        last_activity_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        misc_cost: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        order_total: BigDecimalSchema,
        overs_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        parent_order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier: UserVOSchema,
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_selection_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_selection_reason'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_order_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        unders_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderDetailBaseVO'),
  ),
  v.metadata({ ref: 'OrderDetailBaseVO' }),
)

export type OrderDetailBaseVO = v.InferOutput<typeof OrderDetailBaseVOSchema>

export const SpecBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecBaseVO'),
  ),
  v.metadata({ ref: 'SpecBaseVO' }),
)

export type SpecBaseVO = v.InferOutput<typeof SpecBaseVOSchema>

export const OrderItemSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_price: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        quantity: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        shipping: BigDecimalSchema,
        spec: SpecBaseVOSchema,
        tax: BigDecimalSchema,
        transactional_item_price: v.pipe(
          v.number(),
          v.description(''),
          v.metadata({ examples: ['1.1'] }),
        ),
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        transactional_unit_price: BigDecimalSchema,
        unit_description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample unit_description'] }),
        ),
        unit_price: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderItemSimpleVO'),
  ),
  v.metadata({ ref: 'OrderItemSimpleVO' }),
)

export type OrderItemSimpleVO = v.InferOutput<typeof OrderItemSimpleVOSchema>

export const OrderDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accepted_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        annulled_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        approved_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        awarded_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        budget_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample budget_type'] }),
        ),
        buyer: UserVOSchema,
        buyer_workgroup: WorkgroupBaseVOSchema,
        change_orders: v.pipe(v.array(OrderDetailBaseVOSchema), v.description('')),
        classification: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample classification'] }),
        ),
        closed_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        closing_change_orders: v.pipe(v.array(OrderDetailBaseVOSchema), v.description('')),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        creator_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        grand_total: BigDecimalSchema,
        grand_total_with_changes: BigDecimalSchema,
        item_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        last_activity_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        misc_cost: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_items: v.pipe(v.array(OrderItemSimpleVOSchema), v.description('')),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        order_total: BigDecimalSchema,
        overs_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        parent_order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier: UserVOSchema,
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_selection_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_selection_reason'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_grand_total_with_changes: BigDecimalSchema,
        transactional_order_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        unders_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderDetailVO'),
  ),
  v.metadata({ ref: 'OrderDetailVO' }),
)

export type OrderDetailVO = v.InferOutput<typeof OrderDetailVOSchema>

export const OrderDetailWithIndicatorVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accepted_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        annulled_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        approved_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        awarded_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        budget_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample budget_type'] }),
        ),
        buyer: UserVOSchema,
        buyer_workgroup: WorkgroupBaseVOSchema,
        change_orders: v.pipe(v.array(OrderDetailBaseVOSchema), v.description('')),
        classification: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample classification'] }),
        ),
        closed_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        closing_change_orders: v.pipe(v.array(OrderDetailBaseVOSchema), v.description('')),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        creator_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        grand_total: BigDecimalSchema,
        grand_total_with_changes: BigDecimalSchema,
        is_sell_order: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        item_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        last_activity_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        misc_cost: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_items: v.pipe(v.array(OrderItemSimpleVOSchema), v.description('')),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        order_total: BigDecimalSchema,
        overs_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        parent_order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier: UserVOSchema,
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_selection_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_selection_reason'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_grand_total_with_changes: BigDecimalSchema,
        transactional_order_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        unders_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderDetailWithIndicatorVO'),
  ),
  v.metadata({ ref: 'OrderDetailWithIndicatorVO' }),
)

export type OrderDetailWithIndicatorVO = v.InferOutput<typeof OrderDetailWithIndicatorVOSchema>

export const OrderDetailWorkgroupLevelVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        accepted_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        annulled_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        approved_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        awarded_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        budget_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample budget_type'] }),
        ),
        buyer: UserVOSchema,
        buyer_workgroup: WorkgroupBaseVOSchema,
        change_orders: v.pipe(v.array(OrderDetailBaseVOSchema), v.description('')),
        classification: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample classification'] }),
        ),
        closed_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        closing_change_orders: v.pipe(v.array(OrderDetailBaseVOSchema), v.description('')),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        creator_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        grand_total: BigDecimalSchema,
        grand_total_with_changes: BigDecimalSchema,
        item_count: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        last_activity_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        misc_cost: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_items: v.pipe(v.array(OrderItemSimpleVOSchema), v.description('')),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        order_total: BigDecimalSchema,
        overs_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        parent_order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        project: ProjectBaseVOSchema,
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier: UserVOSchema,
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_selection_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_selection_reason'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_grand_total_with_changes: BigDecimalSchema,
        transactional_order_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        unders_percent: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderDetailWorkgroupLevelVO'),
  ),
  v.metadata({ ref: 'OrderDetailWorkgroupLevelVO' }),
)

export type OrderDetailWorkgroupLevelVO = v.InferOutput<typeof OrderDetailWorkgroupLevelVOSchema>

export const OrderExpandWorkgroupLevelVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: OrderDetailWorkgroupLevelVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderExpandWorkgroupLevelVO'),
  ),
  v.metadata({ ref: 'OrderExpandWorkgroupLevelVO' }),
)

export type OrderExpandWorkgroupLevelVO = v.InferOutput<typeof OrderExpandWorkgroupLevelVOSchema>

export const OrderItemPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        ex_tax_value_calculated: BigDecimalSchema,
        notes: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample notes'] })),
        per: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        price: BigDecimalSchema,
        quantity: BigDecimalSchema,
        shipping: BigDecimalSchema,
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_reference_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        tax: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample tax'] })),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.OrderItemPersistVO'),
  ),
  v.metadata({ ref: 'OrderItemPersistVO' }),
)

export type OrderItemPersistVO = v.InferOutput<typeof OrderItemPersistVOSchema>

export const OrderSimpleBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer_workgroup: WorkgroupBaseVOSchema,
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        grand_total: BigDecimalSchema,
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderSimpleBaseVO'),
  ),
  v.metadata({ ref: 'OrderSimpleBaseVO' }),
)

export type OrderSimpleBaseVO = v.InferOutput<typeof OrderSimpleBaseVOSchema>

export const OrderSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer_workgroup: WorkgroupBaseVOSchema,
        change_orders: v.pipe(v.array(OrderSimpleBaseVOSchema), v.description('')),
        closing_change_orders: v.pipe(v.array(OrderSimpleBaseVOSchema), v.description('')),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        grand_total: BigDecimalSchema,
        grand_total_with_changes: BigDecimalSchema,
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_grand_total_with_changes: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderSimpleVO'),
  ),
  v.metadata({ ref: 'OrderSimpleVO' }),
)

export type OrderSimpleVO = v.InferOutput<typeof OrderSimpleVOSchema>

export const OrderListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(OrderSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderListVO'),
  ),
  v.metadata({ ref: 'OrderListVO' }),
)

export type OrderListVO = v.InferOutput<typeof OrderListVOSchema>

export const OrderPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        invoice_or_billing_recipient: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        order_items: v.pipe(v.array(OrderItemPersistVOSchema), v.description('')),
        other_selection_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample other_selection_reason'] }),
        ),
        payment_method_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        payment_reference_no: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference_no'] }),
        ),
        sellOrder: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        shipping: BigDecimalSchema,
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_selection_reason_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        supplier_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        tax: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample tax'] })),
        title: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample title'] })),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.OrderPO'),
  ),
  v.metadata({ ref: 'OrderPO' }),
)

export type OrderPO = v.InferOutput<typeof OrderPOSchema>

export const OrderUpdPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(
          v.string(),
          v.description('accept or reject'),
          v.metadata({ examples: ['sample action'] }),
        ),
        budget_type_field_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        order_completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        other_selection_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample other_selection_reason'] }),
        ),
        overs_percent: BigDecimalSchema,
        payment_method_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        payment_reference_no: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference_no'] }),
        ),
        reject_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reject_reason'] }),
        ),
        supplier_selection_reason_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        unders_percent: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderUpdPersistVO'),
  ),
  v.metadata({ ref: 'OrderUpdPersistVO' }),
)

export type OrderUpdPersistVO = v.InferOutput<typeof OrderUpdPersistVOSchema>

export const OrderVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderVO'),
  ),
  v.metadata({ ref: 'OrderVO' }),
)

export type OrderVO = v.InferOutput<typeof OrderVOSchema>

export const OrderWorkgroupLevelSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        buyer_workgroup: WorkgroupBaseVOSchema,
        change_orders: v.pipe(v.array(OrderSimpleBaseVOSchema), v.description('')),
        closing_change_orders: v.pipe(v.array(OrderSimpleBaseVOSchema), v.description('')),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        grand_total: BigDecimalSchema,
        grand_total_with_changes: BigDecimalSchema,
        last_changed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        last_status_change: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        order_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        order_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_number'] }),
        ),
        order_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample order_title'] }),
        ),
        payment_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample payment_reference'] }),
        ),
        print_order_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
        project: ProjectBaseVOSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        status_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_comments'] }),
        ),
        supplier_reference: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_reference'] }),
        ),
        supplier_workgroup: WorkgroupBaseVOSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_grand_total_with_changes: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelSimpleVO'),
  ),
  v.metadata({ ref: 'OrderWorkgroupLevelSimpleVO' }),
)

export type OrderWorkgroupLevelSimpleVO = v.InferOutput<typeof OrderWorkgroupLevelSimpleVOSchema>

export const OrderWorkgroupLevelListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(OrderWorkgroupLevelSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelListVO'),
  ),
  v.metadata({ ref: 'OrderWorkgroupLevelListVO' }),
)

export type OrderWorkgroupLevelListVO = v.InferOutput<typeof OrderWorkgroupLevelListVOSchema>

export const PersonVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        middle_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample middle_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.PersonVO'),
  ),
  v.metadata({ ref: 'PersonVO' }),
)

export type PersonVO = v.InferOutput<typeof PersonVOSchema>

export const ProductTypeVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        label: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample label'] })),
        product_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProductTypeVO'),
  ),
  v.metadata({ ref: 'ProductTypeVO' }),
)

export type ProductTypeVO = v.InferOutput<typeof ProductTypeVOSchema>

export const ProfileImageVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        profileImgUrl: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample profileImgUrl'] }),
        ),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProfileImageVO'),
  ),
  v.metadata({ ref: 'ProfileImageVO' }),
)

export type ProfileImageVO = v.InferOutput<typeof ProfileImageVOSchema>

export const ProjectCategorySimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        project_category_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_category_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_category_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectCategorySimpleVO'),
  ),
  v.metadata({ ref: 'ProjectCategorySimpleVO' }),
)

export type ProjectCategorySimpleVO = v.InferOutput<typeof ProjectCategorySimpleVOSchema>

export const ProjectCategoryListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ProjectCategorySimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectCategoryListVO'),
  ),
  v.metadata({ ref: 'ProjectCategoryListVO' }),
)

export type ProjectCategoryListVO = v.InferOutput<typeof ProjectCategoryListVOSchema>

export const ProjectParentVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_account: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_account'] }),
        ),
        client_user: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_user'] }),
        ),
        client_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        created_by: PersonVOSchema,
        project_create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        project_description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_description'] }),
        ),
        project_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_name'] }),
        ),
        project_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_number'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectParentVO'),
  ),
  v.metadata({ ref: 'ProjectParentVO' }),
)

export type ProjectParentVO = v.InferOutput<typeof ProjectParentVOSchema>

export const ProjectDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        category: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample category'] }),
        ),
        client_account: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_account'] }),
        ),
        client_user: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_user'] }),
        ),
        client_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        deactivation_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample deactivation_reason'] }),
        ),
        is_active: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_hot: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_spec_update: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        mod_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        owner_workgroup: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample owner_workgroup'] }),
        ),
        parent_project: ProjectParentVOSchema,
        project_create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        project_description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_description'] }),
        ),
        project_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_name'] }),
        ),
        project_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_number'] }),
        ),
        project_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_status'] }),
        ),
        team_owners: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample team_owners'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectDetailVO'),
  ),
  v.metadata({ ref: 'ProjectDetailVO' }),
)

export type ProjectDetailVO = v.InferOutput<typeof ProjectDetailVOSchema>

export const ProjectExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: ProjectDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectExpandVO'),
  ),
  v.metadata({ ref: 'ProjectExpandVO' }),
)

export type ProjectExpandVO = v.InferOutput<typeof ProjectExpandVOSchema>

export const UserFieldsSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_required: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        label: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample label'] })),
        ordinal_number: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        param_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample param_name'] }),
        ),
        type: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample type'] })),
        user_field_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.UserFieldsSimpleVO'),
  ),
  v.metadata({ ref: 'UserFieldsSimpleVO' }),
)

export type UserFieldsSimpleVO = v.InferOutput<typeof UserFieldsSimpleVOSchema>

export const ProjectHomeUserFieldsListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(UserFieldsSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectHomeUserFieldsListVO'),
  ),
  v.metadata({ ref: 'ProjectHomeUserFieldsListVO' }),
)

export type ProjectHomeUserFieldsListVO = v.InferOutput<typeof ProjectHomeUserFieldsListVOSchema>

export const ProjectIdListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        childProjectIds: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.ProjectIdListVO'),
  ),
  v.metadata({ ref: 'ProjectIdListVO' }),
)

export type ProjectIdListVO = v.InferOutput<typeof ProjectIdListVOSchema>

export const ProjectSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_account: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_account'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        is_active: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_hot: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_spec_update: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        project_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_name'] }),
        ),
        project_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_number'] }),
        ),
        project_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_status'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectSimpleVO'),
  ),
  v.metadata({ ref: 'ProjectSimpleVO' }),
)

export type ProjectSimpleVO = v.InferOutput<typeof ProjectSimpleVOSchema>

export const ProjectListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ProjectSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectListVO'),
  ),
  v.metadata({ ref: 'ProjectListVO' }),
)

export type ProjectListVO = v.InferOutput<typeof ProjectListVOSchema>

export const ProjectPatchPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        deactivation_reason_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        is_active: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_hot: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        project_category_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_description'] }),
        ),
        project_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_name'] }),
        ),
        project_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_number'] }),
        ),
        project_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.ProjectPatchPO'),
  ),
  v.metadata({ ref: 'ProjectPatchPO' }),
)

export type ProjectPatchPO = v.InferOutput<typeof ProjectPatchPOSchema>

export const ProjectPersistVOSchema = v.pipe(
  v.pipe(
    v.object({
      client_account: v.optional(
        v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample client_account'] })),
      ),
      client_user_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      client_workgroup_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      comments: v.optional(
        v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample comments'] })),
      ),
      completion_date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
      ),
      custom_fields: v.optional(v.pipe(v.array(CustomFieldPersistVOSchema), v.description(''))),
      deactivation_reason_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      is_active: v.optional(
        v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
      ),
      is_hot: v.optional(
        v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
      ),
      is_paper_direct: v.optional(
        v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
      ),
      project_category_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      project_description: v.optional(
        v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_description'] }),
        ),
      ),
      project_name: v.optional(
        v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample project_name'] })),
      ),
      project_number: v.optional(
        v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample project_number'] })),
      ),
      project_owner_user_id: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      project_status_id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
        v.metadata({ examples: ['1'] }),
      ),
    }),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.ProjectPersistVO'),
  ),
  v.metadata({ ref: 'ProjectPersistVO' }),
)

export type ProjectPersistVO = v.InferOutput<typeof ProjectPersistVOSchema>

export const ProjectStatusSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        project_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_status_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_status_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectStatusSimpleVO'),
  ),
  v.metadata({ ref: 'ProjectStatusSimpleVO' }),
)

export type ProjectStatusSimpleVO = v.InferOutput<typeof ProjectStatusSimpleVOSchema>

export const ProjectStatusListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ProjectStatusSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectStatusListVO'),
  ),
  v.metadata({ ref: 'ProjectStatusListVO' }),
)

export type ProjectStatusListVO = v.InferOutput<typeof ProjectStatusListVOSchema>

export const ProjectTimeCardVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        project_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample project_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectTimeCardVO'),
  ),
  v.metadata({ ref: 'ProjectTimeCardVO' }),
)

export type ProjectTimeCardVO = v.InferOutput<typeof ProjectTimeCardVOSchema>

export const ProjectVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        project_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ProjectVO'),
  ),
  v.metadata({ ref: 'ProjectVO' }),
)

export type ProjectVO = v.InferOutput<typeof ProjectVOSchema>

export const PropertyParamSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        data_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample data_type'] }),
        ),
        param_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample param_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.PropertyParamSimpleVO'),
  ),
  v.metadata({ ref: 'PropertyParamSimpleVO' }),
)

export type PropertyParamSimpleVO = v.InferOutput<typeof PropertyParamSimpleVOSchema>

export const PropertyParamListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(PropertyParamSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.PropertyParamListVO'),
  ),
  v.metadata({ ref: 'PropertyParamListVO' }),
)

export type PropertyParamListVO = v.InferOutput<typeof PropertyParamListVOSchema>

export const PropertyPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        paper_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.PropertyPersistVO'),
  ),
  v.metadata({ ref: 'PropertyPersistVO' }),
)

export type PropertyPersistVO = v.InferOutput<typeof PropertyPersistVOSchema>

export const QuoteBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        grand_total: BigDecimalSchema,
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quote_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample quote_title'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteBaseVO'),
  ),
  v.metadata({ ref: 'QuoteBaseVO' }),
)

export type QuoteBaseVO = v.InferOutput<typeof QuoteBaseVOSchema>

export const QuotePriceSourceVOSchema = v.pipe(
  v.pipe(v.any(), v.description('Java type: com.noosh.nooshapi.vo.QuotePriceSourceVO')),
  v.metadata({ ref: 'QuotePriceSourceVO' }),
)

export type QuotePriceSourceVO = v.InferOutput<typeof QuotePriceSourceVOSchema>

export const QuotePriceDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        breakouts: v.pipe(v.array(BreakoutVOSchema), v.description('')),
        cost: BigDecimalSchema,
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        fixed: BigDecimalSchema,
        is_chosen: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_included: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_quoted: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        parent_price_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        price_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity: BigDecimalSchema,
        sell_price: BigDecimalSchema,
        shipping: BigDecimalSchema,
        source: QuotePriceSourceVOSchema,
        supplier: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier'] }),
        ),
        tax: BigDecimalSchema,
        total: BigDecimalSchema,
        transactional_cost: BigDecimalSchema,
        transactional_fixed: BigDecimalSchema,
        transactional_sell_price: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        transactional_total: BigDecimalSchema,
        transactional_variable: BigDecimalSchema,
        variable: BigDecimalSchema,
        variable_percent: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuotePriceDetailVO'),
  ),
  v.metadata({ ref: 'QuotePriceDetailVO' }),
)

export type QuotePriceDetailVO = v.InferOutput<typeof QuotePriceDetailVOSchema>

export const QuoteItemDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        chosen_quantity: BigDecimalSchema,
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        item_prices: v.pipe(v.array(QuotePriceDetailVOSchema), v.description('')),
        item_shipping_total: BigDecimalSchema,
        item_tax_total: BigDecimalSchema,
        item_total: BigDecimalSchema,
        reason_for_quote_selection: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reason_for_quote_selection'] }),
        ),
        show_cost_prices_and_markup: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
        spec: SpecBaseVOSchema,
        transactional_item_shipping_total: BigDecimalSchema,
        transactional_item_tax_total: BigDecimalSchema,
        transactional_item_total: BigDecimalSchema,
        vat_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample vat_code'] }),
        ),
        vat_rate: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteItemDetailVO'),
  ),
  v.metadata({ ref: 'QuoteItemDetailVO' }),
)

export type QuoteItemDetailVO = v.InferOutput<typeof QuoteItemDetailVOSchema>

export const QuoteDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample client'] })),
        client_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        creator_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        grand_total: BigDecimalSchema,
        is_show_supplier_information: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
        last_update_by_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        proposed_order_completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        quote_expiration_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quote_items: v.pipe(v.array(QuoteItemDetailVOSchema), v.description('')),
        quote_items_total: BigDecimalSchema,
        quote_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample quote_title'] }),
        ),
        shipping: BigDecimalSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        tax: BigDecimalSchema,
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
        transactional_quote_items_total: BigDecimalSchema,
        transactional_shipping: BigDecimalSchema,
        transactional_tax: BigDecimalSchema,
        vat_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample vat_code'] }),
        ),
        vat_rate: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteDetailVO'),
  ),
  v.metadata({ ref: 'QuoteDetailVO' }),
)

export type QuoteDetailVO = v.InferOutput<typeof QuoteDetailVOSchema>

export const QuoteExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: QuoteDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteExpandVO'),
  ),
  v.metadata({ ref: 'QuoteExpandVO' }),
)

export type QuoteExpandVO = v.InferOutput<typeof QuoteExpandVOSchema>

export const RfqBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        rfq_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfq_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfq_title'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqBaseVO'),
  ),
  v.metadata({ ref: 'RfqBaseVO' }),
)

export type RfqBaseVO = v.InferOutput<typeof RfqBaseVOSchema>

export const QuoteSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        grand_total: BigDecimalSchema,
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quote_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample quote_title'] }),
        ),
        rfq: RfqBaseVOSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteSimpleVO'),
  ),
  v.metadata({ ref: 'QuoteSimpleVO' }),
)

export type QuoteSimpleVO = v.InferOutput<typeof QuoteSimpleVOSchema>

export const QuoteListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(QuoteSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteListVO'),
  ),
  v.metadata({ ref: 'QuoteListVO' }),
)

export type QuoteListVO = v.InferOutput<typeof QuoteListVOSchema>

export const QuoteOfWgLevelSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample currency'] }),
        ),
        grand_total: BigDecimalSchema,
        project: ProjectBaseVOSchema,
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quote_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample quote_title'] }),
        ),
        rfq: RfqBaseVOSchema,
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        transactional_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample transactional_currency'] }),
        ),
        transactional_grand_total: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.QuoteOfWgLevelSimpleVO'),
  ),
  v.metadata({ ref: 'QuoteOfWgLevelSimpleVO' }),
)

export type QuoteOfWgLevelSimpleVO = v.InferOutput<typeof QuoteOfWgLevelSimpleVOSchema>

export const QuotePutPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        action: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample action'] })),
        po_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample po_number'] }),
        ),
        quote_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        state_change_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample state_change_comments'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.QuotePutPersistVO'),
  ),
  v.metadata({ ref: 'QuotePutPersistVO' }),
)

export type QuotePutPersistVO = v.InferOutput<typeof QuotePutPersistVOSchema>

export const RfeItemOptionVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        item_option_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity: BigDecimalSchema,
        quantity_index: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeItemOptionVO'),
  ),
  v.metadata({ ref: 'RfeItemOptionVO' }),
)

export type RfeItemOptionVO = v.InferOutput<typeof RfeItemOptionVOSchema>

export const RfeItemSimpleEXTVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfe_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfe_item_options: v.pipe(v.array(RfeItemOptionVOSchema), v.description('')),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeItemSimpleEXTVO'),
  ),
  v.metadata({ ref: 'RfeItemSimpleEXTVO' }),
)

export type RfeItemSimpleEXTVO = v.InferOutput<typeof RfeItemSimpleEXTVOSchema>

export const RfeSuEstimateSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        supplier_estimates: v.pipe(v.array(EstimateSimpleVOSchema), v.description('')),
        workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeSuEstimateSimpleVO'),
  ),
  v.metadata({ ref: 'RfeSuEstimateSimpleVO' }),
)

export type RfeSuEstimateSimpleVO = v.InferOutput<typeof RfeSuEstimateSimpleVOSchema>

export const RfeDetailsVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        details: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample details'] }),
        ),
        estimate_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        estimators: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['sample estimators'] }))),
          v.description(''),
        ),
        itemized_tax_and_shipping: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        proposed_order_completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        requestor: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample requestor'] }),
        ),
        rfe_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfe_items: v.pipe(v.array(RfeItemSimpleEXTVOSchema), v.description('')),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        submitted_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        supplier_estimates: v.pipe(v.array(RfeSuEstimateSimpleVOSchema), v.description('')),
        title: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample title'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeDetailsVO'),
  ),
  v.metadata({ ref: 'RfeDetailsVO' }),
)

export type RfeDetailsVO = v.InferOutput<typeof RfeDetailsVOSchema>

export const RfeExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: RfeDetailsVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeExpandVO'),
  ),
  v.metadata({ ref: 'RfeExpandVO' }),
)

export type RfeExpandVO = v.InferOutput<typeof RfeExpandVOSchema>

export const RfeItemSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rfe_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeItemSimpleVO'),
  ),
  v.metadata({ ref: 'RfeItemSimpleVO' }),
)

export type RfeItemSimpleVO = v.InferOutput<typeof RfeItemSimpleVOSchema>

export const RfeSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        estimate_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        rfe_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfe_items: v.pipe(v.array(RfeItemSimpleVOSchema), v.description('')),
        rfe_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfe_title'] }),
        ),
        supplier_estimates: v.pipe(v.array(RfeSuEstimateSimpleVOSchema), v.description('')),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeSimpleVO'),
  ),
  v.metadata({ ref: 'RfeSimpleVO' }),
)

export type RfeSimpleVO = v.InferOutput<typeof RfeSimpleVOSchema>

export const RfeListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(RfeSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfeListVO'),
  ),
  v.metadata({ ref: 'RfeListVO' }),
)

export type RfeListVO = v.InferOutput<typeof RfeListVOSchema>

export const RfeSpecPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quantity_1: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_2: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_3: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_4: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_5: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.RfeSpecPO'),
  ),
  v.metadata({ ref: 'RfeSpecPO' }),
)

export type RfeSpecPO = v.InferOutput<typeof RfeSpecPOSchema>

export const RfePOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        details: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample details'] }),
        ),
        estimate_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        proposed_order_completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        rfe_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfe_number'] }),
        ),
        rfe_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfe_title'] }),
        ),
        specs: v.pipe(v.array(RfeSpecPOSchema), v.description('')),
        supplier_user_ids: v.pipe(
          v.array(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.metadata({ examples: ['1'] }),
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.RfePO'),
  ),
  v.metadata({ ref: 'RfePO' }),
)

export type RfePO = v.InferOutput<typeof RfePOSchema>

export const RfqItemBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfq_item_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec: ErgoSpecSimpleVOSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqItemBaseVO'),
  ),
  v.metadata({ ref: 'RfqItemBaseVO' }),
)

export type RfqItemBaseVO = v.InferOutput<typeof RfqItemBaseVOSchema>

export const RfqDetailsVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        proposed_completion_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        quote_due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        quotes: v.pipe(v.array(QuoteBaseVOSchema), v.description('')),
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        recipient_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample recipient_name'] }),
        ),
        requestor_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample requestor_name'] }),
        ),
        rfq_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfq_items: v.pipe(v.array(RfqItemBaseVOSchema), v.description('')),
        rfq_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfq_title'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqDetailsVO'),
  ),
  v.metadata({ ref: 'RfqDetailsVO' }),
)

export type RfqDetailsVO = v.InferOutput<typeof RfqDetailsVOSchema>

export const RfqExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: RfqDetailsVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqExpandVO'),
  ),
  v.metadata({ ref: 'RfqExpandVO' }),
)

export type RfqExpandVO = v.InferOutput<typeof RfqExpandVOSchema>

export const RfqSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        quotes: v.pipe(v.array(QuoteBaseVOSchema), v.description('')),
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        rfq_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        rfq_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample rfq_title'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqSimpleVO'),
  ),
  v.metadata({ ref: 'RfqSimpleVO' }),
)

export type RfqSimpleVO = v.InferOutput<typeof RfqSimpleVOSchema>

export const RfqListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(RfqSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqListVO'),
  ),
  v.metadata({ ref: 'RfqListVO' }),
)

export type RfqListVO = v.InferOutput<typeof RfqListVOSchema>

export const RfqVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        rfq_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RfqVO'),
  ),
  v.metadata({ ref: 'RfqVO' }),
)

export type RfqVO = v.InferOutput<typeof RfqVOSchema>

export const RoleSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        role_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        role_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample role_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RoleSimpleVO'),
  ),
  v.metadata({ ref: 'RoleSimpleVO' }),
)

export type RoleSimpleVO = v.InferOutput<typeof RoleSimpleVOSchema>

export const RoleListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(RoleSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.RoleListVO'),
  ),
  v.metadata({ ref: 'RoleListVO' }),
)

export type RoleListVO = v.InferOutput<typeof RoleListVOSchema>

export const ShipmentRequestBaseVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        city: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample city'] })),
        company_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample company_name'] }),
        ),
        country: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country'] }),
        ),
        country_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country_code'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        description_or_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description_or_title'] }),
        ),
        due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        is_use_spec_packaging: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        line_1: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample line_1'] })),
        line_2: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample line_2'] })),
        line_3: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample line_3'] })),
        location_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        middle_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample middle_name'] }),
        ),
        postal: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample postal'] })),
        proof_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample proof_type'] }),
        ),
        qty_received: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_requested: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_shipped: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        received_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample received_comments'] }),
        ),
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        requested_shipping_carrier: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample requested_shipping_carrier'] }),
        ),
        requested_shipping_method: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample requested_shipping_method'] }),
        ),
        shipped_comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipped_comments'] }),
        ),
        shipped_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        shipped_in_units: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipped_in_uofm: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipped_in_uofm'] }),
        ),
        shipped_shipping_carrier: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipped_shipping_carrier'] }),
        ),
        shipped_shipping_method: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipped_shipping_method'] }),
        ),
        shipping_cost: BigDecimalSchema,
        shipping_instruction: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipping_instruction'] }),
        ),
        state: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample state'] })),
        tax: BigDecimalSchema,
        tracking_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample tracking_number'] }),
        ),
        type: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample type'] })),
        weight: BigDecimalSchema,
        weight_uofm: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample weight_uofm'] }),
        ),
        work_phone_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample work_phone_number'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentRequestBaseVO'),
  ),
  v.metadata({ ref: 'ShipmentRequestBaseVO' }),
)

export type ShipmentRequestBaseVO = v.InferOutput<typeof ShipmentRequestBaseVOSchema>

export const ShipmentDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locations: v.pipe(v.array(ShipmentRequestBaseVOSchema), v.description('')),
        locations_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_received: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_requested: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_shipped: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        shipment_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipment_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipment_status'] }),
        ),
        shipped_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        spec: SpecBaseVOSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentDetailVO'),
  ),
  v.metadata({ ref: 'ShipmentDetailVO' }),
)

export type ShipmentDetailVO = v.InferOutput<typeof ShipmentDetailVOSchema>

export const ShipmentExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: ShipmentDetailVOSchema,
        resut: ShipmentDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentExpandVO'),
  ),
  v.metadata({ ref: 'ShipmentExpandVO' }),
)

export type ShipmentExpandVO = v.InferOutput<typeof ShipmentExpandVOSchema>

export const ShipmentSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        locations_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_received: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_requested: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_shipped: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        shipment_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipment_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipment_status'] }),
        ),
        shipped_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        spec: SpecBaseVOSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentSimpleVO'),
  ),
  v.metadata({ ref: 'ShipmentSimpleVO' }),
)

export type ShipmentSimpleVO = v.InferOutput<typeof ShipmentSimpleVOSchema>

export const ShipmentListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(ShipmentSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentListVO'),
  ),
  v.metadata({ ref: 'ShipmentListVO' }),
)

export type ShipmentListVO = v.InferOutput<typeof ShipmentListVOSchema>

export const ShipmentLocationPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        due_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        qty_received: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_requested: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        qty_shipped: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        received_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        shipped_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        shipping_cost: BigDecimalSchema,
        type: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample type'] })),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPersistVO'),
  ),
  v.metadata({ ref: 'ShipmentLocationPersistVO' }),
)

export type ShipmentLocationPersistVO = v.InferOutput<typeof ShipmentLocationPersistVOSchema>

export const ShipmentLocationPostPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address_line1: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line1'] }),
        ),
        address_line2: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line2'] }),
        ),
        address_line3: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line3'] }),
        ),
        batch_label: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample batch_label'] }),
        ),
        city: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample city'] })),
        company_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample company_name'] }),
        ),
        country_iso_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country_iso_code'] }),
        ),
        delivery_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        description_or_title: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description_or_title'] }),
        ),
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        inner_carton_label: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample inner_carton_label'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        middle_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample middle_name'] }),
        ),
        outer_carton_label: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample outer_carton_label'] }),
        ),
        pallet_lablel: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample pallet_lablel'] }),
        ),
        poof_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample poof_type'] }),
        ),
        postal_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample postal_code'] }),
        ),
        request_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample request_type'] }),
        ),
        requested_quantity: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipment_custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        shipment_request_custom_fields: v.pipe(
          v.array(CustomFieldPersistVOSchema),
          v.description(''),
        ),
        shipping_carrier: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipping_carrier'] }),
        ),
        shipping_instruction: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shipping_instruction'] }),
        ),
        shpping_method: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample shpping_method'] }),
        ),
        spec_ids: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_ids'] }),
        ),
        state: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample state'] })),
        work_phone_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample work_phone_number'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPostPersistVO'),
  ),
  v.metadata({ ref: 'ShipmentLocationPostPersistVO' }),
)

export type ShipmentLocationPostPersistVO = v.InferOutput<
  typeof ShipmentLocationPostPersistVOSchema
>

export const ShipmentLocationsPOSTVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        location_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        shipment_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTVO'),
  ),
  v.metadata({ ref: 'ShipmentLocationsPOSTVO' }),
)

export type ShipmentLocationsPOSTVO = v.InferOutput<typeof ShipmentLocationsPOSTVOSchema>

export const ShipmentLocationsPOSTResultVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(ShipmentLocationsPOSTVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTResultVO'),
  ),
  v.metadata({ ref: 'ShipmentLocationsPOSTResultVO' }),
)

export type ShipmentLocationsPOSTResultVO = v.InferOutput<
  typeof ShipmentLocationsPOSTResultVOSchema
>

export const SpecHTTPStatusVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecHTTPStatusVO'),
  ),
  v.metadata({ ref: 'SpecHTTPStatusVO' }),
)

export type SpecHTTPStatusVO = v.InferOutput<typeof SpecHTTPStatusVOSchema>

export const UofmSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_default: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        uofm_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        uofm_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample uofm_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.UofmSimpleVO'),
  ),
  v.metadata({ ref: 'UofmSimpleVO' }),
)

export type UofmSimpleVO = v.InferOutput<typeof UofmSimpleVOSchema>

type SpecSimpleVOType = {
  client_status?: string | undefined
  create_date?: string | undefined
  created_by?: v.InferOutput<typeof PersonVOSchema> | undefined
  job_id?: number | undefined
  last_updated?: string | undefined
  reference_number?: string | undefined
  spec_id?: number | undefined
  spec_name?: string | undefined
  spec_options_complete?: SpecSimpleVOType[] | undefined
  supplier_status?: string | undefined
  uofms?: v.InferOutput<typeof UofmSimpleVOSchema>[] | undefined
  user_state?: string | undefined
}

export const SpecSimpleVOSchema: v.GenericSchema<SpecSimpleVOType> = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_status'] }),
        ),
        create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        created_by: PersonVOSchema,
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        last_updated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        spec_options_complete: v.pipe(v.array(v.lazy(() => SpecSimpleVOSchema)), v.description('')),
        supplier_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_status'] }),
        ),
        uofms: v.pipe(v.array(UofmSimpleVOSchema), v.description('')),
        user_state: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample user_state'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecSimpleVO'),
  ),
  v.metadata({ ref: 'SpecSimpleVO' }),
)

export type SpecSimpleVO = v.InferOutput<typeof SpecSimpleVOSchema>

export const SpecListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(SpecSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecListVO'),
  ),
  v.metadata({ ref: 'SpecListVO' }),
)

export type SpecListVO = v.InferOutput<typeof SpecListVOSchema>

export const SpecVersionPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        qty: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.SpecVersionPersistVO'),
  ),
  v.metadata({ ref: 'SpecVersionPersistVO' }),
)

export type SpecVersionPersistVO = v.InferOutput<typeof SpecVersionPersistVOSchema>

export const SpecPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        jsonBody: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        product_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_1: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_2: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_3: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_4: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_5: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        sku: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        spec_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        versions: v.pipe(v.array(SpecVersionPersistVOSchema), v.description('')),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.SpecPersistVO'),
  ),
  v.metadata({ ref: 'SpecPersistVO' }),
)

export type SpecPersistVO = v.InferOutput<typeof SpecPersistVOSchema>

export const SpecSimplestVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecSimplestVO'),
  ),
  v.metadata({ ref: 'SpecSimplestVO' }),
)

export type SpecSimplestVO = v.InferOutput<typeof SpecSimplestVOSchema>

export const SpecTypeVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spec_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_type_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_type_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecTypeVO'),
  ),
  v.metadata({ ref: 'SpecTypeVO' }),
)

export type SpecTypeVO = v.InferOutput<typeof SpecTypeVOSchema>

export const SpecTemplateDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_by: PersonVOSchema,
        created_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        is_active: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_externally_published: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
        is_locked: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        product_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample product_type'] }),
        ),
        product_type_info: ProductTypeVOSchema,
        spec_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_template_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_template_name'] }),
        ),
        spec_type: SpecTypeVOSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecTemplateDetailVO'),
  ),
  v.metadata({ ref: 'SpecTemplateDetailVO' }),
)

export type SpecTemplateDetailVO = v.InferOutput<typeof SpecTemplateDetailVOSchema>

export const SpecTemplateExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: SpecTemplateDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecTemplateExpandVO'),
  ),
  v.metadata({ ref: 'SpecTemplateExpandVO' }),
)

export type SpecTemplateExpandVO = v.InferOutput<typeof SpecTemplateExpandVOSchema>

export const SpecTemplateSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        created_by: PersonVOSchema,
        created_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        is_active: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_externally_published: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
        is_locked: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        spec_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_template_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_template_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecTemplateSimpleVO'),
  ),
  v.metadata({ ref: 'SpecTemplateSimpleVO' }),
)

export type SpecTemplateSimpleVO = v.InferOutput<typeof SpecTemplateSimpleVOSchema>

export const SpecTemplateListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(SpecTemplateSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecTemplateListVO'),
  ),
  v.metadata({ ref: 'SpecTemplateListVO' }),
)

export type SpecTemplateListVO = v.InferOutput<typeof SpecTemplateListVOSchema>

export const SpecTypeFieldsVOSchema = v.pipe(
  v.pipe(v.any(), v.description('Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsVO')),
  v.metadata({ ref: 'SpecTypeFieldsVO' }),
)

export type SpecTypeFieldsVO = v.InferOutput<typeof SpecTypeFieldsVOSchema>

export const SpecTypeFieldsListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: SpecTypeFieldsVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsListVO'),
  ),
  v.metadata({ ref: 'SpecTypeFieldsListVO' }),
)

export type SpecTypeFieldsListVO = v.InferOutput<typeof SpecTypeFieldsListVOSchema>

export const SpecTypePersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        prdType_labels: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['sample prdType_labels'] }))),
          v.description(''),
        ),
        spec_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.SpecTypePersistVO'),
  ),
  v.metadata({ ref: 'SpecTypePersistVO' }),
)

export type SpecTypePersistVO = v.InferOutput<typeof SpecTypePersistVOSchema>

export const SpecUpdatePersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        inks_and_paper: v.pipe(v.array(PropertyPersistVOSchema), v.description('')),
        product_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_1: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_2: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_3: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_4: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_5: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        sku: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecUpdatePersistVO'),
  ),
  v.metadata({ ref: 'SpecUpdatePersistVO' }),
)

export type SpecUpdatePersistVO = v.InferOutput<typeof SpecUpdatePersistVOSchema>

export const SpecVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SpecVO'),
  ),
  v.metadata({ ref: 'SpecVO' }),
)

export type SpecVO = v.InferOutput<typeof SpecVOSchema>

export const SupplierWorkgroupBasicVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bu_supplier_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        bu_supplier_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample bu_supplier_workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupBasicVO'),
  ),
  v.metadata({ ref: 'SupplierWorkgroupBasicVO' }),
)

export type SupplierWorkgroupBasicVO = v.InferOutput<typeof SupplierWorkgroupBasicVOSchema>

export const SupplierWorkgroupDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        additional_workgroups_contain_same_supplier: v.pipe(
          v.array(SupplierWorkgroupBasicVOSchema),
          v.description(''),
        ),
        bu_supplier_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        bu_supplier_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample bu_supplier_workgroup_name'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_workgroup_name'] }),
        ),
        is_approved: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        supplier_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_code'] }),
        ),
        supplier_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        supplier_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupDetailVO'),
  ),
  v.metadata({ ref: 'SupplierWorkgroupDetailVO' }),
)

export type SupplierWorkgroupDetailVO = v.InferOutput<typeof SupplierWorkgroupDetailVOSchema>

export const SupplierWorkgroupExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: SupplierWorkgroupDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupExpandVO'),
  ),
  v.metadata({ ref: 'SupplierWorkgroupExpandVO' }),
)

export type SupplierWorkgroupExpandVO = v.InferOutput<typeof SupplierWorkgroupExpandVOSchema>

export const SupplierWorkgroupSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        bu_supplier_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        bu_supplier_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample bu_supplier_workgroup_name'] }),
        ),
        client_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        client_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_workgroup_name'] }),
        ),
        is_approved: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        supplier_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_code'] }),
        ),
        supplier_workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        supplier_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupSimpleVO'),
  ),
  v.metadata({ ref: 'SupplierWorkgroupSimpleVO' }),
)

export type SupplierWorkgroupSimpleVO = v.InferOutput<typeof SupplierWorkgroupSimpleVOSchema>

export const SupplierWorkgroupListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(SupplierWorkgroupSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.SupplierWorkgroupListVO'),
  ),
  v.metadata({ ref: 'SupplierWorkgroupListVO' }),
)

export type SupplierWorkgroupListVO = v.InferOutput<typeof SupplierWorkgroupListVOSchema>

export const TaskCreatedVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.ne.TaskCreatedVO'),
  ),
  v.metadata({ ref: 'TaskCreatedVO' }),
)

export type TaskCreatedVO = v.InferOutput<typeof TaskCreatedVOSchema>

export const TaskDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actual_duration: BigDecimalSchema,
        actual_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        actual_hours: BigDecimalSchema,
        actual_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        assign_to: PersonVOSchema,
        baseline_duration: BigDecimalSchema,
        baseline_end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        baseline_start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        creator_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample creator_workgroup_name'] }),
        ),
        current_duration: BigDecimalSchema,
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        is_milestone: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_by: PersonVOSchema,
        mod_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        percent_complete: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        plan_duration: BigDecimalSchema,
        plan_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        plan_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        priority: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample priority'] }),
        ),
        requested_by: PersonVOSchema,
        schedule_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample schedule_code'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_name'] }),
        ),
        task_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_type'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskDetailVO'),
  ),
  v.metadata({ ref: 'TaskDetailVO' }),
)

export type TaskDetailVO = v.InferOutput<typeof TaskDetailVOSchema>

export const TaskDetailWorkgroupLevelVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actual_duration: BigDecimalSchema,
        actual_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        actual_hours: BigDecimalSchema,
        actual_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        assign_to: PersonVOSchema,
        baseline_duration: BigDecimalSchema,
        baseline_end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        baseline_start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        creator_workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample creator_workgroup_name'] }),
        ),
        current_duration: BigDecimalSchema,
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        is_milestone: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_by: PersonVOSchema,
        mod_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        percent_complete: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        plan_duration: BigDecimalSchema,
        plan_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        plan_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        priority: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample priority'] }),
        ),
        project: ProjectBaseVOSchema,
        requested_by: PersonVOSchema,
        schedule_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample schedule_code'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_name'] }),
        ),
        task_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_type'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskDetailWorkgroupLevelVO'),
  ),
  v.metadata({ ref: 'TaskDetailWorkgroupLevelVO' }),
)

export type TaskDetailWorkgroupLevelVO = v.InferOutput<typeof TaskDetailWorkgroupLevelVOSchema>

export const TaskExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: TaskDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskExpandVO'),
  ),
  v.metadata({ ref: 'TaskExpandVO' }),
)

export type TaskExpandVO = v.InferOutput<typeof TaskExpandVOSchema>

export const TaskExpandWorkgroupLevelVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: TaskDetailWorkgroupLevelVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskExpandWorkgroupLevelVO'),
  ),
  v.metadata({ ref: 'TaskExpandWorkgroupLevelVO' }),
)

export type TaskExpandWorkgroupLevelVO = v.InferOutput<typeof TaskExpandWorkgroupLevelVOSchema>

export const TaskSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actual_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        actual_hours: BigDecimalSchema,
        actual_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        assign_to: PersonVOSchema,
        baseline_duration: BigDecimalSchema,
        baseline_end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        baseline_start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        current_duration: BigDecimalSchema,
        is_milestone: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        mod_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        plan_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        plan_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        priority: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample priority'] }),
        ),
        schedule_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample schedule_code'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_name'] }),
        ),
        task_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_type'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskSimpleVO'),
  ),
  v.metadata({ ref: 'TaskSimpleVO' }),
)

export type TaskSimpleVO = v.InferOutput<typeof TaskSimpleVOSchema>

export const TaskListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TaskSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskListVO'),
  ),
  v.metadata({ ref: 'TaskListVO' }),
)

export type TaskListVO = v.InferOutput<typeof TaskListVOSchema>

export const TaskPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actual_duration: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        actual_duration_hour: v.pipe(
          v.number(),
          v.description(''),
          v.metadata({ examples: ['1.1'] }),
        ),
        actual_end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        actual_start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        assign_to_user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        comments: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample comments'] }),
        ),
        contributors: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample contributors'] }),
        ),
        custom_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        name: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample name'] })),
        percentage_complete: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        priority: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        revised_duration: v.pipe(v.number(), v.description(''), v.metadata({ examples: ['1.1'] })),
        revised_duration_hour: v.pipe(
          v.number(),
          v.description(''),
          v.metadata({ examples: ['1.1'] }),
        ),
        revised_end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        revised_start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.TaskPersistVO'),
  ),
  v.metadata({ ref: 'TaskPersistVO' }),
)

export type TaskPersistVO = v.InferOutput<typeof TaskPersistVOSchema>

export const TaskPriorityVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        task_priority_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_priority_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_priority_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskPriorityVO'),
  ),
  v.metadata({ ref: 'TaskPriorityVO' }),
)

export type TaskPriorityVO = v.InferOutput<typeof TaskPriorityVOSchema>

export const TaskPriorityListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TaskPriorityVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskPriorityListVO'),
  ),
  v.metadata({ ref: 'TaskPriorityListVO' }),
)

export type TaskPriorityListVO = v.InferOutput<typeof TaskPriorityListVOSchema>

export const TaskStatusVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        task_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_status_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_status_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskStatusVO'),
  ),
  v.metadata({ ref: 'TaskStatusVO' }),
)

export type TaskStatusVO = v.InferOutput<typeof TaskStatusVOSchema>

export const TaskStatusListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TaskStatusVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskStatusListVO'),
  ),
  v.metadata({ ref: 'TaskStatusListVO' }),
)

export type TaskStatusListVO = v.InferOutput<typeof TaskStatusListVOSchema>

export const TaskTimeCardVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskTimeCardVO'),
  ),
  v.metadata({ ref: 'TaskTimeCardVO' }),
)

export type TaskTimeCardVO = v.InferOutput<typeof TaskTimeCardVOSchema>

export const TaskTypeSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        task_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_type'] }),
        ),
        task_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskTypeSimpleVO'),
  ),
  v.metadata({ ref: 'TaskTypeSimpleVO' }),
)

export type TaskTypeSimpleVO = v.InferOutput<typeof TaskTypeSimpleVOSchema>

export const TaskTypeListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TaskTypeSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskTypeListVO'),
  ),
  v.metadata({ ref: 'TaskTypeListVO' }),
)

export type TaskTypeListVO = v.InferOutput<typeof TaskTypeListVOSchema>

export const TaskWorkgroupLevelSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        actual_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        actual_hours: BigDecimalSchema,
        actual_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        assign_to: PersonVOSchema,
        baseline_duration: BigDecimalSchema,
        baseline_end_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        baseline_start_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        current_duration: BigDecimalSchema,
        is_milestone: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        mod_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        plan_end: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        plan_start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        priority: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample priority'] }),
        ),
        project: ProjectBaseVOSchema,
        schedule_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample schedule_code'] }),
        ),
        status: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample status'] })),
        task_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        task_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_name'] }),
        ),
        task_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_type'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelSimpleVO'),
  ),
  v.metadata({ ref: 'TaskWorkgroupLevelSimpleVO' }),
)

export type TaskWorkgroupLevelSimpleVO = v.InferOutput<typeof TaskWorkgroupLevelSimpleVOSchema>

export const TaskWorkgroupLevelListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TaskWorkgroupLevelSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelListVO'),
  ),
  v.metadata({ ref: 'TaskWorkgroupLevelListVO' }),
)

export type TaskWorkgroupLevelListVO = v.InferOutput<typeof TaskWorkgroupLevelListVOSchema>

export const TeamMemberBaseInfVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
        teammember_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamMemberBaseInfVO'),
  ),
  v.metadata({ ref: 'TeamMemberBaseInfVO' }),
)

export type TeamMemberBaseInfVO = v.InferOutput<typeof TeamMemberBaseInfVOSchema>

export const TeamMemberSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        company_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample company_name'] }),
        ),
        name: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample name'] })),
        phone: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample phone'] })),
        role: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample role'] })),
        teammember_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamMemberSimpleVO'),
  ),
  v.metadata({ ref: 'TeamMemberSimpleVO' }),
)

export type TeamMemberSimpleVO = v.InferOutput<typeof TeamMemberSimpleVOSchema>

export const TeamMemberListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TeamMemberSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamMemberListVO'),
  ),
  v.metadata({ ref: 'TeamMemberListVO' }),
)

export type TeamMemberListVO = v.InferOutput<typeof TeamMemberListVOSchema>

export const TeamMemberPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        role_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        team_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.TeamMemberPO'),
  ),
  v.metadata({ ref: 'TeamMemberPO' }),
)

export type TeamMemberPO = v.InferOutput<typeof TeamMemberPOSchema>

export const UserPersonVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        middle_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample middle_name'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.UserPersonVO'),
  ),
  v.metadata({ ref: 'UserPersonVO' }),
)

export type UserPersonVO = v.InferOutput<typeof UserPersonVOSchema>

export const TeamTemplateItemVOSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ role: RoleSimpleVOSchema, user: UserPersonVOSchema })),
    v.description('Java type: com.noosh.nooshapi.vo.TeamTemplateItemVO'),
  ),
  v.metadata({ ref: 'TeamTemplateItemVO' }),
)

export type TeamTemplateItemVO = v.InferOutput<typeof TeamTemplateItemVOSchema>

export const TeamTemplateDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        team_teample_item: v.pipe(v.array(TeamTemplateItemVOSchema), v.description('')),
        team_template_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        team_template_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample team_template_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamTemplateDetailVO'),
  ),
  v.metadata({ ref: 'TeamTemplateDetailVO' }),
)

export type TeamTemplateDetailVO = v.InferOutput<typeof TeamTemplateDetailVOSchema>

export const TeamTemplateExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: TeamTemplateDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamTemplateExpandVO'),
  ),
  v.metadata({ ref: 'TeamTemplateExpandVO' }),
)

export type TeamTemplateExpandVO = v.InferOutput<typeof TeamTemplateExpandVOSchema>

export const TeamTemplateListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TeamTemplateSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TeamTemplateListVO'),
  ),
  v.metadata({ ref: 'TeamTemplateListVO' }),
)

export type TeamTemplateListVO = v.InferOutput<typeof TeamTemplateListVOSchema>

export const TimeCardLineVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        activity_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample activity_name'] }),
        ),
        day1_hours_spent: BigDecimalSchema,
        day2_hours_spent: BigDecimalSchema,
        day3_hours_spent: BigDecimalSchema,
        day4_hours_spent: BigDecimalSchema,
        day5_hours_spent: BigDecimalSchema,
        day6_hours_spent: BigDecimalSchema,
        day7_hours_spent: BigDecimalSchema,
        project: ProjectTimeCardVOSchema,
        task: TaskTimeCardVOSchema,
        time_card_line_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        total_hours_spent: BigDecimalSchema,
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TimeCardLineVO'),
  ),
  v.metadata({ ref: 'TimeCardLineVO' }),
)

export type TimeCardLineVO = v.InferOutput<typeof TimeCardLineVOSchema>

export const TimeCardDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        billable_hours: BigDecimalSchema,
        is_submit: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        no_of_workdays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        nonbillable_hours: BigDecimalSchema,
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        time_card_line: v.pipe(v.array(TimeCardLineVOSchema), v.description('')),
        timecard_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        total_hours: BigDecimalSchema,
        week_beginning: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TimeCardDetailVO'),
  ),
  v.metadata({ ref: 'TimeCardDetailVO' }),
)

export type TimeCardDetailVO = v.InferOutput<typeof TimeCardDetailVOSchema>

export const TimeCardSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_submit: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        no_of_workdays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        timecard_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        total_hours: BigDecimalSchema,
        week_beginning: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TimeCardSimpleVO'),
  ),
  v.metadata({ ref: 'TimeCardSimpleVO' }),
)

export type TimeCardSimpleVO = v.InferOutput<typeof TimeCardSimpleVOSchema>

export const TimeCardListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(TimeCardSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TimeCardListVO'),
  ),
  v.metadata({ ref: 'TimeCardListVO' }),
)

export type TimeCardListVO = v.InferOutput<typeof TimeCardListVOSchema>

export const TimeCardReceivedDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        billable_hours: BigDecimalSchema,
        is_submit: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        last_updated_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        no_of_workdays: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        nonbillable_hours: BigDecimalSchema,
        owner: PersonVOSchema,
        submit_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        time_card_line: v.pipe(v.array(TimeCardLineVOSchema), v.description('')),
        timecard_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        total_hours: BigDecimalSchema,
        week_beginning: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.TimeCardReceivedDetailVO'),
  ),
  v.metadata({ ref: 'TimeCardReceivedDetailVO' }),
)

export type TimeCardReceivedDetailVO = v.InferOutput<typeof TimeCardReceivedDetailVOSchema>

export const UserDetailsVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address: MapSchema,
        company_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample company_name'] }),
        ),
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        fax_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample fax_number'] }),
        ),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        locale: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample locale'] })),
        middle_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample middle_name'] }),
        ),
        organization: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample organization'] }),
        ),
        phone_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample phone_number'] }),
        ),
        time_zone: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample time_zone'] }),
        ),
        title: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample title'] })),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.UserDetailsVO'),
  ),
  v.metadata({ ref: 'UserDetailsVO' }),
)

export type UserDetailsVO = v.InferOutput<typeof UserDetailsVOSchema>

export const UserDetailsExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: UserDetailsVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.UserDetailsExpandVO'),
  ),
  v.metadata({ ref: 'UserDetailsExpandVO' }),
)

export type UserDetailsExpandVO = v.InferOutput<typeof UserDetailsExpandVOSchema>

export const V1x1SpecPamAndAttPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attribute_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        attribute_value: ObjectSchema,
        label: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample label'] })),
        param_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        param_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample param_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1SpecPamAndAttPO'),
  ),
  v.metadata({ ref: 'V1x1SpecPamAndAttPO' }),
)

export type V1x1SpecPamAndAttPO = v.InferOutput<typeof V1x1SpecPamAndAttPOSchema>

export const V1x1ProperyPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        property_attributes: v.pipe(v.array(V1x1SpecPamAndAttPOSchema), v.description('')),
        property_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        property_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample property_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1ProperyPO'),
  ),
  v.metadata({ ref: 'V1x1ProperyPO' }),
)

export type V1x1ProperyPO = v.InferOutput<typeof V1x1ProperyPOSchema>

export const V1X1SpecUpdatingPOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        first_level_custom_fields: V1x1ProperyPOSchema,
        header_custom_fields: V1x1ProperyPOSchema,
        product_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_1: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_2: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_3: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_4: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_5: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        second_level_custom_fields: v.pipe(v.array(V1x1ProperyPOSchema), v.description('')),
        sku: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        spec_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        versions: v.pipe(v.array(SpecVersionPersistVOSchema), v.description('')),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1X1SpecUpdatingPO'),
  ),
  v.metadata({ ref: 'V1X1SpecUpdatingPO' }),
)

export type V1X1SpecUpdatingPO = v.InferOutput<typeof V1X1SpecUpdatingPOSchema>

export const V1x1InvitedTeamMemberVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        role: RoleSimpleVOSchema,
        team_member_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        user: UserPersonVOSchema,
        was_invited_before: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberVO'),
  ),
  v.metadata({ ref: 'V1x1InvitedTeamMemberVO' }),
)

export type V1x1InvitedTeamMemberVO = v.InferOutput<typeof V1x1InvitedTeamMemberVOSchema>

export const V1x1InvitedTeamMemberResultsVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(V1x1InvitedTeamMemberVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberResultsVO'),
  ),
  v.metadata({ ref: 'V1x1InvitedTeamMemberResultsVO' }),
)

export type V1x1InvitedTeamMemberResultsVO = v.InferOutput<
  typeof V1x1InvitedTeamMemberResultsVOSchema
>

export const V1x1SpecPamAndAttVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        attribute_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        attribute_value: ObjectSchema,
        label: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample label'] })),
        param_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        param_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample param_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecPamAndAttVO'),
  ),
  v.metadata({ ref: 'V1x1SpecPamAndAttVO' }),
)

export type V1x1SpecPamAndAttVO = v.InferOutput<typeof V1x1SpecPamAndAttVOSchema>

export const V1x1ProperyVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        property_attributes: v.pipe(v.array(V1x1SpecPamAndAttVOSchema), v.description('')),
        property_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        property_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample property_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.V1x1ProperyVO'),
  ),
  v.metadata({ ref: 'V1x1ProperyVO' }),
)

export type V1x1ProperyVO = v.InferOutput<typeof V1x1ProperyVOSchema>

export const V1x1SpecDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        client_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample client_status'] }),
        ),
        create_date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        created_by: PersonVOSchema,
        first_level_custom_fields: V1x1ProperyVOSchema,
        header_custom_fields: V1x1ProperyVOSchema,
        job_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        last_updated: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(''),
        ),
        product_type: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample product_type'] }),
        ),
        product_type_info: ProductTypeVOSchema,
        quantity_1: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_2: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_3: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_4: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        quantity_5: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        reference_number: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample reference_number'] }),
        ),
        second_level_custom_fields: v.pipe(v.array(V1x1ProperyVOSchema), v.description('')),
        sku: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample sku'] })),
        spec_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        spec_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample spec_name'] }),
        ),
        spec_options: v.pipe(v.array(SpecSimplestVOSchema), v.description('')),
        spec_options_complete: v.pipe(v.array(SpecSimpleVOSchema), v.description('')),
        spec_original: SpecSimplestVOSchema,
        spec_type: SpecTypeVOSchema,
        supplier_status: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample supplier_status'] }),
        ),
        uofms: v.pipe(v.array(UofmSimpleVOSchema), v.description('')),
        user_state: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample user_state'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecDetailVO'),
  ),
  v.metadata({ ref: 'V1x1SpecDetailVO' }),
)

export type V1x1SpecDetailVO = v.InferOutput<typeof V1x1SpecDetailVOSchema>

export const V1x1SpecExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: V1x1SpecDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecExpandVO'),
  ),
  v.metadata({ ref: 'V1x1SpecExpandVO' }),
)

export type V1x1SpecExpandVO = v.InferOutput<typeof V1x1SpecExpandVOSchema>

export const WgSpecPrdTypeRegPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        enableDifferentiatePrdTypePreference: v.pipe(
          v.boolean(),
          v.description(''),
          v.metadata({ examples: ['false'] }),
        ),
        spec_prdType_list: v.pipe(v.array(SpecTypePersistVOSchema), v.description('')),
      }),
    ),
    v.description('Java type: com.noosh.domain.nooshapi.persist.vo.WgSpecPrdTypeRegPersistVO'),
  ),
  v.metadata({ ref: 'WgSpecPrdTypeRegPersistVO' }),
)

export type WgSpecPrdTypeRegPersistVO = v.InferOutput<typeof WgSpecPrdTypeRegPersistVOSchema>

export const WgTaskStatusVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample description'] }),
        ),
        is_active: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        is_default: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        task_status_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample task_status_name'] }),
        ),
        tasks_status_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WgTaskStatusVO'),
  ),
  v.metadata({ ref: 'WgTaskStatusVO' }),
)

export type WgTaskStatusVO = v.InferOutput<typeof WgTaskStatusVOSchema>

export const WgTaskStatusListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(WgTaskStatusVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WgTaskStatusListVO'),
  ),
  v.metadata({ ref: 'WgTaskStatusListVO' }),
)

export type WgTaskStatusListVO = v.InferOutput<typeof WgTaskStatusListVOSchema>

export const WorkgroupAttributeVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_checked: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        label: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample label'] })),
        product_type_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupAttributeVO'),
  ),
  v.metadata({ ref: 'WorkgroupAttributeVO' }),
)

export type WorkgroupAttributeVO = v.InferOutput<typeof WorkgroupAttributeVOSchema>

export const WorkgroupAttributeListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: v.pipe(v.array(WorkgroupAttributeVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupAttributeListVO'),
  ),
  v.metadata({ ref: 'WorkgroupAttributeListVO' }),
)

export type WorkgroupAttributeListVO = v.InferOutput<typeof WorkgroupAttributeListVOSchema>

export const WorkgroupDetailVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address_line1: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line1'] }),
        ),
        address_line2: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line2'] }),
        ),
        address_line3: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line3'] }),
        ),
        city: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample city'] })),
        country: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country'] }),
        ),
        country_code: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country_code'] }),
        ),
        custom_fields: v.pipe(v.array(PropertyPaAndAttVOSchema), v.description('')),
        default_currency: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample default_currency'] }),
        ),
        portal: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample portal'] })),
        postal: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample postal'] })),
        state: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample state'] })),
        workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupDetailVO'),
  ),
  v.metadata({ ref: 'WorkgroupDetailVO' }),
)

export type WorkgroupDetailVO = v.InferOutput<typeof WorkgroupDetailVOSchema>

export const WorkgroupExpandVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        result: WorkgroupDetailVOSchema,
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupExpandVO'),
  ),
  v.metadata({ ref: 'WorkgroupExpandVO' }),
)

export type WorkgroupExpandVO = v.InferOutput<typeof WorkgroupExpandVOSchema>

export const WorkgroupHTTPStatusVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
        workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupHTTPStatusVO'),
  ),
  v.metadata({ ref: 'WorkgroupHTTPStatusVO' }),
)

export type WorkgroupHTTPStatusVO = v.InferOutput<typeof WorkgroupHTTPStatusVOSchema>

export const WorkgroupSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        is_default: v.pipe(v.boolean(), v.description(''), v.metadata({ examples: ['false'] })),
        parent_workgroup: WorkgroupBaseVOSchema,
        workgroup_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupSimpleVO'),
  ),
  v.metadata({ ref: 'WorkgroupSimpleVO' }),
)

export type WorkgroupSimpleVO = v.InferOutput<typeof WorkgroupSimpleVOSchema>

export const WorkgroupListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(WorkgroupSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupListVO'),
  ),
  v.metadata({ ref: 'WorkgroupListVO' }),
)

export type WorkgroupListVO = v.InferOutput<typeof WorkgroupListVOSchema>

export const WorkgroupMembersSimpleVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        email: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample email'] })),
        first_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample first_name'] }),
        ),
        last_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample last_name'] }),
        ),
        user_id: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupMembersSimpleVO'),
  ),
  v.metadata({ ref: 'WorkgroupMembersSimpleVO' }),
)

export type WorkgroupMembersSimpleVO = v.InferOutput<typeof WorkgroupMembersSimpleVOSchema>

export const WorkgroupMembersListVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        results: v.pipe(v.array(WorkgroupMembersSimpleVOSchema), v.description('')),
        status_code: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        status_reason: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample status_reason'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupMembersListVO'),
  ),
  v.metadata({ ref: 'WorkgroupMembersListVO' }),
)

export type WorkgroupMembersListVO = v.InferOutput<typeof WorkgroupMembersListVOSchema>

export const WorkgroupUpdPersistVOSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        address_line1: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line1'] }),
        ),
        address_line2: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line2'] }),
        ),
        address_line3: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample address_line3'] }),
        ),
        city: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample city'] })),
        country: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample country'] }),
        ),
        custom_fields: v.pipe(v.array(CustomFieldPersistVOSchema), v.description('')),
        decimal_places: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(''),
          v.metadata({ examples: ['1'] }),
        ),
        postal: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample postal'] })),
        state: v.pipe(v.string(), v.description(''), v.metadata({ examples: ['sample state'] })),
        workgroup_name: v.pipe(
          v.string(),
          v.description(''),
          v.metadata({ examples: ['sample workgroup_name'] }),
        ),
      }),
    ),
    v.description('Java type: com.noosh.nooshapi.vo.WorkgroupUpdPersistVO'),
  ),
  v.metadata({ ref: 'WorkgroupUpdPersistVO' }),
)

export type WorkgroupUpdPersistVO = v.InferOutput<typeof WorkgroupUpdPersistVOSchema>

export const HTTPBASICSecurityScheme = { scheme: 'basic', type: 'http' }

export const OrderUpdPersistVORequestBody = {
  content: {
    'application/json': { schema: resolver(OrderUpdPersistVOSchema) },
    'application/x-json-smile': { schema: resolver(OrderUpdPersistVOSchema) },
    'application/x-yaml': { schema: resolver(OrderUpdPersistVOSchema) },
    'application/xml': { schema: resolver(OrderUpdPersistVOSchema) },
    'text/csv': { schema: resolver(OrderUpdPersistVOSchema) },
    'text/x-yaml': { schema: resolver(OrderUpdPersistVOSchema) },
    'text/xml': { schema: resolver(OrderUpdPersistVOSchema) },
  },
}
export const ProjectPersistVORequestBody = {
  content: {
    'application/json': { schema: resolver(ProjectPersistVOSchema) },
    'application/x-json-smile': { schema: resolver(ProjectPersistVOSchema) },
    'application/x-yaml': { schema: resolver(ProjectPersistVOSchema) },
    'application/xml': { schema: resolver(ProjectPersistVOSchema) },
    'text/csv': { schema: resolver(ProjectPersistVOSchema) },
    'text/x-yaml': { schema: resolver(ProjectPersistVOSchema) },
    'text/xml': { schema: resolver(ProjectPersistVOSchema) },
  },
}
