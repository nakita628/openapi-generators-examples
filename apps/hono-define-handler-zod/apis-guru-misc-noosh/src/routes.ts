import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const TeamTemplateSimpleVOSchema = z
  .object({
    team_template_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    team_template_name: z
      .string()
      .meta({ description: '', examples: ['sample team_template_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateSimpleVO' })

export type TeamTemplateSimpleVO = z.infer<typeof TeamTemplateSimpleVOSchema>

export const AutomaticInvitationVOSchema = z
  .object({
    automatic_invitation_type_name: z
      .string()
      .meta({ description: '', examples: ['sample automatic_invitation_type_name'] })
      .exactOptional(),
    team_template: TeamTemplateSimpleVOSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationVO' })

export type AutomaticInvitationVO = z.infer<typeof AutomaticInvitationVOSchema>

export const AutomaticInvitationsListVOSchema = z
  .object({
    results: z.array(AutomaticInvitationVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationsListVO' })

export type AutomaticInvitationsListVO = z.infer<typeof AutomaticInvitationsListVOSchema>

export const BigDecimalSchema = z.any().meta({ description: 'Java type: java.math.BigDecimal' })

export type BigDecimal = z.infer<typeof BigDecimalSchema>

export const BreakoutVOSchema = z
  .object({
    breakout_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    breakout_name: z
      .string()
      .meta({ description: '', examples: ['sample breakout_name'] })
      .exactOptional(),
    breakout_pre_markup: BigDecimalSchema.exactOptional(),
    breakout_price: BigDecimalSchema.exactOptional(),
    transactional_breakout_pre_markup: BigDecimalSchema.exactOptional(),
    transactional_breakout_price: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.BreakoutVO' })

export type BreakoutVO = z.infer<typeof BreakoutVOSchema>

export const PropertyPaAndAttVOSchema = z
  .object({
    date_value: z.iso.date().meta({ description: '' }).exactOptional(),
    number_value: BigDecimalSchema.exactOptional(),
    param_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    param_name: z
      .string()
      .meta({ description: '', examples: ['sample param_name'] })
      .exactOptional(),
    property_attribute_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    string_value: z
      .string()
      .meta({ description: '', examples: ['sample string_value'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.PropertyPaAndAttVO' })

export type PropertyPaAndAttVO = z.infer<typeof PropertyPaAndAttVOSchema>

export const ClientWorkgroupDetailVOSchema = z
  .object({
    client_ac_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample client_workgroup_name'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    margin_percent: BigDecimalSchema.exactOptional(),
    markup: BigDecimalSchema.exactOptional(),
    markup_percent: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupDetailVO' })

export type ClientWorkgroupDetailVO = z.infer<typeof ClientWorkgroupDetailVOSchema>

export const ClientWorkgroupExpandVOSchema = z
  .object({
    result: ClientWorkgroupDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupExpandVO' })

export type ClientWorkgroupExpandVO = z.infer<typeof ClientWorkgroupExpandVOSchema>

export const ClientWorkgroupSimpleVOSchema = z
  .object({
    client_ac_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample client_workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupSimpleVO' })

export type ClientWorkgroupSimpleVO = z.infer<typeof ClientWorkgroupSimpleVOSchema>

export const ClientWorkgroupListVOSchema = z
  .object({
    results: z.array(ClientWorkgroupSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupListVO' })

export type ClientWorkgroupListVO = z.infer<typeof ClientWorkgroupListVOSchema>

export const ContactUserVOSchema = z
  .object({
    role_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] }),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] }),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ContactUserVO' })

export type ContactUserVO = z.infer<typeof ContactUserVOSchema>

export const ContactsSimpleVOSchema = z
  .object({
    address: z
      .string()
      .meta({ description: '', examples: ['sample address'] })
      .exactOptional(),
    company_name: z
      .string()
      .meta({ description: '', examples: ['sample company_name'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    primary_phone: z
      .string()
      .meta({ description: '', examples: ['sample primary_phone'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ContactsSimpleVO' })

export type ContactsSimpleVO = z.infer<typeof ContactsSimpleVOSchema>

export const ContactsListVOSchema = z
  .object({
    results: z.array(ContactsSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ContactsListVO' })

export type ContactsListVO = z.infer<typeof ContactsListVOSchema>

export const CountryVOSchema = z
  .object({
    constant_token: z
      .string()
      .meta({ description: '', examples: ['sample constant_token'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: '', examples: ['sample country'] })
      .exactOptional(),
    country_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.CountryVO' })

export type CountryVO = z.infer<typeof CountryVOSchema>

export const CountryListVOSchema = z
  .object({
    result: z.array(CountryVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.CountryListVO' })

export type CountryListVO = z.infer<typeof CountryListVOSchema>

export const CustomFieldPersistVOSchema = z
  .object({
    date_value: z.iso.date().meta({ description: '' }).exactOptional(),
    number_value: BigDecimalSchema.exactOptional(),
    param_name: z
      .string()
      .meta({ description: '', examples: ['sample param_name'] })
      .exactOptional(),
    string_value: z
      .string()
      .meta({ description: '', examples: ['sample string_value'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.CustomFieldPersistVO' })

export type CustomFieldPersistVO = z.infer<typeof CustomFieldPersistVOSchema>

export const DeactivationReasonVOSchema = z
  .object({
    deactivation_reason_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    deactivation_reason_name: z
      .string()
      .meta({ description: '', examples: ['sample deactivation_reason_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonVO' })

export type DeactivationReasonVO = z.infer<typeof DeactivationReasonVOSchema>

export const DeactivationReasonListVOSchema = z
  .object({
    results: z.array(DeactivationReasonVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonListVO' })

export type DeactivationReasonListVO = z.infer<typeof DeactivationReasonListVOSchema>

export const ErgoSpecSimpleVOSchema = z
  .object({
    is_active: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    is_template: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_1: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    quantity_2: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    quantity_3: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    quantity_4: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    quantity_5: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ergo.ErgoSpecSimpleVO' })

export type ErgoSpecSimpleVO = z.infer<typeof ErgoSpecSimpleVOSchema>

export const ProjectBaseVOSchema = z
  .object({
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
    project_number: z
      .string()
      .meta({ description: '', examples: ['sample project_number'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectBaseVO' })

export type ProjectBaseVO = z.infer<typeof ProjectBaseVOSchema>

export const RfeBaseVOSchema = z
  .object({
    rfe_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    rfe_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfe_title: z
      .string()
      .meta({ description: '', examples: ['sample rfe_title'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeBaseVO' })

export type RfeBaseVO = z.infer<typeof RfeBaseVOSchema>

export const WorkgroupBaseVOSchema = z
  .object({
    workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupBaseVO' })

export type WorkgroupBaseVO = z.infer<typeof WorkgroupBaseVOSchema>

export const EstimateBaseVOSchema = z
  .object({
    create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    estimate_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    estimate_title: z
      .string()
      .meta({ description: '', examples: ['sample estimate_title'] })
      .exactOptional(),
    expiration_date: z.iso.date().meta({ description: '' }).exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    rfe: RfeBaseVOSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateBaseVO' })

export type EstimateBaseVO = z.infer<typeof EstimateBaseVOSchema>

export const ItemOptionVOSchema = z
  .object({
    item_option_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity: z
      .string()
      .meta({ description: '', examples: ['sample quantity'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ItemOptionVO' })

export type ItemOptionVO = z.infer<typeof ItemOptionVOSchema>

export const EstimateItemPriceVOSchema = z
  .object({
    add_price: BigDecimalSchema.exactOptional(),
    breakouts: z.array(BreakoutVOSchema).meta({ description: '' }).exactOptional(),
    em_estimate_item_price_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_option: ItemOptionVOSchema.exactOptional(),
    price: BigDecimalSchema.exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    total_price: BigDecimalSchema.exactOptional(),
    transactional_add_price: BigDecimalSchema.exactOptional(),
    transactional_price: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    transactional_total_price: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateItemPriceVO' })

export type EstimateItemPriceVO = z.infer<typeof EstimateItemPriceVOSchema>

export const EstimateItemDetailsVOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    estimate_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    option_prices: z.array(EstimateItemPriceVOSchema).meta({ description: '' }).exactOptional(),
    pc_job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    spec_reference: z
      .string()
      .meta({ description: '', examples: ['sample spec_reference'] })
      .exactOptional(),
    spec_reference_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateItemDetailsVO' })

export type EstimateItemDetailsVO = z.infer<typeof EstimateItemDetailsVOSchema>

export const EstimateDetailsVOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    estimate_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    estimate_title: z
      .string()
      .meta({ description: '', examples: ['sample estimate_title'] })
      .exactOptional(),
    expiration_date: z.iso.date().meta({ description: '' }).exactOptional(),
    items: z.array(EstimateItemDetailsVOSchema).meta({ description: '' }).exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    rfe: RfeBaseVOSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    submitted_by: z
      .string()
      .meta({ description: '', examples: ['sample submitted_by'] })
      .exactOptional(),
    submitted_by_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateDetailsVO' })

export type EstimateDetailsVO = z.infer<typeof EstimateDetailsVOSchema>

export const EstimateExpandVOSchema = z
  .object({
    result: EstimateDetailsVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateExpandVO' })

export type EstimateExpandVO = z.infer<typeof EstimateExpandVOSchema>

export const PaperItemPOSchema = z
  .object({
    min_uom_qty: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    paper_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    price_1: BigDecimalSchema.exactOptional(),
    price_2: BigDecimalSchema.exactOptional(),
    price_3: BigDecimalSchema.exactOptional(),
    price_4: BigDecimalSchema.exactOptional(),
    price_5: BigDecimalSchema.exactOptional(),
    price_per_tonne: BigDecimalSchema.exactOptional(),
    qty_uom: z
      .string()
      .meta({ description: '', examples: ['sample qty_uom'] })
      .exactOptional(),
    quantity_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_5: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    size: z
      .string()
      .meta({ description: '', examples: ['sample size'] })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: '', examples: ['sample sku'] })
      .exactOptional(),
    unit_price_1: BigDecimalSchema.exactOptional(),
    unit_price_2: BigDecimalSchema.exactOptional(),
    unit_price_3: BigDecimalSchema.exactOptional(),
    unit_price_4: BigDecimalSchema.exactOptional(),
    unit_price_5: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.PaperItemPO' })

export type PaperItemPO = z.infer<typeof PaperItemPOSchema>

export const EstimateItemPOSchema = z
  .object({
    paper_items: z.array(PaperItemPOSchema).meta({ description: '' }).exactOptional(),
    quantity_1_price: BigDecimalSchema.exactOptional(),
    quantity_1_shipping: BigDecimalSchema.exactOptional(),
    quantity_1_tax: BigDecimalSchema.exactOptional(),
    quantity_2_price: BigDecimalSchema.exactOptional(),
    quantity_2_shipping: BigDecimalSchema.exactOptional(),
    quantity_2_tax: BigDecimalSchema.exactOptional(),
    quantity_3_price: BigDecimalSchema.exactOptional(),
    quantity_3_shipping: BigDecimalSchema.exactOptional(),
    quantity_3_tax: BigDecimalSchema.exactOptional(),
    quantity_4_price: BigDecimalSchema.exactOptional(),
    quantity_4_shipping: BigDecimalSchema.exactOptional(),
    quantity_4_tax: BigDecimalSchema.exactOptional(),
    quantity_5_price: BigDecimalSchema.exactOptional(),
    quantity_5_shipping: BigDecimalSchema.exactOptional(),
    quantity_5_tax: BigDecimalSchema.exactOptional(),
    rfe_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimateItemPO' })

export type EstimateItemPO = z.infer<typeof EstimateItemPOSchema>

export const EstimateListExpandVOSchema = z
  .object({
    result: z.array(EstimateBaseVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateListExpandVO' })

export type EstimateListExpandVO = z.infer<typeof EstimateListExpandVOSchema>

export const EstimatePOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    estimate_items: z.array(EstimateItemPOSchema).meta({ description: '' }).exactOptional(),
    estimate_title: z
      .string()
      .meta({ description: '', examples: ['sample estimate_title'] })
      .exactOptional(),
    expiration_date: z.iso.date().meta({ description: '' }).exactOptional(),
    owner_reference: z
      .string()
      .meta({ description: '', examples: ['sample owner_reference'] })
      .exactOptional(),
    rfe_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimatePO' })

export type EstimatePO = z.infer<typeof EstimatePOSchema>

export const EstimateSimpleVOSchema = z
  .object({
    estimate_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    estimate_title: z
      .string()
      .meta({ description: '', examples: ['sample estimate_title'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.EstimateSimpleVO' })

export type EstimateSimpleVO = z.infer<typeof EstimateSimpleVOSchema>

export const TagVOSchema = z
  .object({
    isSpec: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    tagId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    tagName: z
      .string()
      .meta({ description: '', examples: ['sample tagName'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.collaboration.vo.TagVO' })

export type TagVO = z.infer<typeof TagVOSchema>

export const FileVOSchema = z
  .object({
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    download_link: z
      .string()
      .meta({ description: '', examples: ['sample download_link'] })
      .exactOptional(),
    file_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    file_name: z
      .string()
      .meta({ description: '', examples: ['sample file_name'] })
      .exactOptional(),
    file_size: BigDecimalSchema.exactOptional(),
    file_type: z
      .string()
      .meta({ description: '', examples: ['sample file_type'] })
      .exactOptional(),
    is_remote: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    modified_date: z
      .string()
      .meta({ description: '', examples: ['sample modified_date'] })
      .exactOptional(),
    tagList: z.array(TagVOSchema).meta({ description: '' }).exactOptional(),
    upload_date: z
      .string()
      .meta({ description: '', examples: ['sample upload_date'] })
      .exactOptional(),
    uploaded_by: z
      .string()
      .meta({ description: '', examples: ['sample uploaded_by'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.file.FileVO' })

export type FileVO = z.infer<typeof FileVOSchema>

export const FileListResponseVOSchema = z
  .object({
    result: z.array(FileVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.file.FileListResponseVO' })

export type FileListResponseVO = z.infer<typeof FileListResponseVOSchema>

export const FileResponseVOSchema = z
  .object({
    result: FileVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.file.FileResponseVO' })

export type FileResponseVO = z.infer<typeof FileResponseVOSchema>

export const TagRepoVOSchema = z
  .object({
    isSpec: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    tagId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    tagName: z
      .string()
      .meta({ description: '', examples: ['sample tagName'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.collaboration.vo.TagRepoVO' })

export type TagRepoVO = z.infer<typeof TagRepoVOSchema>

export const FileTagResponseVOSchema = z
  .object({
    result: z.array(TagRepoVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.file.FileTagResponseVO' })

export type FileTagResponseVO = z.infer<typeof FileTagResponseVOSchema>

export const HTTPStatusSchema = z
  .any()
  .meta({ description: 'Java type: com.noosh.domain.constant.HTTPStatus' })

export type HTTPStatus = z.infer<typeof HTTPStatusSchema>

export const HTTPStatusVOSchema = z
  .object({
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.core.vo.HTTPStatusVO' })

export type HTTPStatusVO = z.infer<typeof HTTPStatusVOSchema>

export const InvoiceItemSimpleVOSchema = z
  .object({
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    invoice_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_cost: BigDecimalSchema.exactOptional(),
    item_quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_shipping: BigDecimalSchema.exactOptional(),
    item_sub_total: BigDecimalSchema.exactOptional(),
    item_tax: BigDecimalSchema.exactOptional(),
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    transactional_item_cost: BigDecimalSchema.exactOptional(),
    transactional_item_shipping: BigDecimalSchema.exactOptional(),
    transactional_item_sub_total: BigDecimalSchema.exactOptional(),
    transactional_item_tax: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemSimpleVO' })

export type InvoiceItemSimpleVO = z.infer<typeof InvoiceItemSimpleVOSchema>

export const InvoiceSimpleVOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    invoice_date: z.iso.date().meta({ description: '' }).exactOptional(),
    invoice_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    invoice_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: '', examples: ['sample invoice_number'] })
      .exactOptional(),
    invoice_to: z
      .string()
      .meta({ description: '', examples: ['sample invoice_to'] })
      .exactOptional(),
    is_final: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    is_nonBillable: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    items: z.array(InvoiceItemSimpleVOSchema).meta({ description: '' }).exactOptional(),
    order_reference: z
      .string()
      .meta({ description: '', examples: ['sample order_reference'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({ description: '', examples: ['sample payment_method'] })
      .exactOptional(),
    prepared_by: z
      .string()
      .meta({ description: '', examples: ['sample prepared_by'] })
      .exactOptional(),
    project_number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    sub_total: BigDecimalSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_sub_total: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceSimpleVO' })

export type InvoiceSimpleVO = z.infer<typeof InvoiceSimpleVOSchema>

export const InvoiceDetailListExpandVOSchema = z
  .object({
    result: z.array(InvoiceSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailListExpandVO' })

export type InvoiceDetailListExpandVO = z.infer<typeof InvoiceDetailListExpandVOSchema>

export const InvoiceItemDetailVOSchema = z
  .object({
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    invoice_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_cost: BigDecimalSchema.exactOptional(),
    item_quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_shipping: BigDecimalSchema.exactOptional(),
    item_sub_total: BigDecimalSchema.exactOptional(),
    item_tax: BigDecimalSchema.exactOptional(),
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipment_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    transactional_item_cost: BigDecimalSchema.exactOptional(),
    transactional_item_shipping: BigDecimalSchema.exactOptional(),
    transactional_item_sub_total: BigDecimalSchema.exactOptional(),
    transactional_item_tax: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemDetailVO' })

export type InvoiceItemDetailVO = z.infer<typeof InvoiceItemDetailVOSchema>

export const InvoiceDetailVOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    invoice_date: z.iso.date().meta({ description: '' }).exactOptional(),
    invoice_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    invoice_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    invoice_number: z
      .string()
      .meta({ description: '', examples: ['sample invoice_number'] })
      .exactOptional(),
    invoice_to: z
      .string()
      .meta({ description: '', examples: ['sample invoice_to'] })
      .exactOptional(),
    is_final: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    is_nonBillable: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    items: z.array(InvoiceItemDetailVOSchema).meta({ description: '' }).exactOptional(),
    order_reference: z
      .string()
      .meta({ description: '', examples: ['sample order_reference'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    payment_method: z
      .string()
      .meta({ description: '', examples: ['sample payment_method'] })
      .exactOptional(),
    prepared_by: z
      .string()
      .meta({ description: '', examples: ['sample prepared_by'] })
      .exactOptional(),
    project_number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    sub_total: BigDecimalSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_sub_total: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailVO' })

export type InvoiceDetailVO = z.infer<typeof InvoiceDetailVOSchema>

export const InvoiceExpandVOSchema = z
  .object({
    result: InvoiceDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.InvoiceExpandVO' })

export type InvoiceExpandVO = z.infer<typeof InvoiceExpandVOSchema>

export const MapSchema = z.any().meta({ description: 'Java type: java.util.Map' })

export type Map = z.infer<typeof MapSchema>

export const MultiExchangeRateListVOSchema = z
  .object({
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.MultiExchangeRateListVO' })

export type MultiExchangeRateListVO = z.infer<typeof MultiExchangeRateListVOSchema>

export const MultiExchangeRatePersisitVOSchema = z
  .object({
    activate_date: z.iso.date().meta({ description: '' }).exactOptional(),
    buClientWorkgroupId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    rate: BigDecimalSchema.exactOptional(),
    target: z
      .string()
      .meta({ description: '', examples: ['sample target'] })
      .exactOptional(),
  })
  .meta({
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersisitVO',
  })

export type MultiExchangeRatePersisitVO = z.infer<typeof MultiExchangeRatePersisitVOSchema>

export const MultiExchangeRatePersistListVOSchema = z
  .object({
    exchange_rates: z
      .array(MultiExchangeRatePersisitVOSchema)
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersistListVO',
  })

export type MultiExchangeRatePersistListVO = z.infer<typeof MultiExchangeRatePersistListVOSchema>

export const ObjectSchema = z.any().meta({ description: 'Java type: java.lang.Object' })

export type Object = z.infer<typeof ObjectSchema>

export const ObjectStateSimpleVOSchema = z
  .object({
    object_state_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    object_state_name: z
      .string()
      .meta({ description: '', examples: ['sample object_state_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ObjectStateSimpleVO' })

export type ObjectStateSimpleVO = z.infer<typeof ObjectStateSimpleVOSchema>

export const ObjectStateListVOSchema = z
  .object({
    results: z.array(ObjectStateSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ObjectStateListVO' })

export type ObjectStateListVO = z.infer<typeof ObjectStateListVOSchema>

export const UserVOSchema = z
  .object({
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: '', examples: ['sample middle_name'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.UserVO' })

export type UserVO = z.infer<typeof UserVOSchema>

export const OrderDetailBaseVOSchema = z
  .object({
    accepted_date: z.iso.date().meta({ description: '' }).exactOptional(),
    annulled_date: z.iso.date().meta({ description: '' }).exactOptional(),
    approved_date: z.iso.date().meta({ description: '' }).exactOptional(),
    awarded_date: z.iso.date().meta({ description: '' }).exactOptional(),
    budget_type: z
      .string()
      .meta({ description: '', examples: ['sample budget_type'] })
      .exactOptional(),
    buyer: UserVOSchema.exactOptional(),
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    classification: z
      .string()
      .meta({ description: '', examples: ['sample classification'] })
      .exactOptional(),
    closed_date: z.iso.date().meta({ description: '' }).exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    creator_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    item_count: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    last_activity_date: z.iso.date().meta({ description: '' }).exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    misc_cost: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    order_total: BigDecimalSchema.exactOptional(),
    overs_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    parent_order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier: UserVOSchema.exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_selection_reason: z
      .string()
      .meta({ description: '', examples: ['sample supplier_selection_reason'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_order_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    unders_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailBaseVO' })

export type OrderDetailBaseVO = z.infer<typeof OrderDetailBaseVOSchema>

export const SpecBaseVOSchema = z
  .object({
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecBaseVO' })

export type SpecBaseVO = z.infer<typeof SpecBaseVOSchema>

export const OrderItemSimpleVOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_price: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    quantity: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    spec: SpecBaseVOSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_item_price: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    transactional_unit_price: BigDecimalSchema.exactOptional(),
    unit_description: z
      .string()
      .meta({ description: '', examples: ['sample unit_description'] })
      .exactOptional(),
    unit_price: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderItemSimpleVO' })

export type OrderItemSimpleVO = z.infer<typeof OrderItemSimpleVOSchema>

export const OrderDetailVOSchema = z
  .object({
    accepted_date: z.iso.date().meta({ description: '' }).exactOptional(),
    annulled_date: z.iso.date().meta({ description: '' }).exactOptional(),
    approved_date: z.iso.date().meta({ description: '' }).exactOptional(),
    awarded_date: z.iso.date().meta({ description: '' }).exactOptional(),
    budget_type: z
      .string()
      .meta({ description: '', examples: ['sample budget_type'] })
      .exactOptional(),
    buyer: UserVOSchema.exactOptional(),
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    change_orders: z.array(OrderDetailBaseVOSchema).meta({ description: '' }).exactOptional(),
    classification: z
      .string()
      .meta({ description: '', examples: ['sample classification'] })
      .exactOptional(),
    closed_date: z.iso.date().meta({ description: '' }).exactOptional(),
    closing_change_orders: z
      .array(OrderDetailBaseVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    creator_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    grand_total_with_changes: BigDecimalSchema.exactOptional(),
    item_count: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    last_activity_date: z.iso.date().meta({ description: '' }).exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    misc_cost: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_items: z.array(OrderItemSimpleVOSchema).meta({ description: '' }).exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    order_total: BigDecimalSchema.exactOptional(),
    overs_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    parent_order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier: UserVOSchema.exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_selection_reason: z
      .string()
      .meta({ description: '', examples: ['sample supplier_selection_reason'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_grand_total_with_changes: BigDecimalSchema.exactOptional(),
    transactional_order_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    unders_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailVO' })

export type OrderDetailVO = z.infer<typeof OrderDetailVOSchema>

export const OrderDetailWithIndicatorVOSchema = z
  .object({
    accepted_date: z.iso.date().meta({ description: '' }).exactOptional(),
    annulled_date: z.iso.date().meta({ description: '' }).exactOptional(),
    approved_date: z.iso.date().meta({ description: '' }).exactOptional(),
    awarded_date: z.iso.date().meta({ description: '' }).exactOptional(),
    budget_type: z
      .string()
      .meta({ description: '', examples: ['sample budget_type'] })
      .exactOptional(),
    buyer: UserVOSchema.exactOptional(),
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    change_orders: z.array(OrderDetailBaseVOSchema).meta({ description: '' }).exactOptional(),
    classification: z
      .string()
      .meta({ description: '', examples: ['sample classification'] })
      .exactOptional(),
    closed_date: z.iso.date().meta({ description: '' }).exactOptional(),
    closing_change_orders: z
      .array(OrderDetailBaseVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    creator_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    grand_total_with_changes: BigDecimalSchema.exactOptional(),
    is_sell_order: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    item_count: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    last_activity_date: z.iso.date().meta({ description: '' }).exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    misc_cost: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_items: z.array(OrderItemSimpleVOSchema).meta({ description: '' }).exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    order_total: BigDecimalSchema.exactOptional(),
    overs_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    parent_order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier: UserVOSchema.exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_selection_reason: z
      .string()
      .meta({ description: '', examples: ['sample supplier_selection_reason'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_grand_total_with_changes: BigDecimalSchema.exactOptional(),
    transactional_order_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    unders_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWithIndicatorVO' })

export type OrderDetailWithIndicatorVO = z.infer<typeof OrderDetailWithIndicatorVOSchema>

export const OrderDetailWorkgroupLevelVOSchema = z
  .object({
    accepted_date: z.iso.date().meta({ description: '' }).exactOptional(),
    annulled_date: z.iso.date().meta({ description: '' }).exactOptional(),
    approved_date: z.iso.date().meta({ description: '' }).exactOptional(),
    awarded_date: z.iso.date().meta({ description: '' }).exactOptional(),
    budget_type: z
      .string()
      .meta({ description: '', examples: ['sample budget_type'] })
      .exactOptional(),
    buyer: UserVOSchema.exactOptional(),
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    change_orders: z.array(OrderDetailBaseVOSchema).meta({ description: '' }).exactOptional(),
    classification: z
      .string()
      .meta({ description: '', examples: ['sample classification'] })
      .exactOptional(),
    closed_date: z.iso.date().meta({ description: '' }).exactOptional(),
    closing_change_orders: z
      .array(OrderDetailBaseVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    creator_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    grand_total_with_changes: BigDecimalSchema.exactOptional(),
    item_count: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    last_activity_date: z.iso.date().meta({ description: '' }).exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    misc_cost: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_items: z.array(OrderItemSimpleVOSchema).meta({ description: '' }).exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    order_total: BigDecimalSchema.exactOptional(),
    overs_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    parent_order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier: UserVOSchema.exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_selection_reason: z
      .string()
      .meta({ description: '', examples: ['sample supplier_selection_reason'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_grand_total_with_changes: BigDecimalSchema.exactOptional(),
    transactional_order_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    unders_percent: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWorkgroupLevelVO' })

export type OrderDetailWorkgroupLevelVO = z.infer<typeof OrderDetailWorkgroupLevelVOSchema>

export const OrderExpandWorkgroupLevelVOSchema = z
  .object({
    result: OrderDetailWorkgroupLevelVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderExpandWorkgroupLevelVO' })

export type OrderExpandWorkgroupLevelVO = z.infer<typeof OrderExpandWorkgroupLevelVOSchema>

export const OrderItemPersistVOSchema = z
  .object({
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    ex_tax_value_calculated: BigDecimalSchema.exactOptional(),
    notes: z
      .string()
      .meta({ description: '', examples: ['sample notes'] })
      .exactOptional(),
    per: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    price: BigDecimalSchema.exactOptional(),
    quantity: BigDecimalSchema.exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_reference_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    tax: z
      .string()
      .meta({ description: '', examples: ['sample tax'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.OrderItemPersistVO' })

export type OrderItemPersistVO = z.infer<typeof OrderItemPersistVOSchema>

export const OrderSimpleBaseVOSchema = z
  .object({
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleBaseVO' })

export type OrderSimpleBaseVO = z.infer<typeof OrderSimpleBaseVOSchema>

export const OrderSimpleVOSchema = z
  .object({
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    change_orders: z.array(OrderSimpleBaseVOSchema).meta({ description: '' }).exactOptional(),
    closing_change_orders: z
      .array(OrderSimpleBaseVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    grand_total_with_changes: BigDecimalSchema.exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_grand_total_with_changes: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleVO' })

export type OrderSimpleVO = z.infer<typeof OrderSimpleVOSchema>

export const OrderListVOSchema = z
  .object({
    results: z.array(OrderSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderListVO' })

export type OrderListVO = z.infer<typeof OrderListVOSchema>

export const OrderPOSchema = z
  .object({
    buyer_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    invoice_or_billing_recipient: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    order_items: z.array(OrderItemPersistVOSchema).meta({ description: '' }).exactOptional(),
    other_selection_reason: z
      .string()
      .meta({ description: '', examples: ['sample other_selection_reason'] })
      .exactOptional(),
    payment_method_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    payment_reference_no: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference_no'] })
      .exactOptional(),
    sellOrder: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_selection_reason_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    supplier_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    tax: z
      .string()
      .meta({ description: '', examples: ['sample tax'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: '', examples: ['sample title'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.OrderPO' })

export type OrderPO = z.infer<typeof OrderPOSchema>

export const OrderUpdPersistVOSchema = z
  .object({
    action: z
      .string()
      .meta({ description: 'accept or reject', examples: ['sample action'] })
      .exactOptional(),
    budget_type_field_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    other_selection_reason: z
      .string()
      .meta({ description: '', examples: ['sample other_selection_reason'] })
      .exactOptional(),
    overs_percent: BigDecimalSchema.exactOptional(),
    payment_method_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    payment_reference_no: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference_no'] })
      .exactOptional(),
    reject_reason: z
      .string()
      .meta({ description: '', examples: ['sample reject_reason'] })
      .exactOptional(),
    supplier_selection_reason_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    unders_percent: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderUpdPersistVO' })

export type OrderUpdPersistVO = z.infer<typeof OrderUpdPersistVOSchema>

export const OrderVOSchema = z
  .object({
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderVO' })

export type OrderVO = z.infer<typeof OrderVOSchema>

export const OrderWorkgroupLevelSimpleVOSchema = z
  .object({
    buyer_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    change_orders: z.array(OrderSimpleBaseVOSchema).meta({ description: '' }).exactOptional(),
    closing_change_orders: z
      .array(OrderSimpleBaseVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    grand_total_with_changes: BigDecimalSchema.exactOptional(),
    last_changed: z.iso.date().meta({ description: '' }).exactOptional(),
    last_status_change: z.iso.date().meta({ description: '' }).exactOptional(),
    order_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    order_number: z
      .string()
      .meta({ description: '', examples: ['sample order_number'] })
      .exactOptional(),
    order_title: z
      .string()
      .meta({ description: '', examples: ['sample order_title'] })
      .exactOptional(),
    payment_reference: z
      .string()
      .meta({ description: '', examples: ['sample payment_reference'] })
      .exactOptional(),
    print_order_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    status_comments: z
      .string()
      .meta({ description: '', examples: ['sample status_comments'] })
      .exactOptional(),
    supplier_reference: z
      .string()
      .meta({ description: '', examples: ['sample supplier_reference'] })
      .exactOptional(),
    supplier_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_grand_total_with_changes: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelSimpleVO' })

export type OrderWorkgroupLevelSimpleVO = z.infer<typeof OrderWorkgroupLevelSimpleVOSchema>

export const OrderWorkgroupLevelListVOSchema = z
  .object({
    results: z.array(OrderWorkgroupLevelSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelListVO' })

export type OrderWorkgroupLevelListVO = z.infer<typeof OrderWorkgroupLevelListVOSchema>

export const PersonVOSchema = z
  .object({
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: '', examples: ['sample middle_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.PersonVO' })

export type PersonVO = z.infer<typeof PersonVOSchema>

export const ProductTypeVOSchema = z
  .object({
    label: z
      .string()
      .meta({ description: '', examples: ['sample label'] })
      .exactOptional(),
    product_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProductTypeVO' })

export type ProductTypeVO = z.infer<typeof ProductTypeVOSchema>

export const ProfileImageVOSchema = z
  .object({
    profileImgUrl: z
      .string()
      .meta({ description: '', examples: ['sample profileImgUrl'] })
      .exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProfileImageVO' })

export type ProfileImageVO = z.infer<typeof ProfileImageVOSchema>

export const ProjectCategorySimpleVOSchema = z
  .object({
    project_category_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_category_name: z
      .string()
      .meta({ description: '', examples: ['sample project_category_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectCategorySimpleVO' })

export type ProjectCategorySimpleVO = z.infer<typeof ProjectCategorySimpleVOSchema>

export const ProjectCategoryListVOSchema = z
  .object({
    results: z.array(ProjectCategorySimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectCategoryListVO' })

export type ProjectCategoryListVO = z.infer<typeof ProjectCategoryListVOSchema>

export const ProjectParentVOSchema = z
  .object({
    client_account: z
      .string()
      .meta({ description: '', examples: ['sample client_account'] })
      .exactOptional(),
    client_user: z
      .string()
      .meta({ description: '', examples: ['sample client_user'] })
      .exactOptional(),
    client_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    created_by: PersonVOSchema.exactOptional(),
    project_create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    project_description: z
      .string()
      .meta({ description: '', examples: ['sample project_description'] })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
    project_number: z
      .string()
      .meta({ description: '', examples: ['sample project_number'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectParentVO' })

export type ProjectParentVO = z.infer<typeof ProjectParentVOSchema>

export const ProjectDetailVOSchema = z
  .object({
    category: z
      .string()
      .meta({ description: '', examples: ['sample category'] })
      .exactOptional(),
    client_account: z
      .string()
      .meta({ description: '', examples: ['sample client_account'] })
      .exactOptional(),
    client_user: z
      .string()
      .meta({ description: '', examples: ['sample client_user'] })
      .exactOptional(),
    client_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    deactivation_reason: z
      .string()
      .meta({ description: '', examples: ['sample deactivation_reason'] })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_hot: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_spec_update: z.iso.date().meta({ description: '' }).exactOptional(),
    mod_date: z.iso.date().meta({ description: '' }).exactOptional(),
    owner_workgroup: z
      .string()
      .meta({ description: '', examples: ['sample owner_workgroup'] })
      .exactOptional(),
    parent_project: ProjectParentVOSchema.exactOptional(),
    project_create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    project_description: z
      .string()
      .meta({ description: '', examples: ['sample project_description'] })
      .exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
    project_number: z
      .string()
      .meta({ description: '', examples: ['sample project_number'] })
      .exactOptional(),
    project_status: z
      .string()
      .meta({ description: '', examples: ['sample project_status'] })
      .exactOptional(),
    team_owners: z
      .string()
      .meta({ description: '', examples: ['sample team_owners'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectDetailVO' })

export type ProjectDetailVO = z.infer<typeof ProjectDetailVOSchema>

export const ProjectExpandVOSchema = z
  .object({
    result: ProjectDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectExpandVO' })

export type ProjectExpandVO = z.infer<typeof ProjectExpandVOSchema>

export const UserFieldsSimpleVOSchema = z
  .object({
    is_required: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: '', examples: ['sample label'] })
      .exactOptional(),
    ordinal_number: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    param_name: z
      .string()
      .meta({ description: '', examples: ['sample param_name'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '', examples: ['sample type'] })
      .exactOptional(),
    user_field_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.UserFieldsSimpleVO' })

export type UserFieldsSimpleVO = z.infer<typeof UserFieldsSimpleVOSchema>

export const ProjectHomeUserFieldsListVOSchema = z
  .object({
    results: z.array(UserFieldsSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectHomeUserFieldsListVO' })

export type ProjectHomeUserFieldsListVO = z.infer<typeof ProjectHomeUserFieldsListVOSchema>

export const ProjectIdListVOSchema = z
  .object({
    childProjectIds: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectIdListVO' })

export type ProjectIdListVO = z.infer<typeof ProjectIdListVOSchema>

export const ProjectSimpleVOSchema = z
  .object({
    client_account: z
      .string()
      .meta({ description: '', examples: ['sample client_account'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_hot: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_spec_update: z.iso.date().meta({ description: '' }).exactOptional(),
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
    project_number: z
      .string()
      .meta({ description: '', examples: ['sample project_number'] })
      .exactOptional(),
    project_status: z
      .string()
      .meta({ description: '', examples: ['sample project_status'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectSimpleVO' })

export type ProjectSimpleVO = z.infer<typeof ProjectSimpleVOSchema>

export const ProjectListVOSchema = z
  .object({
    results: z.array(ProjectSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectListVO' })

export type ProjectListVO = z.infer<typeof ProjectListVOSchema>

export const ProjectPatchPOSchema = z
  .object({
    client_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    deactivation_reason_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_hot: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    project_category_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_description: z
      .string()
      .meta({ description: '', examples: ['sample project_description'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
    project_number: z
      .string()
      .meta({ description: '', examples: ['sample project_number'] })
      .exactOptional(),
    project_status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.ProjectPatchPO' })

export type ProjectPatchPO = z.infer<typeof ProjectPatchPOSchema>

export const ProjectPersistVOSchema = z
  .object({
    client_account: z
      .string()
      .meta({ description: '', examples: ['sample client_account'] })
      .exactOptional(),
    client_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    deactivation_reason_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_hot: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_paper_direct: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    project_category_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_description: z
      .string()
      .meta({ description: '', examples: ['sample project_description'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
    project_number: z
      .string()
      .meta({ description: '', examples: ['sample project_number'] })
      .exactOptional(),
    project_owner_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] }),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectPersistVO' })

export type ProjectPersistVO = z.infer<typeof ProjectPersistVOSchema>

export const ProjectStatusSimpleVOSchema = z
  .object({
    project_status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_status_name: z
      .string()
      .meta({ description: '', examples: ['sample project_status_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusSimpleVO' })

export type ProjectStatusSimpleVO = z.infer<typeof ProjectStatusSimpleVOSchema>

export const ProjectStatusListVOSchema = z
  .object({
    results: z.array(ProjectStatusSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusListVO' })

export type ProjectStatusListVO = z.infer<typeof ProjectStatusListVOSchema>

export const ProjectTimeCardVOSchema = z
  .object({
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    project_name: z
      .string()
      .meta({ description: '', examples: ['sample project_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectTimeCardVO' })

export type ProjectTimeCardVO = z.infer<typeof ProjectTimeCardVOSchema>

export const ProjectVOSchema = z
  .object({
    project_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ProjectVO' })

export type ProjectVO = z.infer<typeof ProjectVOSchema>

export const PropertyParamSimpleVOSchema = z
  .object({
    data_type: z
      .string()
      .meta({ description: '', examples: ['sample data_type'] })
      .exactOptional(),
    param_name: z
      .string()
      .meta({ description: '', examples: ['sample param_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.PropertyParamSimpleVO' })

export type PropertyParamSimpleVO = z.infer<typeof PropertyParamSimpleVOSchema>

export const PropertyParamListVOSchema = z
  .object({
    result: z.array(PropertyParamSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.PropertyParamListVO' })

export type PropertyParamListVO = z.infer<typeof PropertyParamListVOSchema>

export const PropertyPersistVOSchema = z
  .object({
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    paper_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.PropertyPersistVO' })

export type PropertyPersistVO = z.infer<typeof PropertyPersistVOSchema>

export const QuoteBaseVOSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quote_title: z
      .string()
      .meta({ description: '', examples: ['sample quote_title'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteBaseVO' })

export type QuoteBaseVO = z.infer<typeof QuoteBaseVOSchema>

export const QuotePriceSourceVOSchema = z
  .any()
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuotePriceSourceVO' })

export type QuotePriceSourceVO = z.infer<typeof QuotePriceSourceVOSchema>

export const QuotePriceDetailVOSchema = z
  .object({
    breakouts: z.array(BreakoutVOSchema).meta({ description: '' }).exactOptional(),
    cost: BigDecimalSchema.exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    fixed: BigDecimalSchema.exactOptional(),
    is_chosen: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_included: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_quoted: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    parent_price_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    price_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity: BigDecimalSchema.exactOptional(),
    sell_price: BigDecimalSchema.exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    source: QuotePriceSourceVOSchema.exactOptional(),
    supplier: z
      .string()
      .meta({ description: '', examples: ['sample supplier'] })
      .exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    total: BigDecimalSchema.exactOptional(),
    transactional_cost: BigDecimalSchema.exactOptional(),
    transactional_fixed: BigDecimalSchema.exactOptional(),
    transactional_sell_price: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    transactional_total: BigDecimalSchema.exactOptional(),
    transactional_variable: BigDecimalSchema.exactOptional(),
    variable: BigDecimalSchema.exactOptional(),
    variable_percent: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuotePriceDetailVO' })

export type QuotePriceDetailVO = z.infer<typeof QuotePriceDetailVOSchema>

export const QuoteItemDetailVOSchema = z
  .object({
    chosen_quantity: BigDecimalSchema.exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    item_prices: z.array(QuotePriceDetailVOSchema).meta({ description: '' }).exactOptional(),
    item_shipping_total: BigDecimalSchema.exactOptional(),
    item_tax_total: BigDecimalSchema.exactOptional(),
    item_total: BigDecimalSchema.exactOptional(),
    reason_for_quote_selection: z
      .string()
      .meta({ description: '', examples: ['sample reason_for_quote_selection'] })
      .exactOptional(),
    show_cost_prices_and_markup: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    spec: SpecBaseVOSchema.exactOptional(),
    transactional_item_shipping_total: BigDecimalSchema.exactOptional(),
    transactional_item_tax_total: BigDecimalSchema.exactOptional(),
    transactional_item_total: BigDecimalSchema.exactOptional(),
    vat_code: z
      .string()
      .meta({ description: '', examples: ['sample vat_code'] })
      .exactOptional(),
    vat_rate: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteItemDetailVO' })

export type QuoteItemDetailVO = z.infer<typeof QuoteItemDetailVOSchema>

export const QuoteDetailVOSchema = z
  .object({
    client: z
      .string()
      .meta({ description: '', examples: ['sample client'] })
      .exactOptional(),
    client_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    creator_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    is_show_supplier_information: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_update_by_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    proposed_order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    quote_expiration_date: z.iso.date().meta({ description: '' }).exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quote_items: z.array(QuoteItemDetailVOSchema).meta({ description: '' }).exactOptional(),
    quote_items_total: BigDecimalSchema.exactOptional(),
    quote_title: z
      .string()
      .meta({ description: '', examples: ['sample quote_title'] })
      .exactOptional(),
    shipping: BigDecimalSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
    transactional_quote_items_total: BigDecimalSchema.exactOptional(),
    transactional_shipping: BigDecimalSchema.exactOptional(),
    transactional_tax: BigDecimalSchema.exactOptional(),
    vat_code: z
      .string()
      .meta({ description: '', examples: ['sample vat_code'] })
      .exactOptional(),
    vat_rate: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteDetailVO' })

export type QuoteDetailVO = z.infer<typeof QuoteDetailVOSchema>

export const QuoteExpandVOSchema = z
  .object({
    result: QuoteDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteExpandVO' })

export type QuoteExpandVO = z.infer<typeof QuoteExpandVOSchema>

export const RfqBaseVOSchema = z
  .object({
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    rfq_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfq_title: z
      .string()
      .meta({ description: '', examples: ['sample rfq_title'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqBaseVO' })

export type RfqBaseVO = z.infer<typeof RfqBaseVOSchema>

export const QuoteSimpleVOSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quote_title: z
      .string()
      .meta({ description: '', examples: ['sample quote_title'] })
      .exactOptional(),
    rfq: RfqBaseVOSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteSimpleVO' })

export type QuoteSimpleVO = z.infer<typeof QuoteSimpleVOSchema>

export const QuoteListVOSchema = z
  .object({
    result: z.array(QuoteSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteListVO' })

export type QuoteListVO = z.infer<typeof QuoteListVOSchema>

export const QuoteOfWgLevelSimpleVOSchema = z
  .object({
    currency: z
      .string()
      .meta({ description: '', examples: ['sample currency'] })
      .exactOptional(),
    grand_total: BigDecimalSchema.exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quote_title: z
      .string()
      .meta({ description: '', examples: ['sample quote_title'] })
      .exactOptional(),
    rfq: RfqBaseVOSchema.exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    transactional_currency: z
      .string()
      .meta({ description: '', examples: ['sample transactional_currency'] })
      .exactOptional(),
    transactional_grand_total: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.QuoteOfWgLevelSimpleVO' })

export type QuoteOfWgLevelSimpleVO = z.infer<typeof QuoteOfWgLevelSimpleVOSchema>

export const QuotePutPersistVOSchema = z
  .object({
    action: z
      .string()
      .meta({ description: '', examples: ['sample action'] })
      .exactOptional(),
    po_number: z
      .string()
      .meta({ description: '', examples: ['sample po_number'] })
      .exactOptional(),
    quote_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    state_change_comments: z
      .string()
      .meta({ description: '', examples: ['sample state_change_comments'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.QuotePutPersistVO' })

export type QuotePutPersistVO = z.infer<typeof QuotePutPersistVOSchema>

export const RfeItemOptionVOSchema = z
  .object({
    item_option_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity: BigDecimalSchema.exactOptional(),
    quantity_index: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeItemOptionVO' })

export type RfeItemOptionVO = z.infer<typeof RfeItemOptionVOSchema>

export const RfeItemSimpleEXTVOSchema = z
  .object({
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfe_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfe_item_options: z.array(RfeItemOptionVOSchema).meta({ description: '' }).exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleEXTVO' })

export type RfeItemSimpleEXTVO = z.infer<typeof RfeItemSimpleEXTVOSchema>

export const RfeSuEstimateSimpleVOSchema = z
  .object({
    supplier_estimates: z.array(EstimateSimpleVOSchema).meta({ description: '' }).exactOptional(),
    workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeSuEstimateSimpleVO' })

export type RfeSuEstimateSimpleVO = z.infer<typeof RfeSuEstimateSimpleVOSchema>

export const RfeDetailsVOSchema = z
  .object({
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    details: z
      .string()
      .meta({ description: '', examples: ['sample details'] })
      .exactOptional(),
    estimate_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    estimators: z
      .array(z.string().meta({ examples: ['sample estimators'] }))
      .meta({ description: '' })
      .exactOptional(),
    itemized_tax_and_shipping: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    proposed_order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    requestor: z
      .string()
      .meta({ description: '', examples: ['sample requestor'] })
      .exactOptional(),
    rfe_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfe_items: z.array(RfeItemSimpleEXTVOSchema).meta({ description: '' }).exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    submitted_date: z.iso.date().meta({ description: '' }).exactOptional(),
    supplier_estimates: z
      .array(RfeSuEstimateSimpleVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: '', examples: ['sample title'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeDetailsVO' })

export type RfeDetailsVO = z.infer<typeof RfeDetailsVOSchema>

export const RfeExpandVOSchema = z
  .object({
    result: RfeDetailsVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeExpandVO' })

export type RfeExpandVO = z.infer<typeof RfeExpandVOSchema>

export const RfeItemSimpleVOSchema = z
  .object({
    rfe_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleVO' })

export type RfeItemSimpleVO = z.infer<typeof RfeItemSimpleVOSchema>

export const RfeSimpleVOSchema = z
  .object({
    estimate_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    rfe_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfe_items: z.array(RfeItemSimpleVOSchema).meta({ description: '' }).exactOptional(),
    rfe_title: z
      .string()
      .meta({ description: '', examples: ['sample rfe_title'] })
      .exactOptional(),
    supplier_estimates: z
      .array(RfeSuEstimateSimpleVOSchema)
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeSimpleVO' })

export type RfeSimpleVO = z.infer<typeof RfeSimpleVOSchema>

export const RfeListVOSchema = z
  .object({
    results: z.array(RfeSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfeListVO' })

export type RfeListVO = z.infer<typeof RfeListVOSchema>

export const RfeSpecPOSchema = z
  .object({
    quantity_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_5: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfeSpecPO' })

export type RfeSpecPO = z.infer<typeof RfeSpecPOSchema>

export const RfePOSchema = z
  .object({
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    details: z
      .string()
      .meta({ description: '', examples: ['sample details'] })
      .exactOptional(),
    estimate_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    proposed_order_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    rfe_number: z
      .string()
      .meta({ description: '', examples: ['sample rfe_number'] })
      .exactOptional(),
    rfe_title: z
      .string()
      .meta({ description: '', examples: ['sample rfe_title'] })
      .exactOptional(),
    specs: z.array(RfeSpecPOSchema).meta({ description: '' }).exactOptional(),
    supplier_user_ids: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: ['1'] }),
      )
      .meta({ description: '' })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfePO' })

export type RfePO = z.infer<typeof RfePOSchema>

export const RfqItemBaseVOSchema = z
  .object({
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfq_item_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec: ErgoSpecSimpleVOSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqItemBaseVO' })

export type RfqItemBaseVO = z.infer<typeof RfqItemBaseVOSchema>

export const RfqDetailsVOSchema = z
  .object({
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    proposed_completion_date: z.iso.date().meta({ description: '' }).exactOptional(),
    quote_due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    quotes: z.array(QuoteBaseVOSchema).meta({ description: '' }).exactOptional(),
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    recipient_name: z
      .string()
      .meta({ description: '', examples: ['sample recipient_name'] })
      .exactOptional(),
    requestor_name: z
      .string()
      .meta({ description: '', examples: ['sample requestor_name'] })
      .exactOptional(),
    rfq_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfq_items: z.array(RfqItemBaseVOSchema).meta({ description: '' }).exactOptional(),
    rfq_title: z
      .string()
      .meta({ description: '', examples: ['sample rfq_title'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqDetailsVO' })

export type RfqDetailsVO = z.infer<typeof RfqDetailsVOSchema>

export const RfqExpandVOSchema = z
  .object({
    result: RfqDetailsVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqExpandVO' })

export type RfqExpandVO = z.infer<typeof RfqExpandVOSchema>

export const RfqSimpleVOSchema = z
  .object({
    quotes: z.array(QuoteBaseVOSchema).meta({ description: '' }).exactOptional(),
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    rfq_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    rfq_title: z
      .string()
      .meta({ description: '', examples: ['sample rfq_title'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqSimpleVO' })

export type RfqSimpleVO = z.infer<typeof RfqSimpleVOSchema>

export const RfqListVOSchema = z
  .object({
    result: z.array(RfqSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqListVO' })

export type RfqListVO = z.infer<typeof RfqListVOSchema>

export const RfqVOSchema = z
  .object({
    rfq_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RfqVO' })

export type RfqVO = z.infer<typeof RfqVOSchema>

export const RoleSimpleVOSchema = z
  .object({
    role_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    role_name: z
      .string()
      .meta({ description: '', examples: ['sample role_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RoleSimpleVO' })

export type RoleSimpleVO = z.infer<typeof RoleSimpleVOSchema>

export const RoleListVOSchema = z
  .object({
    result: z.array(RoleSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.RoleListVO' })

export type RoleListVO = z.infer<typeof RoleListVOSchema>

export const ShipmentRequestBaseVOSchema = z
  .object({
    city: z
      .string()
      .meta({ description: '', examples: ['sample city'] })
      .exactOptional(),
    company_name: z
      .string()
      .meta({ description: '', examples: ['sample company_name'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: '', examples: ['sample country'] })
      .exactOptional(),
    country_code: z
      .string()
      .meta({ description: '', examples: ['sample country_code'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    description_or_title: z
      .string()
      .meta({ description: '', examples: ['sample description_or_title'] })
      .exactOptional(),
    due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    is_use_spec_packaging: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    line_1: z
      .string()
      .meta({ description: '', examples: ['sample line_1'] })
      .exactOptional(),
    line_2: z
      .string()
      .meta({ description: '', examples: ['sample line_2'] })
      .exactOptional(),
    line_3: z
      .string()
      .meta({ description: '', examples: ['sample line_3'] })
      .exactOptional(),
    location_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: '', examples: ['sample middle_name'] })
      .exactOptional(),
    postal: z
      .string()
      .meta({ description: '', examples: ['sample postal'] })
      .exactOptional(),
    proof_type: z
      .string()
      .meta({ description: '', examples: ['sample proof_type'] })
      .exactOptional(),
    qty_received: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_requested: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_shipped: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    received_comments: z
      .string()
      .meta({ description: '', examples: ['sample received_comments'] })
      .exactOptional(),
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    requested_shipping_carrier: z
      .string()
      .meta({ description: '', examples: ['sample requested_shipping_carrier'] })
      .exactOptional(),
    requested_shipping_method: z
      .string()
      .meta({ description: '', examples: ['sample requested_shipping_method'] })
      .exactOptional(),
    shipped_comments: z
      .string()
      .meta({ description: '', examples: ['sample shipped_comments'] })
      .exactOptional(),
    shipped_date: z.iso.date().meta({ description: '' }).exactOptional(),
    shipped_in_units: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipped_in_uofm: z
      .string()
      .meta({ description: '', examples: ['sample shipped_in_uofm'] })
      .exactOptional(),
    shipped_shipping_carrier: z
      .string()
      .meta({ description: '', examples: ['sample shipped_shipping_carrier'] })
      .exactOptional(),
    shipped_shipping_method: z
      .string()
      .meta({ description: '', examples: ['sample shipped_shipping_method'] })
      .exactOptional(),
    shipping_cost: BigDecimalSchema.exactOptional(),
    shipping_instruction: z
      .string()
      .meta({ description: '', examples: ['sample shipping_instruction'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: '', examples: ['sample state'] })
      .exactOptional(),
    tax: BigDecimalSchema.exactOptional(),
    tracking_number: z
      .string()
      .meta({ description: '', examples: ['sample tracking_number'] })
      .exactOptional(),
    type: z
      .string()
      .meta({ description: '', examples: ['sample type'] })
      .exactOptional(),
    weight: BigDecimalSchema.exactOptional(),
    weight_uofm: z
      .string()
      .meta({ description: '', examples: ['sample weight_uofm'] })
      .exactOptional(),
    work_phone_number: z
      .string()
      .meta({ description: '', examples: ['sample work_phone_number'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentRequestBaseVO' })

export type ShipmentRequestBaseVO = z.infer<typeof ShipmentRequestBaseVOSchema>

export const ShipmentDetailVOSchema = z
  .object({
    locations: z.array(ShipmentRequestBaseVOSchema).meta({ description: '' }).exactOptional(),
    locations_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_received: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_requested: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_shipped: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    shipment_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipment_status: z
      .string()
      .meta({ description: '', examples: ['sample shipment_status'] })
      .exactOptional(),
    shipped_date: z.iso.date().meta({ description: '' }).exactOptional(),
    spec: SpecBaseVOSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentDetailVO' })

export type ShipmentDetailVO = z.infer<typeof ShipmentDetailVOSchema>

export const ShipmentExpandVOSchema = z
  .object({
    result: ShipmentDetailVOSchema.exactOptional(),
    resut: ShipmentDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentExpandVO' })

export type ShipmentExpandVO = z.infer<typeof ShipmentExpandVOSchema>

export const ShipmentSimpleVOSchema = z
  .object({
    locations_count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_received: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_requested: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_shipped: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    shipment_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipment_status: z
      .string()
      .meta({ description: '', examples: ['sample shipment_status'] })
      .exactOptional(),
    shipped_date: z.iso.date().meta({ description: '' }).exactOptional(),
    spec: SpecBaseVOSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentSimpleVO' })

export type ShipmentSimpleVO = z.infer<typeof ShipmentSimpleVOSchema>

export const ShipmentListVOSchema = z
  .object({
    result: z.array(ShipmentSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentListVO' })

export type ShipmentListVO = z.infer<typeof ShipmentListVOSchema>

export const ShipmentLocationPersistVOSchema = z
  .object({
    due_date: z.iso.date().meta({ description: '' }).exactOptional(),
    qty_received: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_requested: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    qty_shipped: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    received_date: z.iso.date().meta({ description: '' }).exactOptional(),
    shipped_date: z.iso.date().meta({ description: '' }).exactOptional(),
    shipping_cost: BigDecimalSchema.exactOptional(),
    type: z
      .string()
      .meta({ description: '', examples: ['sample type'] })
      .exactOptional(),
  })
  .meta({
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPersistVO',
  })

export type ShipmentLocationPersistVO = z.infer<typeof ShipmentLocationPersistVOSchema>

export const ShipmentLocationPostPersistVOSchema = z
  .object({
    address_line1: z
      .string()
      .meta({ description: '', examples: ['sample address_line1'] })
      .exactOptional(),
    address_line2: z
      .string()
      .meta({ description: '', examples: ['sample address_line2'] })
      .exactOptional(),
    address_line3: z
      .string()
      .meta({ description: '', examples: ['sample address_line3'] })
      .exactOptional(),
    batch_label: z
      .string()
      .meta({ description: '', examples: ['sample batch_label'] })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: '', examples: ['sample city'] })
      .exactOptional(),
    company_name: z
      .string()
      .meta({ description: '', examples: ['sample company_name'] })
      .exactOptional(),
    country_iso_code: z
      .string()
      .meta({ description: '', examples: ['sample country_iso_code'] })
      .exactOptional(),
    delivery_date: z.iso.date().meta({ description: '' }).exactOptional(),
    description_or_title: z
      .string()
      .meta({ description: '', examples: ['sample description_or_title'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    inner_carton_label: z
      .string()
      .meta({ description: '', examples: ['sample inner_carton_label'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: '', examples: ['sample middle_name'] })
      .exactOptional(),
    outer_carton_label: z
      .string()
      .meta({ description: '', examples: ['sample outer_carton_label'] })
      .exactOptional(),
    pallet_lablel: z
      .string()
      .meta({ description: '', examples: ['sample pallet_lablel'] })
      .exactOptional(),
    poof_type: z
      .string()
      .meta({ description: '', examples: ['sample poof_type'] })
      .exactOptional(),
    postal_code: z
      .string()
      .meta({ description: '', examples: ['sample postal_code'] })
      .exactOptional(),
    request_type: z
      .string()
      .meta({ description: '', examples: ['sample request_type'] })
      .exactOptional(),
    requested_quantity: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipment_custom_fields: z
      .array(CustomFieldPersistVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    shipment_request_custom_fields: z
      .array(CustomFieldPersistVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    shipping_carrier: z
      .string()
      .meta({ description: '', examples: ['sample shipping_carrier'] })
      .exactOptional(),
    shipping_instruction: z
      .string()
      .meta({ description: '', examples: ['sample shipping_instruction'] })
      .exactOptional(),
    shpping_method: z
      .string()
      .meta({ description: '', examples: ['sample shpping_method'] })
      .exactOptional(),
    spec_ids: z
      .string()
      .meta({ description: '', examples: ['sample spec_ids'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: '', examples: ['sample state'] })
      .exactOptional(),
    work_phone_number: z
      .string()
      .meta({ description: '', examples: ['sample work_phone_number'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPostPersistVO',
  })

export type ShipmentLocationPostPersistVO = z.infer<typeof ShipmentLocationPostPersistVOSchema>

export const ShipmentLocationsPOSTVOSchema = z
  .object({
    location_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    shipment_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTVO' })

export type ShipmentLocationsPOSTVO = z.infer<typeof ShipmentLocationsPOSTVOSchema>

export const ShipmentLocationsPOSTResultVOSchema = z
  .object({
    results: z.array(ShipmentLocationsPOSTVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTResultVO' })

export type ShipmentLocationsPOSTResultVO = z.infer<typeof ShipmentLocationsPOSTResultVOSchema>

export const SpecHTTPStatusVOSchema = z
  .object({
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecHTTPStatusVO' })

export type SpecHTTPStatusVO = z.infer<typeof SpecHTTPStatusVOSchema>

export const UofmSimpleVOSchema = z
  .object({
    is_default: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    uofm_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    uofm_name: z
      .string()
      .meta({ description: '', examples: ['sample uofm_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.UofmSimpleVO' })

export type UofmSimpleVO = z.infer<typeof UofmSimpleVOSchema>

type SpecSimpleVOType = {
  client_status?: string
  create_date?: string
  created_by?: z.infer<typeof PersonVOSchema>
  job_id?: number
  last_updated?: string
  reference_number?: string
  spec_id?: number
  spec_name?: string
  spec_options_complete?: SpecSimpleVOType[]
  supplier_status?: string
  uofms?: z.infer<typeof UofmSimpleVOSchema>[]
  user_state?: string
}

export const SpecSimpleVOSchema: z.ZodType<SpecSimpleVOType> = z
  .object({
    client_status: z
      .string()
      .meta({ description: '', examples: ['sample client_status'] })
      .exactOptional(),
    create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    created_by: PersonVOSchema.exactOptional(),
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    last_updated: z.iso.date().meta({ description: '' }).exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    spec_options_complete: z
      .array(z.lazy(() => SpecSimpleVOSchema))
      .meta({ description: '' })
      .exactOptional(),
    supplier_status: z
      .string()
      .meta({ description: '', examples: ['sample supplier_status'] })
      .exactOptional(),
    uofms: z.array(UofmSimpleVOSchema).meta({ description: '' }).exactOptional(),
    user_state: z
      .string()
      .meta({ description: '', examples: ['sample user_state'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecSimpleVO' })

export type SpecSimpleVO = z.infer<typeof SpecSimpleVOSchema>

export const SpecListVOSchema = z
  .object({
    results: z.array(SpecSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecListVO' })

export type SpecListVO = z.infer<typeof SpecListVOSchema>

export const SpecVersionPersistVOSchema = z
  .object({
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    qty: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecVersionPersistVO' })

export type SpecVersionPersistVO = z.infer<typeof SpecVersionPersistVOSchema>

export const SpecPersistVOSchema = z
  .object({
    jsonBody: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    product_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_5: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: '', examples: ['sample sku'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    spec_template_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    versions: z.array(SpecVersionPersistVOSchema).meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecPersistVO' })

export type SpecPersistVO = z.infer<typeof SpecPersistVOSchema>

export const SpecSimplestVOSchema = z
  .object({
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecSimplestVO' })

export type SpecSimplestVO = z.infer<typeof SpecSimplestVOSchema>

export const SpecTypeVOSchema = z
  .object({
    spec_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_type_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_type_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecTypeVO' })

export type SpecTypeVO = z.infer<typeof SpecTypeVOSchema>

export const SpecTemplateDetailVOSchema = z
  .object({
    created_by: PersonVOSchema.exactOptional(),
    created_date: z.iso.date().meta({ description: '' }).exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_externally_published: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_locked: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_date: z.iso.date().meta({ description: '' }).exactOptional(),
    product_type: z
      .string()
      .meta({ description: '', examples: ['sample product_type'] })
      .exactOptional(),
    product_type_info: ProductTypeVOSchema.exactOptional(),
    spec_template_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_template_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_template_name'] })
      .exactOptional(),
    spec_type: SpecTypeVOSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateDetailVO' })

export type SpecTemplateDetailVO = z.infer<typeof SpecTemplateDetailVOSchema>

export const SpecTemplateExpandVOSchema = z
  .object({
    result: SpecTemplateDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateExpandVO' })

export type SpecTemplateExpandVO = z.infer<typeof SpecTemplateExpandVOSchema>

export const SpecTemplateSimpleVOSchema = z
  .object({
    created_by: PersonVOSchema.exactOptional(),
    created_date: z.iso.date().meta({ description: '' }).exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_externally_published: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_locked: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_date: z.iso.date().meta({ description: '' }).exactOptional(),
    spec_template_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_template_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_template_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateSimpleVO' })

export type SpecTemplateSimpleVO = z.infer<typeof SpecTemplateSimpleVOSchema>

export const SpecTemplateListVOSchema = z
  .object({
    results: z.array(SpecTemplateSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateListVO' })

export type SpecTemplateListVO = z.infer<typeof SpecTemplateListVOSchema>

export const SpecTypeFieldsVOSchema = z
  .any()
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsVO' })

export type SpecTypeFieldsVO = z.infer<typeof SpecTypeFieldsVOSchema>

export const SpecTypeFieldsListVOSchema = z
  .object({
    result: SpecTypeFieldsVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsListVO' })

export type SpecTypeFieldsListVO = z.infer<typeof SpecTypeFieldsListVOSchema>

export const SpecTypePersistVOSchema = z
  .object({
    prdType_labels: z
      .array(z.string().meta({ examples: ['sample prdType_labels'] }))
      .meta({ description: '' })
      .exactOptional(),
    spec_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecTypePersistVO' })

export type SpecTypePersistVO = z.infer<typeof SpecTypePersistVOSchema>

export const SpecUpdatePersistVOSchema = z
  .object({
    inks_and_paper: z.array(PropertyPersistVOSchema).meta({ description: '' }).exactOptional(),
    product_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_5: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: '', examples: ['sample sku'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecUpdatePersistVO' })

export type SpecUpdatePersistVO = z.infer<typeof SpecUpdatePersistVOSchema>

export const SpecVOSchema = z
  .object({
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SpecVO' })

export type SpecVO = z.infer<typeof SpecVOSchema>

export const SupplierWorkgroupBasicVOSchema = z
  .object({
    bu_supplier_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    bu_supplier_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample bu_supplier_workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupBasicVO' })

export type SupplierWorkgroupBasicVO = z.infer<typeof SupplierWorkgroupBasicVOSchema>

export const SupplierWorkgroupDetailVOSchema = z
  .object({
    additional_workgroups_contain_same_supplier: z
      .array(SupplierWorkgroupBasicVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    bu_supplier_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    bu_supplier_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample bu_supplier_workgroup_name'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample client_workgroup_name'] })
      .exactOptional(),
    is_approved: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    supplier_code: z
      .string()
      .meta({ description: '', examples: ['sample supplier_code'] })
      .exactOptional(),
    supplier_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    supplier_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample supplier_workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupDetailVO' })

export type SupplierWorkgroupDetailVO = z.infer<typeof SupplierWorkgroupDetailVOSchema>

export const SupplierWorkgroupExpandVOSchema = z
  .object({
    result: SupplierWorkgroupDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupExpandVO' })

export type SupplierWorkgroupExpandVO = z.infer<typeof SupplierWorkgroupExpandVOSchema>

export const SupplierWorkgroupSimpleVOSchema = z
  .object({
    bu_supplier_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    bu_supplier_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample bu_supplier_workgroup_name'] })
      .exactOptional(),
    client_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    client_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample client_workgroup_name'] })
      .exactOptional(),
    is_approved: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    supplier_code: z
      .string()
      .meta({ description: '', examples: ['sample supplier_code'] })
      .exactOptional(),
    supplier_workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    supplier_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample supplier_workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupSimpleVO' })

export type SupplierWorkgroupSimpleVO = z.infer<typeof SupplierWorkgroupSimpleVOSchema>

export const SupplierWorkgroupListVOSchema = z
  .object({
    result: z.array(SupplierWorkgroupSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupListVO' })

export type SupplierWorkgroupListVO = z.infer<typeof SupplierWorkgroupListVOSchema>

export const TaskCreatedVOSchema = z
  .object({
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.ne.TaskCreatedVO' })

export type TaskCreatedVO = z.infer<typeof TaskCreatedVOSchema>

export const TaskDetailVOSchema = z
  .object({
    actual_duration: BigDecimalSchema.exactOptional(),
    actual_end: z.iso.date().meta({ description: '' }).exactOptional(),
    actual_hours: BigDecimalSchema.exactOptional(),
    actual_start: z.iso.date().meta({ description: '' }).exactOptional(),
    assign_to: PersonVOSchema.exactOptional(),
    baseline_duration: BigDecimalSchema.exactOptional(),
    baseline_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
    baseline_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    creator_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample creator_workgroup_name'] })
      .exactOptional(),
    current_duration: BigDecimalSchema.exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    is_milestone: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_by: PersonVOSchema.exactOptional(),
    mod_date: z.iso.date().meta({ description: '' }).exactOptional(),
    percent_complete: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    plan_duration: BigDecimalSchema.exactOptional(),
    plan_end: z.iso.date().meta({ description: '' }).exactOptional(),
    plan_start: z.iso.date().meta({ description: '' }).exactOptional(),
    priority: z
      .string()
      .meta({ description: '', examples: ['sample priority'] })
      .exactOptional(),
    requested_by: PersonVOSchema.exactOptional(),
    schedule_code: z
      .string()
      .meta({ description: '', examples: ['sample schedule_code'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_name: z
      .string()
      .meta({ description: '', examples: ['sample task_name'] })
      .exactOptional(),
    task_type: z
      .string()
      .meta({ description: '', examples: ['sample task_type'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskDetailVO' })

export type TaskDetailVO = z.infer<typeof TaskDetailVOSchema>

export const TaskDetailWorkgroupLevelVOSchema = z
  .object({
    actual_duration: BigDecimalSchema.exactOptional(),
    actual_end: z.iso.date().meta({ description: '' }).exactOptional(),
    actual_hours: BigDecimalSchema.exactOptional(),
    actual_start: z.iso.date().meta({ description: '' }).exactOptional(),
    assign_to: PersonVOSchema.exactOptional(),
    baseline_duration: BigDecimalSchema.exactOptional(),
    baseline_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
    baseline_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    creator_workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample creator_workgroup_name'] })
      .exactOptional(),
    current_duration: BigDecimalSchema.exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    is_milestone: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_by: PersonVOSchema.exactOptional(),
    mod_date: z.iso.date().meta({ description: '' }).exactOptional(),
    percent_complete: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    plan_duration: BigDecimalSchema.exactOptional(),
    plan_end: z.iso.date().meta({ description: '' }).exactOptional(),
    plan_start: z.iso.date().meta({ description: '' }).exactOptional(),
    priority: z
      .string()
      .meta({ description: '', examples: ['sample priority'] })
      .exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    requested_by: PersonVOSchema.exactOptional(),
    schedule_code: z
      .string()
      .meta({ description: '', examples: ['sample schedule_code'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_name: z
      .string()
      .meta({ description: '', examples: ['sample task_name'] })
      .exactOptional(),
    task_type: z
      .string()
      .meta({ description: '', examples: ['sample task_type'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskDetailWorkgroupLevelVO' })

export type TaskDetailWorkgroupLevelVO = z.infer<typeof TaskDetailWorkgroupLevelVOSchema>

export const TaskExpandVOSchema = z
  .object({
    result: TaskDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskExpandVO' })

export type TaskExpandVO = z.infer<typeof TaskExpandVOSchema>

export const TaskExpandWorkgroupLevelVOSchema = z
  .object({
    result: TaskDetailWorkgroupLevelVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskExpandWorkgroupLevelVO' })

export type TaskExpandWorkgroupLevelVO = z.infer<typeof TaskExpandWorkgroupLevelVOSchema>

export const TaskSimpleVOSchema = z
  .object({
    actual_end: z.iso.date().meta({ description: '' }).exactOptional(),
    actual_hours: BigDecimalSchema.exactOptional(),
    actual_start: z.iso.date().meta({ description: '' }).exactOptional(),
    assign_to: PersonVOSchema.exactOptional(),
    baseline_duration: BigDecimalSchema.exactOptional(),
    baseline_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
    baseline_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
    current_duration: BigDecimalSchema.exactOptional(),
    is_milestone: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    mod_date: z.iso.date().meta({ description: '' }).exactOptional(),
    plan_end: z.iso.date().meta({ description: '' }).exactOptional(),
    plan_start: z.iso.date().meta({ description: '' }).exactOptional(),
    priority: z
      .string()
      .meta({ description: '', examples: ['sample priority'] })
      .exactOptional(),
    schedule_code: z
      .string()
      .meta({ description: '', examples: ['sample schedule_code'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_name: z
      .string()
      .meta({ description: '', examples: ['sample task_name'] })
      .exactOptional(),
    task_type: z
      .string()
      .meta({ description: '', examples: ['sample task_type'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskSimpleVO' })

export type TaskSimpleVO = z.infer<typeof TaskSimpleVOSchema>

export const TaskListVOSchema = z
  .object({
    results: z.array(TaskSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskListVO' })

export type TaskListVO = z.infer<typeof TaskListVOSchema>

export const TaskPersistVOSchema = z
  .object({
    actual_duration: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    actual_duration_hour: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    actual_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
    actual_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
    assign_to_user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    comments: z
      .string()
      .meta({ description: '', examples: ['sample comments'] })
      .exactOptional(),
    contributors: z
      .string()
      .meta({ description: '', examples: ['sample contributors'] })
      .exactOptional(),
    custom_status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: '', examples: ['sample name'] })
      .exactOptional(),
    percentage_complete: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    priority: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    revised_duration: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    revised_duration_hour: z
      .number()
      .meta({ description: '', examples: ['1.1'] })
      .exactOptional(),
    revised_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
    revised_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
    status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.vo.TaskPersistVO' })

export type TaskPersistVO = z.infer<typeof TaskPersistVOSchema>

export const TaskPriorityVOSchema = z
  .object({
    task_priority_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_priority_name: z
      .string()
      .meta({ description: '', examples: ['sample task_priority_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityVO' })

export type TaskPriorityVO = z.infer<typeof TaskPriorityVOSchema>

export const TaskPriorityListVOSchema = z
  .object({
    results: z.array(TaskPriorityVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityListVO' })

export type TaskPriorityListVO = z.infer<typeof TaskPriorityListVOSchema>

export const TaskStatusVOSchema = z
  .object({
    task_status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_status_name: z
      .string()
      .meta({ description: '', examples: ['sample task_status_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskStatusVO' })

export type TaskStatusVO = z.infer<typeof TaskStatusVOSchema>

export const TaskStatusListVOSchema = z
  .object({
    results: z.array(TaskStatusVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskStatusListVO' })

export type TaskStatusListVO = z.infer<typeof TaskStatusListVOSchema>

export const TaskTimeCardVOSchema = z
  .object({
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_name: z
      .string()
      .meta({ description: '', examples: ['sample task_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskTimeCardVO' })

export type TaskTimeCardVO = z.infer<typeof TaskTimeCardVOSchema>

export const TaskTypeSimpleVOSchema = z
  .object({
    task_type: z
      .string()
      .meta({ description: '', examples: ['sample task_type'] })
      .exactOptional(),
    task_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskTypeSimpleVO' })

export type TaskTypeSimpleVO = z.infer<typeof TaskTypeSimpleVOSchema>

export const TaskTypeListVOSchema = z
  .object({
    results: z.array(TaskTypeSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskTypeListVO' })

export type TaskTypeListVO = z.infer<typeof TaskTypeListVOSchema>

export const TaskWorkgroupLevelSimpleVOSchema = z
  .object({
    actual_end: z.iso.date().meta({ description: '' }).exactOptional(),
    actual_hours: BigDecimalSchema.exactOptional(),
    actual_start: z.iso.date().meta({ description: '' }).exactOptional(),
    assign_to: PersonVOSchema.exactOptional(),
    baseline_duration: BigDecimalSchema.exactOptional(),
    baseline_end_date: z.iso.date().meta({ description: '' }).exactOptional(),
    baseline_start_date: z.iso.date().meta({ description: '' }).exactOptional(),
    current_duration: BigDecimalSchema.exactOptional(),
    is_milestone: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    mod_date: z.iso.date().meta({ description: '' }).exactOptional(),
    plan_end: z.iso.date().meta({ description: '' }).exactOptional(),
    plan_start: z.iso.date().meta({ description: '' }).exactOptional(),
    priority: z
      .string()
      .meta({ description: '', examples: ['sample priority'] })
      .exactOptional(),
    project: ProjectBaseVOSchema.exactOptional(),
    schedule_code: z
      .string()
      .meta({ description: '', examples: ['sample schedule_code'] })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: '', examples: ['sample status'] })
      .exactOptional(),
    task_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    task_name: z
      .string()
      .meta({ description: '', examples: ['sample task_name'] })
      .exactOptional(),
    task_type: z
      .string()
      .meta({ description: '', examples: ['sample task_type'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelSimpleVO' })

export type TaskWorkgroupLevelSimpleVO = z.infer<typeof TaskWorkgroupLevelSimpleVOSchema>

export const TaskWorkgroupLevelListVOSchema = z
  .object({
    results: z.array(TaskWorkgroupLevelSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelListVO' })

export type TaskWorkgroupLevelListVO = z.infer<typeof TaskWorkgroupLevelListVOSchema>

export const TeamMemberBaseInfVOSchema = z
  .object({
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
    teammember_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamMemberBaseInfVO' })

export type TeamMemberBaseInfVO = z.infer<typeof TeamMemberBaseInfVOSchema>

export const TeamMemberSimpleVOSchema = z
  .object({
    company_name: z
      .string()
      .meta({ description: '', examples: ['sample company_name'] })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: '', examples: ['sample name'] })
      .exactOptional(),
    phone: z
      .string()
      .meta({ description: '', examples: ['sample phone'] })
      .exactOptional(),
    role: z
      .string()
      .meta({ description: '', examples: ['sample role'] })
      .exactOptional(),
    teammember_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamMemberSimpleVO' })

export type TeamMemberSimpleVO = z.infer<typeof TeamMemberSimpleVOSchema>

export const TeamMemberListVOSchema = z
  .object({
    results: z.array(TeamMemberSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamMemberListVO' })

export type TeamMemberListVO = z.infer<typeof TeamMemberListVOSchema>

export const TeamMemberPOSchema = z
  .object({
    role_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    team_template_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.TeamMemberPO' })

export type TeamMemberPO = z.infer<typeof TeamMemberPOSchema>

export const UserPersonVOSchema = z
  .object({
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: '', examples: ['sample middle_name'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.UserPersonVO' })

export type UserPersonVO = z.infer<typeof UserPersonVOSchema>

export const TeamTemplateItemVOSchema = z
  .object({ role: RoleSimpleVOSchema.exactOptional(), user: UserPersonVOSchema.exactOptional() })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateItemVO' })

export type TeamTemplateItemVO = z.infer<typeof TeamTemplateItemVOSchema>

export const TeamTemplateDetailVOSchema = z
  .object({
    team_teample_item: z.array(TeamTemplateItemVOSchema).meta({ description: '' }).exactOptional(),
    team_template_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    team_template_name: z
      .string()
      .meta({ description: '', examples: ['sample team_template_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateDetailVO' })

export type TeamTemplateDetailVO = z.infer<typeof TeamTemplateDetailVOSchema>

export const TeamTemplateExpandVOSchema = z
  .object({
    results: TeamTemplateDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateExpandVO' })

export type TeamTemplateExpandVO = z.infer<typeof TeamTemplateExpandVOSchema>

export const TeamTemplateListVOSchema = z
  .object({
    results: z.array(TeamTemplateSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateListVO' })

export type TeamTemplateListVO = z.infer<typeof TeamTemplateListVOSchema>

export const TimeCardLineVOSchema = z
  .object({
    activity_name: z
      .string()
      .meta({ description: '', examples: ['sample activity_name'] })
      .exactOptional(),
    day1_hours_spent: BigDecimalSchema.exactOptional(),
    day2_hours_spent: BigDecimalSchema.exactOptional(),
    day3_hours_spent: BigDecimalSchema.exactOptional(),
    day4_hours_spent: BigDecimalSchema.exactOptional(),
    day5_hours_spent: BigDecimalSchema.exactOptional(),
    day6_hours_spent: BigDecimalSchema.exactOptional(),
    day7_hours_spent: BigDecimalSchema.exactOptional(),
    project: ProjectTimeCardVOSchema.exactOptional(),
    task: TaskTimeCardVOSchema.exactOptional(),
    time_card_line_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    total_hours_spent: BigDecimalSchema.exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardLineVO' })

export type TimeCardLineVO = z.infer<typeof TimeCardLineVOSchema>

export const TimeCardDetailVOSchema = z
  .object({
    billable_hours: BigDecimalSchema.exactOptional(),
    is_submit: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_date: z.iso.date().meta({ description: '' }).exactOptional(),
    no_of_workdays: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    nonbillable_hours: BigDecimalSchema.exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    time_card_line: z.array(TimeCardLineVOSchema).meta({ description: '' }).exactOptional(),
    timecard_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    total_hours: BigDecimalSchema.exactOptional(),
    week_beginning: z.iso.date().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardDetailVO' })

export type TimeCardDetailVO = z.infer<typeof TimeCardDetailVOSchema>

export const TimeCardSimpleVOSchema = z
  .object({
    is_submit: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_date: z.iso.date().meta({ description: '' }).exactOptional(),
    no_of_workdays: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    timecard_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    total_hours: BigDecimalSchema.exactOptional(),
    week_beginning: z.iso.date().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardSimpleVO' })

export type TimeCardSimpleVO = z.infer<typeof TimeCardSimpleVOSchema>

export const TimeCardListVOSchema = z
  .object({
    results: z.array(TimeCardSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardListVO' })

export type TimeCardListVO = z.infer<typeof TimeCardListVOSchema>

export const TimeCardReceivedDetailVOSchema = z
  .object({
    billable_hours: BigDecimalSchema.exactOptional(),
    is_submit: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    last_updated_date: z.iso.date().meta({ description: '' }).exactOptional(),
    no_of_workdays: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    nonbillable_hours: BigDecimalSchema.exactOptional(),
    owner: PersonVOSchema.exactOptional(),
    submit_date: z.iso.date().meta({ description: '' }).exactOptional(),
    time_card_line: z.array(TimeCardLineVOSchema).meta({ description: '' }).exactOptional(),
    timecard_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    total_hours: BigDecimalSchema.exactOptional(),
    week_beginning: z.iso.date().meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.TimeCardReceivedDetailVO' })

export type TimeCardReceivedDetailVO = z.infer<typeof TimeCardReceivedDetailVOSchema>

export const UserDetailsVOSchema = z
  .object({
    address: MapSchema.exactOptional(),
    company_name: z
      .string()
      .meta({ description: '', examples: ['sample company_name'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    fax_number: z
      .string()
      .meta({ description: '', examples: ['sample fax_number'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: '', examples: ['sample locale'] })
      .exactOptional(),
    middle_name: z
      .string()
      .meta({ description: '', examples: ['sample middle_name'] })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: '', examples: ['sample organization'] })
      .exactOptional(),
    phone_number: z
      .string()
      .meta({ description: '', examples: ['sample phone_number'] })
      .exactOptional(),
    time_zone: z
      .string()
      .meta({ description: '', examples: ['sample time_zone'] })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: '', examples: ['sample title'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.UserDetailsVO' })

export type UserDetailsVO = z.infer<typeof UserDetailsVOSchema>

export const UserDetailsExpandVOSchema = z
  .object({
    result: UserDetailsVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.UserDetailsExpandVO' })

export type UserDetailsExpandVO = z.infer<typeof UserDetailsExpandVOSchema>

export const V1x1SpecPamAndAttPOSchema = z
  .object({
    attribute_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    attribute_value: ObjectSchema.exactOptional(),
    label: z
      .string()
      .meta({ description: '', examples: ['sample label'] })
      .exactOptional(),
    param_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    param_name: z
      .string()
      .meta({ description: '', examples: ['sample param_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1SpecPamAndAttPO' })

export type V1x1SpecPamAndAttPO = z.infer<typeof V1x1SpecPamAndAttPOSchema>

export const V1x1ProperyPOSchema = z
  .object({
    property_attributes: z
      .array(V1x1SpecPamAndAttPOSchema)
      .meta({ description: '' })
      .exactOptional(),
    property_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    property_name: z
      .string()
      .meta({ description: '', examples: ['sample property_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1ProperyPO' })

export type V1x1ProperyPO = z.infer<typeof V1x1ProperyPOSchema>

export const V1X1SpecUpdatingPOSchema = z
  .object({
    first_level_custom_fields: V1x1ProperyPOSchema.exactOptional(),
    header_custom_fields: V1x1ProperyPOSchema.exactOptional(),
    product_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_5: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    second_level_custom_fields: z
      .array(V1x1ProperyPOSchema)
      .meta({ description: '' })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: '', examples: ['sample sku'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    spec_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    versions: z.array(SpecVersionPersistVOSchema).meta({ description: '' }).exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1X1SpecUpdatingPO' })

export type V1X1SpecUpdatingPO = z.infer<typeof V1X1SpecUpdatingPOSchema>

export const V1x1InvitedTeamMemberVOSchema = z
  .object({
    role: RoleSimpleVOSchema.exactOptional(),
    team_member_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    user: UserPersonVOSchema.exactOptional(),
    was_invited_before: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberVO' })

export type V1x1InvitedTeamMemberVO = z.infer<typeof V1x1InvitedTeamMemberVOSchema>

export const V1x1InvitedTeamMemberResultsVOSchema = z
  .object({
    results: z.array(V1x1InvitedTeamMemberVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberResultsVO' })

export type V1x1InvitedTeamMemberResultsVO = z.infer<typeof V1x1InvitedTeamMemberResultsVOSchema>

export const V1x1SpecPamAndAttVOSchema = z
  .object({
    attribute_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    attribute_value: ObjectSchema.exactOptional(),
    label: z
      .string()
      .meta({ description: '', examples: ['sample label'] })
      .exactOptional(),
    param_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    param_name: z
      .string()
      .meta({ description: '', examples: ['sample param_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecPamAndAttVO' })

export type V1x1SpecPamAndAttVO = z.infer<typeof V1x1SpecPamAndAttVOSchema>

export const V1x1ProperyVOSchema = z
  .object({
    property_attributes: z
      .array(V1x1SpecPamAndAttVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    property_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    property_name: z
      .string()
      .meta({ description: '', examples: ['sample property_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1ProperyVO' })

export type V1x1ProperyVO = z.infer<typeof V1x1ProperyVOSchema>

export const V1x1SpecDetailVOSchema = z
  .object({
    client_status: z
      .string()
      .meta({ description: '', examples: ['sample client_status'] })
      .exactOptional(),
    create_date: z.iso.date().meta({ description: '' }).exactOptional(),
    created_by: PersonVOSchema.exactOptional(),
    first_level_custom_fields: V1x1ProperyVOSchema.exactOptional(),
    header_custom_fields: V1x1ProperyVOSchema.exactOptional(),
    job_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    last_updated: z.iso.date().meta({ description: '' }).exactOptional(),
    product_type: z
      .string()
      .meta({ description: '', examples: ['sample product_type'] })
      .exactOptional(),
    product_type_info: ProductTypeVOSchema.exactOptional(),
    quantity_1: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_2: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_3: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_4: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    quantity_5: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    reference_number: z
      .string()
      .meta({ description: '', examples: ['sample reference_number'] })
      .exactOptional(),
    second_level_custom_fields: z
      .array(V1x1ProperyVOSchema)
      .meta({ description: '' })
      .exactOptional(),
    sku: z
      .string()
      .meta({ description: '', examples: ['sample sku'] })
      .exactOptional(),
    spec_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    spec_name: z
      .string()
      .meta({ description: '', examples: ['sample spec_name'] })
      .exactOptional(),
    spec_options: z.array(SpecSimplestVOSchema).meta({ description: '' }).exactOptional(),
    spec_options_complete: z.array(SpecSimpleVOSchema).meta({ description: '' }).exactOptional(),
    spec_original: SpecSimplestVOSchema.exactOptional(),
    spec_type: SpecTypeVOSchema.exactOptional(),
    supplier_status: z
      .string()
      .meta({ description: '', examples: ['sample supplier_status'] })
      .exactOptional(),
    uofms: z.array(UofmSimpleVOSchema).meta({ description: '' }).exactOptional(),
    user_state: z
      .string()
      .meta({ description: '', examples: ['sample user_state'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecDetailVO' })

export type V1x1SpecDetailVO = z.infer<typeof V1x1SpecDetailVOSchema>

export const V1x1SpecExpandVOSchema = z
  .object({
    result: V1x1SpecDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecExpandVO' })

export type V1x1SpecExpandVO = z.infer<typeof V1x1SpecExpandVOSchema>

export const WgSpecPrdTypeRegPersistVOSchema = z
  .object({
    enableDifferentiatePrdTypePreference: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    spec_prdType_list: z.array(SpecTypePersistVOSchema).meta({ description: '' }).exactOptional(),
  })
  .meta({
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.WgSpecPrdTypeRegPersistVO',
  })

export type WgSpecPrdTypeRegPersistVO = z.infer<typeof WgSpecPrdTypeRegPersistVOSchema>

export const WgTaskStatusVOSchema = z
  .object({
    description: z
      .string()
      .meta({ description: '', examples: ['sample description'] })
      .exactOptional(),
    is_active: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    is_default: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    task_status_name: z
      .string()
      .meta({ description: '', examples: ['sample task_status_name'] })
      .exactOptional(),
    tasks_status_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusVO' })

export type WgTaskStatusVO = z.infer<typeof WgTaskStatusVOSchema>

export const WgTaskStatusListVOSchema = z
  .object({
    result: z.array(WgTaskStatusVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusListVO' })

export type WgTaskStatusListVO = z.infer<typeof WgTaskStatusListVOSchema>

export const WorkgroupAttributeVOSchema = z
  .object({
    is_checked: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    label: z
      .string()
      .meta({ description: '', examples: ['sample label'] })
      .exactOptional(),
    product_type_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeVO' })

export type WorkgroupAttributeVO = z.infer<typeof WorkgroupAttributeVOSchema>

export const WorkgroupAttributeListVOSchema = z
  .object({
    result: z.array(WorkgroupAttributeVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeListVO' })

export type WorkgroupAttributeListVO = z.infer<typeof WorkgroupAttributeListVOSchema>

export const WorkgroupDetailVOSchema = z
  .object({
    address_line1: z
      .string()
      .meta({ description: '', examples: ['sample address_line1'] })
      .exactOptional(),
    address_line2: z
      .string()
      .meta({ description: '', examples: ['sample address_line2'] })
      .exactOptional(),
    address_line3: z
      .string()
      .meta({ description: '', examples: ['sample address_line3'] })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: '', examples: ['sample city'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: '', examples: ['sample country'] })
      .exactOptional(),
    country_code: z
      .string()
      .meta({ description: '', examples: ['sample country_code'] })
      .exactOptional(),
    custom_fields: z.array(PropertyPaAndAttVOSchema).meta({ description: '' }).exactOptional(),
    default_currency: z
      .string()
      .meta({ description: '', examples: ['sample default_currency'] })
      .exactOptional(),
    portal: z
      .string()
      .meta({ description: '', examples: ['sample portal'] })
      .exactOptional(),
    postal: z
      .string()
      .meta({ description: '', examples: ['sample postal'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: '', examples: ['sample state'] })
      .exactOptional(),
    workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupDetailVO' })

export type WorkgroupDetailVO = z.infer<typeof WorkgroupDetailVOSchema>

export const WorkgroupExpandVOSchema = z
  .object({
    result: WorkgroupDetailVOSchema.exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupExpandVO' })

export type WorkgroupExpandVO = z.infer<typeof WorkgroupExpandVOSchema>

export const WorkgroupHTTPStatusVOSchema = z
  .object({
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
    workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupHTTPStatusVO' })

export type WorkgroupHTTPStatusVO = z.infer<typeof WorkgroupHTTPStatusVOSchema>

export const WorkgroupSimpleVOSchema = z
  .object({
    is_default: z
      .boolean()
      .meta({ description: '', examples: ['false'] })
      .exactOptional(),
    parent_workgroup: WorkgroupBaseVOSchema.exactOptional(),
    workgroup_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupSimpleVO' })

export type WorkgroupSimpleVO = z.infer<typeof WorkgroupSimpleVOSchema>

export const WorkgroupListVOSchema = z
  .object({
    results: z.array(WorkgroupSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupListVO' })

export type WorkgroupListVO = z.infer<typeof WorkgroupListVOSchema>

export const WorkgroupMembersSimpleVOSchema = z
  .object({
    email: z
      .string()
      .meta({ description: '', examples: ['sample email'] })
      .exactOptional(),
    first_name: z
      .string()
      .meta({ description: '', examples: ['sample first_name'] })
      .exactOptional(),
    last_name: z
      .string()
      .meta({ description: '', examples: ['sample last_name'] })
      .exactOptional(),
    user_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersSimpleVO' })

export type WorkgroupMembersSimpleVO = z.infer<typeof WorkgroupMembersSimpleVOSchema>

export const WorkgroupMembersListVOSchema = z
  .object({
    results: z.array(WorkgroupMembersSimpleVOSchema).meta({ description: '' }).exactOptional(),
    status_code: z
      .int32()
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    status_reason: z
      .string()
      .meta({ description: '', examples: ['sample status_reason'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersListVO' })

export type WorkgroupMembersListVO = z.infer<typeof WorkgroupMembersListVOSchema>

export const WorkgroupUpdPersistVOSchema = z
  .object({
    address_line1: z
      .string()
      .meta({ description: '', examples: ['sample address_line1'] })
      .exactOptional(),
    address_line2: z
      .string()
      .meta({ description: '', examples: ['sample address_line2'] })
      .exactOptional(),
    address_line3: z
      .string()
      .meta({ description: '', examples: ['sample address_line3'] })
      .exactOptional(),
    city: z
      .string()
      .meta({ description: '', examples: ['sample city'] })
      .exactOptional(),
    country: z
      .string()
      .meta({ description: '', examples: ['sample country'] })
      .exactOptional(),
    custom_fields: z.array(CustomFieldPersistVOSchema).meta({ description: '' }).exactOptional(),
    decimal_places: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '', examples: ['1'] })
      .exactOptional(),
    postal: z
      .string()
      .meta({ description: '', examples: ['sample postal'] })
      .exactOptional(),
    state: z
      .string()
      .meta({ description: '', examples: ['sample state'] })
      .exactOptional(),
    workgroup_name: z
      .string()
      .meta({ description: '', examples: ['sample workgroup_name'] })
      .exactOptional(),
  })
  .meta({ description: 'Java type: com.noosh.nooshapi.vo.WorkgroupUpdPersistVO' })

export type WorkgroupUpdPersistVO = z.infer<typeof WorkgroupUpdPersistVOSchema>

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
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: FileTagResponseVOSchema,
})

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: FileResponseVOSchema,
})

export const post11WorkgroupsWorkgroupIdProjectsProjectIdFilesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  form: z.file(),
  response: FileResponseVOSchema,
})

export const get11WorkgroupsWorkgroupIdProjectsProjectIdFilesFileIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), file_id: z.string() }),
  response: FileResponseVOSchema,
})

export const get11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
  response: V1x1SpecExpandVOSchema,
})

export const put11WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
  json: V1X1SpecUpdatingPOSchema,
  response: SpecHTTPStatusVOSchema,
})

export const post11WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: TeamMemberPOSchema,
  response: V1x1InvitedTeamMemberResultsVOSchema,
})

export const get11WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), spec_type_id: z.string() }),
  response: SpecTypeFieldsListVOSchema,
})

export const getV1CountriesHandler = defineHandler({ response: CountryListVOSchema })

export const getV1WorkgroupsHandler = defineHandler({
  query: z.object({
    workgroup_name: z.string().exactOptional(),
    workgroup_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: WorkgroupListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdAutomaticInvitationsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: AutomaticInvitationsListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdBillingRecipientsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ContactsListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdBuyOrdersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: OrderWorkgroupLevelListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdBuyOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), order_id: z.string() }),
  response: OrderExpandWorkgroupLevelVOSchema,
})

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ClientWorkgroupListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }),
  response: ClientWorkgroupExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectCategoryHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }),
    response: ProjectCategoryListVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectHomeUserFieldsHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }),
    response: ProjectHomeUserFieldsListVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdClientWorkgroupsClientWorkgroupIdProjectStatusHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), client_workgroup_id: z.string() }),
    response: ProjectStatusListVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdContactsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ContactsListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdContactsUserIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), user_id: z.string() }),
  response: UserDetailsExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdCustomTaskStatusHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: WgTaskStatusListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdCustomTaskTypesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TaskTypeListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdDeactivationReasonsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: DeactivationReasonListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdDefaultTaskPriorityHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TaskPriorityListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdDefaultTaskStatusHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TaskStatusListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdDetailHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: WorkgroupExpandVOSchema,
})

export const putV1WorkgroupsWorkgroupIdDetailHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  json: WorkgroupUpdPersistVOSchema,
  response: WorkgroupHTTPStatusVOSchema,
})

export const getV1WorkgroupsWorkgroupIdExchangeRateHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: MultiExchangeRateListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdExchangeRateHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  json: MultiExchangeRatePersistListVOSchema,
  response: HTTPStatusSchema,
})

export const getV1WorkgroupsWorkgroupIdMyTimeCardsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TimeCardListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdMyTimeCardsTimeCardIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), timeCard_id: z.string() }),
  response: TimeCardDetailVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProductTypesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: WorkgroupAttributeListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: WorkgroupAttributeListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProductTypesOfSpecTypesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  json: WgSpecPrdTypeRegPersistVOSchema,
  response: WgSpecPrdTypeRegPersistVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProfileImageHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  json: z.file(),
  response: ProfileImageVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectCategoryHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ProjectCategoryListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectHomeUserFieldsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ProjectHomeUserFieldsListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectStatusHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ProjectStatusListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ProjectListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  json: ProjectPersistVOSchema,
  response: ProjectVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: ProjectExpandVOSchema,
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: ProjectPersistVOSchema,
  response: HTTPStatusVOSchema,
})

export const deleteV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: HTTPStatusVOSchema,
})

export const patchV1WorkgroupsWorkgroupIdProjectsProjectIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: ProjectPatchPOSchema,
  response: HTTPStatusVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: OrderListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: OrderPOSchema,
  response: OrderPOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
  response: OrderDetailVOSchema,
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdBuyOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
  json: OrderUpdPersistVOSchema,
  response: OrderVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdChildrenHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: ProjectIdListVOSchema,
  response: HTTPStatusVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: EstimateListExpandVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: EstimatePOSchema,
  response: EstimatePOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdEstimatesEstimateIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), estimate_id: z.string() }),
  response: EstimateExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesOrdersOrderIdHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
    response: InvoiceDetailListExpandVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }),
  response: InvoiceExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdInvoicesInvoiceIdFilesHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), project_id: z.string(), invoice_id: z.string() }),
    response: FileListResponseVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdMemberrolesUserIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), user_id: z.string() }),
  response: RoleListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
  response: OrderDetailWithIndicatorVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  query: z.object({
    'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
  }),
  response: QuoteListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), quote_id: z.string() }),
  response: QuoteExpandVOSchema,
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdQuotesQuoteIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), quote_id: z.string() }),
  json: QuotePutPersistVOSchema,
  response: HTTPStatusVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: RfeListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdRfesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: RfePOSchema,
  response: RfqVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfesRfeIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), rfe_id: z.string() }),
  response: RfeExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: RfqListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdRfqsRfqIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), rfq_id: z.string() }),
  response: RfqExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: OrderListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
  response: OrderDetailVOSchema,
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdSellOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), order_id: z.string() }),
  json: OrderUpdPersistVOSchema,
  response: OrderVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: ShipmentListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: ShipmentLocationPostPersistVOSchema,
  response: ShipmentLocationsPOSTResultVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), shipment_id: z.string() }),
  response: ShipmentExpandVOSchema,
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdShipmentsShipmentIdLocationsLocationIdHandler =
  defineHandler({
    param: z.object({
      workgroup_id: z.string(),
      project_id: z.string(),
      shipment_id: z.string(),
      location_id: z.string(),
    }),
    json: ShipmentLocationPersistVOSchema,
    response: HTTPStatusVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: SpecListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: SpecPersistVOSchema,
  response: SpecVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
  response: SpecListVOSchema,
})

export const putV1WorkgroupsWorkgroupIdProjectsProjectIdSpecsSpecIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), spec_id: z.string() }),
  json: SpecUpdatePersistVOSchema,
  response: SpecHTTPStatusVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: TaskListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdTasksHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: TaskPersistVOSchema,
  response: TaskCreatedVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTasksTaskIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string(), task_id: z.string() }),
  response: TaskExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTeamMembersOfClientProjectHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
    response: TeamMemberListVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  response: TeamMemberListVOSchema,
})

export const postV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), project_id: z.string() }),
  json: ContactUserVOSchema,
  response: TeamMemberBaseInfVOSchema,
})

export const deleteV1WorkgroupsWorkgroupIdProjectsProjectIdTeammembersTeammemberIdHandler =
  defineHandler({
    param: z.object({
      workgroup_id: z.string(),
      project_id: z.string(),
      teammember_id: z.string(),
    }),
    response: TeamMemberBaseInfVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdQuoteStatesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: ObjectStateListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdQuotesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  query: z.object({
    'quote_state_id, use filters={"quote_state_id":111111}': z.string().exactOptional(),
  }),
  response: QuoteOfWgLevelSimpleVOSchema,
})

export const getV1WorkgroupsWorkgroupIdReceivedTimeCardsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TimeCardListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdReceivedTimeCardsTimeCardIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), timeCard_id: z.string() }),
  response: TimeCardReceivedDetailVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSellOrdersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: OrderWorkgroupLevelListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSellOrdersOrderIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), order_id: z.string() }),
  response: OrderExpandWorkgroupLevelVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSpecTemplatesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: SpecTemplateListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSpecTemplatesSpecTemplateIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), spec_template_id: z.string() }),
  response: SpecTemplateExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSpecTypesSpecTypeIdSpecTypeFieldsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), spec_type_id: z.string() }),
  response: PropertyParamListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSupplierWorkgroupsHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: SupplierWorkgroupListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdSupplierWorkgroupsBuSupplierWorkgroupIdHandler =
  defineHandler({
    param: z.object({ workgroup_id: z.string(), bu_supplier_workgroup_id: z.string() }),
    response: SupplierWorkgroupExpandVOSchema,
  })

export const getV1WorkgroupsWorkgroupIdTaskTypesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TaskTypeListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdTasksHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TaskWorkgroupLevelListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdTasksTaskIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), task_id: z.string() }),
  response: TaskExpandWorkgroupLevelVOSchema,
})

export const getV1WorkgroupsWorkgroupIdTeamTemplatesHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: TeamTemplateListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdTeamTemplatesTeamTemplateIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), team_template_id: z.string() }),
  response: TeamTemplateExpandVOSchema,
})

export const getV1WorkgroupsWorkgroupIdWorkgroupMembersHandler = defineHandler({
  param: z.object({ workgroup_id: z.string() }),
  response: WorkgroupMembersListVOSchema,
})

export const getV1WorkgroupsWorkgroupIdWorkgroupMembersUserIdHandler = defineHandler({
  param: z.object({ workgroup_id: z.string(), user_id: z.string() }),
  response: UserDetailsExpandVOSchema,
})
