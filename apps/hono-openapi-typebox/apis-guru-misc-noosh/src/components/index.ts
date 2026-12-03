import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const TeamTemplateSimpleVOSchema = Type.Object(
  {
    team_template_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    team_template_name: Type.Optional(
      Type.String({ description: '', examples: ['sample team_template_name'] }),
    ),
  },
  {
    ref: 'TeamTemplateSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateSimpleVO',
  },
)

export type TeamTemplateSimpleVO = Static<typeof TeamTemplateSimpleVOSchema>

export const AutomaticInvitationVOSchema = Type.Object(
  {
    automatic_invitation_type_name: Type.Optional(
      Type.String({ description: '', examples: ['sample automatic_invitation_type_name'] }),
    ),
    team_template: Type.Optional(TeamTemplateSimpleVOSchema),
  },
  {
    ref: 'AutomaticInvitationVO',
    description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationVO',
  },
)

export type AutomaticInvitationVO = Static<typeof AutomaticInvitationVOSchema>

export const AutomaticInvitationsListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(AutomaticInvitationVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'AutomaticInvitationsListVO',
    description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationsListVO',
  },
)

export type AutomaticInvitationsListVO = Static<typeof AutomaticInvitationsListVOSchema>

export const BigDecimalSchema = Type.Any({
  ref: 'BigDecimal',
  description: 'Java type: java.math.BigDecimal',
})

export type BigDecimal = Static<typeof BigDecimalSchema>

export const BreakoutVOSchema = Type.Object(
  {
    breakout_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    breakout_name: Type.Optional(
      Type.String({ description: '', examples: ['sample breakout_name'] }),
    ),
    breakout_pre_markup: Type.Optional(BigDecimalSchema),
    breakout_price: Type.Optional(BigDecimalSchema),
    transactional_breakout_pre_markup: Type.Optional(BigDecimalSchema),
    transactional_breakout_price: Type.Optional(BigDecimalSchema),
  },
  { ref: 'BreakoutVO', description: 'Java type: com.noosh.nooshapi.vo.BreakoutVO' },
)

export type BreakoutVO = Static<typeof BreakoutVOSchema>

export const PropertyPaAndAttVOSchema = Type.Object(
  {
    date_value: Type.Optional(Type.String({ format: 'date', description: '' })),
    number_value: Type.Optional(BigDecimalSchema),
    param_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    param_name: Type.Optional(Type.String({ description: '', examples: ['sample param_name'] })),
    property_attribute_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    string_value: Type.Optional(
      Type.String({ description: '', examples: ['sample string_value'] }),
    ),
  },
  { ref: 'PropertyPaAndAttVO', description: 'Java type: com.noosh.nooshapi.vo.PropertyPaAndAttVO' },
)

export type PropertyPaAndAttVO = Static<typeof PropertyPaAndAttVOSchema>

export const ClientWorkgroupDetailVOSchema = Type.Object(
  {
    client_ac_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample client_workgroup_name'] }),
    ),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    margin_percent: Type.Optional(BigDecimalSchema),
    markup: Type.Optional(BigDecimalSchema),
    markup_percent: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'ClientWorkgroupDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupDetailVO',
  },
)

export type ClientWorkgroupDetailVO = Static<typeof ClientWorkgroupDetailVOSchema>

export const ClientWorkgroupExpandVOSchema = Type.Object(
  {
    result: Type.Optional(ClientWorkgroupDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'ClientWorkgroupExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupExpandVO',
  },
)

export type ClientWorkgroupExpandVO = Static<typeof ClientWorkgroupExpandVOSchema>

export const ClientWorkgroupSimpleVOSchema = Type.Object(
  {
    client_ac_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample client_workgroup_name'] }),
    ),
  },
  {
    ref: 'ClientWorkgroupSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupSimpleVO',
  },
)

export type ClientWorkgroupSimpleVO = Static<typeof ClientWorkgroupSimpleVOSchema>

export const ClientWorkgroupListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ClientWorkgroupSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'ClientWorkgroupListVO',
    description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupListVO',
  },
)

export type ClientWorkgroupListVO = Static<typeof ClientWorkgroupListVOSchema>

export const ContactUserVOSchema = Type.Object(
  {
    role_id: Type.Integer({ description: '', examples: ['1'] }),
    user_id: Type.Integer({ description: '', examples: ['1'] }),
  },
  {
    ref: 'ContactUserVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ContactUserVO',
  },
)

export type ContactUserVO = Static<typeof ContactUserVOSchema>

export const ContactsSimpleVOSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: '', examples: ['sample address'] })),
    company_name: Type.Optional(
      Type.String({ description: '', examples: ['sample company_name'] }),
    ),
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    primary_phone: Type.Optional(
      Type.String({ description: '', examples: ['sample primary_phone'] }),
    ),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  { ref: 'ContactsSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.ContactsSimpleVO' },
)

export type ContactsSimpleVO = Static<typeof ContactsSimpleVOSchema>

export const ContactsListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ContactsSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ContactsListVO', description: 'Java type: com.noosh.nooshapi.vo.ContactsListVO' },
)

export type ContactsListVO = Static<typeof ContactsListVOSchema>

export const CountryVOSchema = Type.Object(
  {
    constant_token: Type.Optional(
      Type.String({ description: '', examples: ['sample constant_token'] }),
    ),
    country: Type.Optional(Type.String({ description: '', examples: ['sample country'] })),
    country_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'CountryVO', description: 'Java type: com.noosh.nooshapi.vo.CountryVO' },
)

export type CountryVO = Static<typeof CountryVOSchema>

export const CountryListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(CountryVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'CountryListVO', description: 'Java type: com.noosh.nooshapi.vo.CountryListVO' },
)

export type CountryListVO = Static<typeof CountryListVOSchema>

export const CustomFieldPersistVOSchema = Type.Object(
  {
    date_value: Type.Optional(Type.String({ format: 'date', description: '' })),
    number_value: Type.Optional(BigDecimalSchema),
    param_name: Type.Optional(Type.String({ description: '', examples: ['sample param_name'] })),
    string_value: Type.Optional(
      Type.String({ description: '', examples: ['sample string_value'] }),
    ),
  },
  {
    ref: 'CustomFieldPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.CustomFieldPersistVO',
  },
)

export type CustomFieldPersistVO = Static<typeof CustomFieldPersistVOSchema>

export const DeactivationReasonVOSchema = Type.Object(
  {
    deactivation_reason_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    deactivation_reason_name: Type.Optional(
      Type.String({ description: '', examples: ['sample deactivation_reason_name'] }),
    ),
  },
  {
    ref: 'DeactivationReasonVO',
    description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonVO',
  },
)

export type DeactivationReasonVO = Static<typeof DeactivationReasonVOSchema>

export const DeactivationReasonListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(DeactivationReasonVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'DeactivationReasonListVO',
    description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonListVO',
  },
)

export type DeactivationReasonListVO = Static<typeof DeactivationReasonListVOSchema>

export const ErgoSpecSimpleVOSchema = Type.Object(
  {
    is_active: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    is_template: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_1: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    quantity_2: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    quantity_3: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    quantity_4: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    quantity_5: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
  },
  {
    ref: 'ErgoSpecSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.ergo.ErgoSpecSimpleVO',
  },
)

export type ErgoSpecSimpleVO = Static<typeof ErgoSpecSimpleVOSchema>

export const ProjectBaseVOSchema = Type.Object(
  {
    project_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
    project_number: Type.Optional(
      Type.String({ description: '', examples: ['sample project_number'] }),
    ),
  },
  { ref: 'ProjectBaseVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectBaseVO' },
)

export type ProjectBaseVO = Static<typeof ProjectBaseVOSchema>

export const RfeBaseVOSchema = Type.Object(
  {
    rfe_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    rfe_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfe_title: Type.Optional(Type.String({ description: '', examples: ['sample rfe_title'] })),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
  },
  { ref: 'RfeBaseVO', description: 'Java type: com.noosh.nooshapi.vo.RfeBaseVO' },
)

export type RfeBaseVO = Static<typeof RfeBaseVOSchema>

export const WorkgroupBaseVOSchema = Type.Object(
  {
    workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  { ref: 'WorkgroupBaseVO', description: 'Java type: com.noosh.nooshapi.vo.WorkgroupBaseVO' },
)

export type WorkgroupBaseVO = Static<typeof WorkgroupBaseVOSchema>

export const EstimateBaseVOSchema = Type.Object(
  {
    create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    estimate_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    estimate_title: Type.Optional(
      Type.String({ description: '', examples: ['sample estimate_title'] }),
    ),
    expiration_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    project: Type.Optional(ProjectBaseVOSchema),
    rfe: Type.Optional(RfeBaseVOSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
  },
  { ref: 'EstimateBaseVO', description: 'Java type: com.noosh.nooshapi.vo.EstimateBaseVO' },
)

export type EstimateBaseVO = Static<typeof EstimateBaseVOSchema>

export const ItemOptionVOSchema = Type.Object(
  {
    item_option_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity: Type.Optional(Type.String({ description: '', examples: ['sample quantity'] })),
  },
  { ref: 'ItemOptionVO', description: 'Java type: com.noosh.nooshapi.vo.ItemOptionVO' },
)

export type ItemOptionVO = Static<typeof ItemOptionVOSchema>

export const EstimateItemPriceVOSchema = Type.Object(
  {
    add_price: Type.Optional(BigDecimalSchema),
    breakouts: Type.Optional(Type.Array(BreakoutVOSchema, { description: '' })),
    em_estimate_item_price_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_option: Type.Optional(ItemOptionVOSchema),
    price: Type.Optional(BigDecimalSchema),
    shipping: Type.Optional(BigDecimalSchema),
    tax: Type.Optional(BigDecimalSchema),
    total_price: Type.Optional(BigDecimalSchema),
    transactional_add_price: Type.Optional(BigDecimalSchema),
    transactional_price: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    transactional_total_price: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'EstimateItemPriceVO',
    description: 'Java type: com.noosh.nooshapi.vo.EstimateItemPriceVO',
  },
)

export type EstimateItemPriceVO = Static<typeof EstimateItemPriceVOSchema>

export const EstimateItemDetailsVOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    estimate_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    option_prices: Type.Optional(Type.Array(EstimateItemPriceVOSchema, { description: '' })),
    pc_job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    spec_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample spec_reference'] }),
    ),
    spec_reference_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'EstimateItemDetailsVO',
    description: 'Java type: com.noosh.nooshapi.vo.EstimateItemDetailsVO',
  },
)

export type EstimateItemDetailsVO = Static<typeof EstimateItemDetailsVOSchema>

export const EstimateDetailsVOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    estimate_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    estimate_title: Type.Optional(
      Type.String({ description: '', examples: ['sample estimate_title'] }),
    ),
    expiration_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    items: Type.Optional(Type.Array(EstimateItemDetailsVOSchema, { description: '' })),
    project: Type.Optional(ProjectBaseVOSchema),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    rfe: Type.Optional(RfeBaseVOSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    submitted_by: Type.Optional(
      Type.String({ description: '', examples: ['sample submitted_by'] }),
    ),
    submitted_by_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
  },
  { ref: 'EstimateDetailsVO', description: 'Java type: com.noosh.nooshapi.vo.EstimateDetailsVO' },
)

export type EstimateDetailsVO = Static<typeof EstimateDetailsVOSchema>

export const EstimateExpandVOSchema = Type.Object(
  {
    result: Type.Optional(EstimateDetailsVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'EstimateExpandVO', description: 'Java type: com.noosh.nooshapi.vo.EstimateExpandVO' },
)

export type EstimateExpandVO = Static<typeof EstimateExpandVOSchema>

export const PaperItemPOSchema = Type.Object(
  {
    min_uom_qty: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    paper_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    price_1: Type.Optional(BigDecimalSchema),
    price_2: Type.Optional(BigDecimalSchema),
    price_3: Type.Optional(BigDecimalSchema),
    price_4: Type.Optional(BigDecimalSchema),
    price_5: Type.Optional(BigDecimalSchema),
    price_per_tonne: Type.Optional(BigDecimalSchema),
    qty_uom: Type.Optional(Type.String({ description: '', examples: ['sample qty_uom'] })),
    quantity_1: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_2: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_3: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_4: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_5: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    size: Type.Optional(Type.String({ description: '', examples: ['sample size'] })),
    sku: Type.Optional(Type.String({ description: '', examples: ['sample sku'] })),
    unit_price_1: Type.Optional(BigDecimalSchema),
    unit_price_2: Type.Optional(BigDecimalSchema),
    unit_price_3: Type.Optional(BigDecimalSchema),
    unit_price_4: Type.Optional(BigDecimalSchema),
    unit_price_5: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'PaperItemPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.PaperItemPO',
  },
)

export type PaperItemPO = Static<typeof PaperItemPOSchema>

export const EstimateItemPOSchema = Type.Object(
  {
    paper_items: Type.Optional(Type.Array(PaperItemPOSchema, { description: '' })),
    quantity_1_price: Type.Optional(BigDecimalSchema),
    quantity_1_shipping: Type.Optional(BigDecimalSchema),
    quantity_1_tax: Type.Optional(BigDecimalSchema),
    quantity_2_price: Type.Optional(BigDecimalSchema),
    quantity_2_shipping: Type.Optional(BigDecimalSchema),
    quantity_2_tax: Type.Optional(BigDecimalSchema),
    quantity_3_price: Type.Optional(BigDecimalSchema),
    quantity_3_shipping: Type.Optional(BigDecimalSchema),
    quantity_3_tax: Type.Optional(BigDecimalSchema),
    quantity_4_price: Type.Optional(BigDecimalSchema),
    quantity_4_shipping: Type.Optional(BigDecimalSchema),
    quantity_4_tax: Type.Optional(BigDecimalSchema),
    quantity_5_price: Type.Optional(BigDecimalSchema),
    quantity_5_shipping: Type.Optional(BigDecimalSchema),
    quantity_5_tax: Type.Optional(BigDecimalSchema),
    rfe_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'EstimateItemPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimateItemPO',
  },
)

export type EstimateItemPO = Static<typeof EstimateItemPOSchema>

export const EstimateListExpandVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(EstimateBaseVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'EstimateListExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.EstimateListExpandVO',
  },
)

export type EstimateListExpandVO = Static<typeof EstimateListExpandVOSchema>

export const EstimatePOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    estimate_items: Type.Optional(Type.Array(EstimateItemPOSchema, { description: '' })),
    estimate_title: Type.Optional(
      Type.String({ description: '', examples: ['sample estimate_title'] }),
    ),
    expiration_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    owner_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample owner_reference'] }),
    ),
    rfe_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'EstimatePO', description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimatePO' },
)

export type EstimatePO = Static<typeof EstimatePOSchema>

export const EstimateSimpleVOSchema = Type.Object(
  {
    estimate_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    estimate_title: Type.Optional(
      Type.String({ description: '', examples: ['sample estimate_title'] }),
    ),
  },
  { ref: 'EstimateSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.EstimateSimpleVO' },
)

export type EstimateSimpleVO = Static<typeof EstimateSimpleVOSchema>

export const TagVOSchema = Type.Object(
  {
    isSpec: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    tagId: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    tagName: Type.Optional(Type.String({ description: '', examples: ['sample tagName'] })),
  },
  { ref: 'TagVO', description: 'Java type: com.noosh.domain.collaboration.vo.TagVO' },
)

export type TagVO = Static<typeof TagVOSchema>

export const FileVOSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    download_link: Type.Optional(
      Type.String({ description: '', examples: ['sample download_link'] }),
    ),
    file_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    file_name: Type.Optional(Type.String({ description: '', examples: ['sample file_name'] })),
    file_size: Type.Optional(BigDecimalSchema),
    file_type: Type.Optional(Type.String({ description: '', examples: ['sample file_type'] })),
    is_remote: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    modified_date: Type.Optional(
      Type.String({ description: '', examples: ['sample modified_date'] }),
    ),
    tagList: Type.Optional(Type.Array(TagVOSchema, { description: '' })),
    upload_date: Type.Optional(Type.String({ description: '', examples: ['sample upload_date'] })),
    uploaded_by: Type.Optional(Type.String({ description: '', examples: ['sample uploaded_by'] })),
  },
  { ref: 'FileVO', description: 'Java type: com.noosh.nooshapi.vo.file.FileVO' },
)

export type FileVO = Static<typeof FileVOSchema>

export const FileListResponseVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(FileVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'FileListResponseVO',
    description: 'Java type: com.noosh.nooshapi.vo.file.FileListResponseVO',
  },
)

export type FileListResponseVO = Static<typeof FileListResponseVOSchema>

export const FileResponseVOSchema = Type.Object(
  {
    result: Type.Optional(FileVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'FileResponseVO', description: 'Java type: com.noosh.nooshapi.vo.file.FileResponseVO' },
)

export type FileResponseVO = Static<typeof FileResponseVOSchema>

export const TagRepoVOSchema = Type.Object(
  {
    isSpec: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    tagId: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    tagName: Type.Optional(Type.String({ description: '', examples: ['sample tagName'] })),
  },
  { ref: 'TagRepoVO', description: 'Java type: com.noosh.domain.collaboration.vo.TagRepoVO' },
)

export type TagRepoVO = Static<typeof TagRepoVOSchema>

export const FileTagResponseVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(TagRepoVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'FileTagResponseVO',
    description: 'Java type: com.noosh.nooshapi.vo.file.FileTagResponseVO',
  },
)

export type FileTagResponseVO = Static<typeof FileTagResponseVOSchema>

export const HTTPStatusSchema = Type.Any({
  ref: 'HTTPStatus',
  description: 'Java type: com.noosh.domain.constant.HTTPStatus',
})

export type HTTPStatus = Static<typeof HTTPStatusSchema>

export const HTTPStatusVOSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'HTTPStatusVO', description: 'Java type: com.noosh.core.vo.HTTPStatusVO' },
)

export type HTTPStatusVO = Static<typeof HTTPStatusVOSchema>

export const InvoiceItemSimpleVOSchema = Type.Object(
  {
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    invoice_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_cost: Type.Optional(BigDecimalSchema),
    item_quantity: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_shipping: Type.Optional(BigDecimalSchema),
    item_sub_total: Type.Optional(BigDecimalSchema),
    item_tax: Type.Optional(BigDecimalSchema),
    job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    transactional_item_cost: Type.Optional(BigDecimalSchema),
    transactional_item_shipping: Type.Optional(BigDecimalSchema),
    transactional_item_sub_total: Type.Optional(BigDecimalSchema),
    transactional_item_tax: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'InvoiceItemSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemSimpleVO',
  },
)

export type InvoiceItemSimpleVO = Static<typeof InvoiceItemSimpleVOSchema>

export const InvoiceSimpleVOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: Type.Optional(BigDecimalSchema),
    invoice_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    invoice_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    invoice_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    invoice_number: Type.Optional(
      Type.String({ description: '', examples: ['sample invoice_number'] }),
    ),
    invoice_to: Type.Optional(Type.String({ description: '', examples: ['sample invoice_to'] })),
    is_final: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    is_nonBillable: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    items: Type.Optional(Type.Array(InvoiceItemSimpleVOSchema, { description: '' })),
    order_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample order_reference'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    payment_method: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_method'] }),
    ),
    prepared_by: Type.Optional(Type.String({ description: '', examples: ['sample prepared_by'] })),
    project_number: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    sub_total: Type.Optional(BigDecimalSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_sub_total: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
  },
  { ref: 'InvoiceSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.InvoiceSimpleVO' },
)

export type InvoiceSimpleVO = Static<typeof InvoiceSimpleVOSchema>

export const InvoiceDetailListExpandVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(InvoiceSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'InvoiceDetailListExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailListExpandVO',
  },
)

export type InvoiceDetailListExpandVO = Static<typeof InvoiceDetailListExpandVOSchema>

export const InvoiceItemDetailVOSchema = Type.Object(
  {
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    invoice_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_cost: Type.Optional(BigDecimalSchema),
    item_quantity: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_shipping: Type.Optional(BigDecimalSchema),
    item_sub_total: Type.Optional(BigDecimalSchema),
    item_tax: Type.Optional(BigDecimalSchema),
    job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipment_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    transactional_item_cost: Type.Optional(BigDecimalSchema),
    transactional_item_shipping: Type.Optional(BigDecimalSchema),
    transactional_item_sub_total: Type.Optional(BigDecimalSchema),
    transactional_item_tax: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'InvoiceItemDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemDetailVO',
  },
)

export type InvoiceItemDetailVO = Static<typeof InvoiceItemDetailVOSchema>

export const InvoiceDetailVOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: Type.Optional(BigDecimalSchema),
    invoice_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    invoice_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    invoice_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    invoice_number: Type.Optional(
      Type.String({ description: '', examples: ['sample invoice_number'] }),
    ),
    invoice_to: Type.Optional(Type.String({ description: '', examples: ['sample invoice_to'] })),
    is_final: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    is_nonBillable: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    items: Type.Optional(Type.Array(InvoiceItemDetailVOSchema, { description: '' })),
    order_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample order_reference'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    payment_method: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_method'] }),
    ),
    prepared_by: Type.Optional(Type.String({ description: '', examples: ['sample prepared_by'] })),
    project_number: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    sub_total: Type.Optional(BigDecimalSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_sub_total: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
  },
  { ref: 'InvoiceDetailVO', description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailVO' },
)

export type InvoiceDetailVO = Static<typeof InvoiceDetailVOSchema>

export const InvoiceExpandVOSchema = Type.Object(
  {
    result: Type.Optional(InvoiceDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'InvoiceExpandVO', description: 'Java type: com.noosh.nooshapi.vo.InvoiceExpandVO' },
)

export type InvoiceExpandVO = Static<typeof InvoiceExpandVOSchema>

export const MapSchema = Type.Any({ ref: 'Map', description: 'Java type: java.util.Map' })

export type Map = Static<typeof MapSchema>

export const MultiExchangeRateListVOSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'MultiExchangeRateListVO',
    description: 'Java type: com.noosh.nooshapi.vo.MultiExchangeRateListVO',
  },
)

export type MultiExchangeRateListVO = Static<typeof MultiExchangeRateListVOSchema>

export const MultiExchangeRatePersisitVOSchema = Type.Object(
  {
    activate_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    buClientWorkgroupId: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    rate: Type.Optional(BigDecimalSchema),
    target: Type.Optional(Type.String({ description: '', examples: ['sample target'] })),
  },
  {
    ref: 'MultiExchangeRatePersisitVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersisitVO',
  },
)

export type MultiExchangeRatePersisitVO = Static<typeof MultiExchangeRatePersisitVOSchema>

export const MultiExchangeRatePersistListVOSchema = Type.Object(
  {
    exchange_rates: Type.Optional(
      Type.Array(MultiExchangeRatePersisitVOSchema, { description: '' }),
    ),
  },
  {
    ref: 'MultiExchangeRatePersistListVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersistListVO',
  },
)

export type MultiExchangeRatePersistListVO = Static<typeof MultiExchangeRatePersistListVOSchema>

export const ObjectSchema = Type.Any({ ref: 'Object', description: 'Java type: java.lang.Object' })

export type Object = Static<typeof ObjectSchema>

export const ObjectStateSimpleVOSchema = Type.Object(
  {
    object_state_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    object_state_name: Type.Optional(
      Type.String({ description: '', examples: ['sample object_state_name'] }),
    ),
  },
  {
    ref: 'ObjectStateSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.ObjectStateSimpleVO',
  },
)

export type ObjectStateSimpleVO = Static<typeof ObjectStateSimpleVOSchema>

export const ObjectStateListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ObjectStateSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ObjectStateListVO', description: 'Java type: com.noosh.nooshapi.vo.ObjectStateListVO' },
)

export type ObjectStateListVO = Static<typeof ObjectStateListVOSchema>

export const UserVOSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    middle_name: Type.Optional(Type.String({ description: '', examples: ['sample middle_name'] })),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'UserVO', description: 'Java type: com.noosh.nooshapi.vo.UserVO' },
)

export type UserVO = Static<typeof UserVOSchema>

export const OrderDetailBaseVOSchema = Type.Object(
  {
    accepted_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    annulled_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    approved_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    awarded_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    budget_type: Type.Optional(Type.String({ description: '', examples: ['sample budget_type'] })),
    buyer: Type.Optional(UserVOSchema),
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    classification: Type.Optional(
      Type.String({ description: '', examples: ['sample classification'] }),
    ),
    closed_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    creator_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: Type.Optional(BigDecimalSchema),
    item_count: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    last_activity_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    misc_cost: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    order_total: Type.Optional(BigDecimalSchema),
    overs_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    parent_order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier: Type.Optional(UserVOSchema),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_selection_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_selection_reason'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_order_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    unders_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
  },
  { ref: 'OrderDetailBaseVO', description: 'Java type: com.noosh.nooshapi.vo.OrderDetailBaseVO' },
)

export type OrderDetailBaseVO = Static<typeof OrderDetailBaseVOSchema>

export const SpecBaseVOSchema = Type.Object(
  {
    job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
  },
  { ref: 'SpecBaseVO', description: 'Java type: com.noosh.nooshapi.vo.SpecBaseVO' },
)

export type SpecBaseVO = Static<typeof SpecBaseVOSchema>

export const OrderItemSimpleVOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_price: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    quantity: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    shipping: Type.Optional(BigDecimalSchema),
    spec: Type.Optional(SpecBaseVOSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_item_price: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    transactional_unit_price: Type.Optional(BigDecimalSchema),
    unit_description: Type.Optional(
      Type.String({ description: '', examples: ['sample unit_description'] }),
    ),
    unit_price: Type.Optional(BigDecimalSchema),
  },
  { ref: 'OrderItemSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.OrderItemSimpleVO' },
)

export type OrderItemSimpleVO = Static<typeof OrderItemSimpleVOSchema>

export const OrderDetailVOSchema = Type.Object(
  {
    accepted_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    annulled_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    approved_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    awarded_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    budget_type: Type.Optional(Type.String({ description: '', examples: ['sample budget_type'] })),
    buyer: Type.Optional(UserVOSchema),
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    change_orders: Type.Optional(Type.Array(OrderDetailBaseVOSchema, { description: '' })),
    classification: Type.Optional(
      Type.String({ description: '', examples: ['sample classification'] }),
    ),
    closed_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    closing_change_orders: Type.Optional(Type.Array(OrderDetailBaseVOSchema, { description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    creator_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: Type.Optional(BigDecimalSchema),
    grand_total_with_changes: Type.Optional(BigDecimalSchema),
    item_count: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    last_activity_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    misc_cost: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_items: Type.Optional(Type.Array(OrderItemSimpleVOSchema, { description: '' })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    order_total: Type.Optional(BigDecimalSchema),
    overs_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    parent_order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier: Type.Optional(UserVOSchema),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_selection_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_selection_reason'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: Type.Optional(BigDecimalSchema),
    transactional_order_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    unders_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
  },
  { ref: 'OrderDetailVO', description: 'Java type: com.noosh.nooshapi.vo.OrderDetailVO' },
)

export type OrderDetailVO = Static<typeof OrderDetailVOSchema>

export const OrderDetailWithIndicatorVOSchema = Type.Object(
  {
    accepted_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    annulled_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    approved_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    awarded_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    budget_type: Type.Optional(Type.String({ description: '', examples: ['sample budget_type'] })),
    buyer: Type.Optional(UserVOSchema),
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    change_orders: Type.Optional(Type.Array(OrderDetailBaseVOSchema, { description: '' })),
    classification: Type.Optional(
      Type.String({ description: '', examples: ['sample classification'] }),
    ),
    closed_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    closing_change_orders: Type.Optional(Type.Array(OrderDetailBaseVOSchema, { description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    creator_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: Type.Optional(BigDecimalSchema),
    grand_total_with_changes: Type.Optional(BigDecimalSchema),
    is_sell_order: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    item_count: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    last_activity_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    misc_cost: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_items: Type.Optional(Type.Array(OrderItemSimpleVOSchema, { description: '' })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    order_total: Type.Optional(BigDecimalSchema),
    overs_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    parent_order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier: Type.Optional(UserVOSchema),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_selection_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_selection_reason'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: Type.Optional(BigDecimalSchema),
    transactional_order_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    unders_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
  },
  {
    ref: 'OrderDetailWithIndicatorVO',
    description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWithIndicatorVO',
  },
)

export type OrderDetailWithIndicatorVO = Static<typeof OrderDetailWithIndicatorVOSchema>

export const OrderDetailWorkgroupLevelVOSchema = Type.Object(
  {
    accepted_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    annulled_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    approved_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    awarded_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    budget_type: Type.Optional(Type.String({ description: '', examples: ['sample budget_type'] })),
    buyer: Type.Optional(UserVOSchema),
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    change_orders: Type.Optional(Type.Array(OrderDetailBaseVOSchema, { description: '' })),
    classification: Type.Optional(
      Type.String({ description: '', examples: ['sample classification'] }),
    ),
    closed_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    closing_change_orders: Type.Optional(Type.Array(OrderDetailBaseVOSchema, { description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    creator_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: Type.Optional(BigDecimalSchema),
    grand_total_with_changes: Type.Optional(BigDecimalSchema),
    item_count: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    last_activity_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    misc_cost: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_items: Type.Optional(Type.Array(OrderItemSimpleVOSchema, { description: '' })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    order_total: Type.Optional(BigDecimalSchema),
    overs_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    parent_order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    project: Type.Optional(ProjectBaseVOSchema),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier: Type.Optional(UserVOSchema),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_selection_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_selection_reason'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: Type.Optional(BigDecimalSchema),
    transactional_order_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    unders_percent: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
  },
  {
    ref: 'OrderDetailWorkgroupLevelVO',
    description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWorkgroupLevelVO',
  },
)

export type OrderDetailWorkgroupLevelVO = Static<typeof OrderDetailWorkgroupLevelVOSchema>

export const OrderExpandWorkgroupLevelVOSchema = Type.Object(
  {
    result: Type.Optional(OrderDetailWorkgroupLevelVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'OrderExpandWorkgroupLevelVO',
    description: 'Java type: com.noosh.nooshapi.vo.OrderExpandWorkgroupLevelVO',
  },
)

export type OrderExpandWorkgroupLevelVO = Static<typeof OrderExpandWorkgroupLevelVOSchema>

export const OrderItemPersistVOSchema = Type.Object(
  {
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    ex_tax_value_calculated: Type.Optional(BigDecimalSchema),
    notes: Type.Optional(Type.String({ description: '', examples: ['sample notes'] })),
    per: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    price: Type.Optional(BigDecimalSchema),
    quantity: Type.Optional(BigDecimalSchema),
    shipping: Type.Optional(BigDecimalSchema),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_reference_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    tax: Type.Optional(Type.String({ description: '', examples: ['sample tax'] })),
  },
  {
    ref: 'OrderItemPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.OrderItemPersistVO',
  },
)

export type OrderItemPersistVO = Static<typeof OrderItemPersistVOSchema>

export const OrderSimpleBaseVOSchema = Type.Object(
  {
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
  },
  { ref: 'OrderSimpleBaseVO', description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleBaseVO' },
)

export type OrderSimpleBaseVO = Static<typeof OrderSimpleBaseVOSchema>

export const OrderSimpleVOSchema = Type.Object(
  {
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    change_orders: Type.Optional(Type.Array(OrderSimpleBaseVOSchema, { description: '' })),
    closing_change_orders: Type.Optional(Type.Array(OrderSimpleBaseVOSchema, { description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    grand_total_with_changes: Type.Optional(BigDecimalSchema),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: Type.Optional(BigDecimalSchema),
  },
  { ref: 'OrderSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleVO' },
)

export type OrderSimpleVO = Static<typeof OrderSimpleVOSchema>

export const OrderListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(OrderSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'OrderListVO', description: 'Java type: com.noosh.nooshapi.vo.OrderListVO' },
)

export type OrderListVO = Static<typeof OrderListVOSchema>

export const OrderPOSchema = Type.Object(
  {
    buyer_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    invoice_or_billing_recipient: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    order_items: Type.Optional(Type.Array(OrderItemPersistVOSchema, { description: '' })),
    other_selection_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample other_selection_reason'] }),
    ),
    payment_method_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    payment_reference_no: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference_no'] }),
    ),
    sellOrder: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    shipping: Type.Optional(BigDecimalSchema),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_selection_reason_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    supplier_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    tax: Type.Optional(Type.String({ description: '', examples: ['sample tax'] })),
    title: Type.Optional(Type.String({ description: '', examples: ['sample title'] })),
  },
  { ref: 'OrderPO', description: 'Java type: com.noosh.domain.nooshapi.persist.po.OrderPO' },
)

export type OrderPO = Static<typeof OrderPOSchema>

export const OrderUpdPersistVOSchema = Type.Object(
  {
    action: Type.Optional(
      Type.String({ description: 'accept or reject', examples: ['sample action'] }),
    ),
    budget_type_field_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    order_completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    other_selection_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample other_selection_reason'] }),
    ),
    overs_percent: Type.Optional(BigDecimalSchema),
    payment_method_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    payment_reference_no: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference_no'] }),
    ),
    reject_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample reject_reason'] }),
    ),
    supplier_selection_reason_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    unders_percent: Type.Optional(BigDecimalSchema),
  },
  { ref: 'OrderUpdPersistVO', description: 'Java type: com.noosh.nooshapi.vo.OrderUpdPersistVO' },
)

export type OrderUpdPersistVO = Static<typeof OrderUpdPersistVOSchema>

export const OrderVOSchema = Type.Object(
  {
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'OrderVO', description: 'Java type: com.noosh.nooshapi.vo.OrderVO' },
)

export type OrderVO = Static<typeof OrderVOSchema>

export const OrderWorkgroupLevelSimpleVOSchema = Type.Object(
  {
    buyer_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    change_orders: Type.Optional(Type.Array(OrderSimpleBaseVOSchema, { description: '' })),
    closing_change_orders: Type.Optional(Type.Array(OrderSimpleBaseVOSchema, { description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    grand_total_with_changes: Type.Optional(BigDecimalSchema),
    last_changed: Type.Optional(Type.String({ format: 'date', description: '' })),
    last_status_change: Type.Optional(Type.String({ format: 'date', description: '' })),
    order_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    order_number: Type.Optional(
      Type.String({ description: '', examples: ['sample order_number'] }),
    ),
    order_title: Type.Optional(Type.String({ description: '', examples: ['sample order_title'] })),
    payment_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample payment_reference'] }),
    ),
    print_order_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
    project: Type.Optional(ProjectBaseVOSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    status_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample status_comments'] }),
    ),
    supplier_reference: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_reference'] }),
    ),
    supplier_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'OrderWorkgroupLevelSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelSimpleVO',
  },
)

export type OrderWorkgroupLevelSimpleVO = Static<typeof OrderWorkgroupLevelSimpleVOSchema>

export const OrderWorkgroupLevelListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(OrderWorkgroupLevelSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'OrderWorkgroupLevelListVO',
    description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelListVO',
  },
)

export type OrderWorkgroupLevelListVO = Static<typeof OrderWorkgroupLevelListVOSchema>

export const PersonVOSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    middle_name: Type.Optional(Type.String({ description: '', examples: ['sample middle_name'] })),
  },
  { ref: 'PersonVO', description: 'Java type: com.noosh.nooshapi.vo.PersonVO' },
)

export type PersonVO = Static<typeof PersonVOSchema>

export const ProductTypeVOSchema = Type.Object(
  {
    label: Type.Optional(Type.String({ description: '', examples: ['sample label'] })),
    product_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'ProductTypeVO', description: 'Java type: com.noosh.nooshapi.vo.ProductTypeVO' },
)

export type ProductTypeVO = Static<typeof ProductTypeVOSchema>

export const ProfileImageVOSchema = Type.Object(
  {
    profileImgUrl: Type.Optional(
      Type.String({ description: '', examples: ['sample profileImgUrl'] }),
    ),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ProfileImageVO', description: 'Java type: com.noosh.nooshapi.vo.ProfileImageVO' },
)

export type ProfileImageVO = Static<typeof ProfileImageVOSchema>

export const ProjectCategorySimpleVOSchema = Type.Object(
  {
    project_category_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_category_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_category_name'] }),
    ),
  },
  {
    ref: 'ProjectCategorySimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.ProjectCategorySimpleVO',
  },
)

export type ProjectCategorySimpleVO = Static<typeof ProjectCategorySimpleVOSchema>

export const ProjectCategoryListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ProjectCategorySimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'ProjectCategoryListVO',
    description: 'Java type: com.noosh.nooshapi.vo.ProjectCategoryListVO',
  },
)

export type ProjectCategoryListVO = Static<typeof ProjectCategoryListVOSchema>

export const ProjectParentVOSchema = Type.Object(
  {
    client_account: Type.Optional(
      Type.String({ description: '', examples: ['sample client_account'] }),
    ),
    client_user: Type.Optional(Type.String({ description: '', examples: ['sample client_user'] })),
    client_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    created_by: Type.Optional(PersonVOSchema),
    project_create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    project_description: Type.Optional(
      Type.String({ description: '', examples: ['sample project_description'] }),
    ),
    project_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
    project_number: Type.Optional(
      Type.String({ description: '', examples: ['sample project_number'] }),
    ),
  },
  { ref: 'ProjectParentVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectParentVO' },
)

export type ProjectParentVO = Static<typeof ProjectParentVOSchema>

export const ProjectDetailVOSchema = Type.Object(
  {
    category: Type.Optional(Type.String({ description: '', examples: ['sample category'] })),
    client_account: Type.Optional(
      Type.String({ description: '', examples: ['sample client_account'] }),
    ),
    client_user: Type.Optional(Type.String({ description: '', examples: ['sample client_user'] })),
    client_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    deactivation_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample deactivation_reason'] }),
    ),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_hot: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_spec_update: Type.Optional(Type.String({ format: 'date', description: '' })),
    mod_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    owner_workgroup: Type.Optional(
      Type.String({ description: '', examples: ['sample owner_workgroup'] }),
    ),
    parent_project: Type.Optional(ProjectParentVOSchema),
    project_create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    project_description: Type.Optional(
      Type.String({ description: '', examples: ['sample project_description'] }),
    ),
    project_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
    project_number: Type.Optional(
      Type.String({ description: '', examples: ['sample project_number'] }),
    ),
    project_status: Type.Optional(
      Type.String({ description: '', examples: ['sample project_status'] }),
    ),
    team_owners: Type.Optional(Type.String({ description: '', examples: ['sample team_owners'] })),
  },
  { ref: 'ProjectDetailVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectDetailVO' },
)

export type ProjectDetailVO = Static<typeof ProjectDetailVOSchema>

export const ProjectExpandVOSchema = Type.Object(
  {
    result: Type.Optional(ProjectDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ProjectExpandVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectExpandVO' },
)

export type ProjectExpandVO = Static<typeof ProjectExpandVOSchema>

export const UserFieldsSimpleVOSchema = Type.Object(
  {
    is_required: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    label: Type.Optional(Type.String({ description: '', examples: ['sample label'] })),
    ordinal_number: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    param_name: Type.Optional(Type.String({ description: '', examples: ['sample param_name'] })),
    type: Type.Optional(Type.String({ description: '', examples: ['sample type'] })),
    user_field_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'UserFieldsSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.UserFieldsSimpleVO' },
)

export type UserFieldsSimpleVO = Static<typeof UserFieldsSimpleVOSchema>

export const ProjectHomeUserFieldsListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(UserFieldsSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'ProjectHomeUserFieldsListVO',
    description: 'Java type: com.noosh.nooshapi.vo.ProjectHomeUserFieldsListVO',
  },
)

export type ProjectHomeUserFieldsListVO = Static<typeof ProjectHomeUserFieldsListVOSchema>

export const ProjectIdListVOSchema = Type.Object(
  {
    childProjectIds: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
  },
  {
    ref: 'ProjectIdListVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectIdListVO',
  },
)

export type ProjectIdListVO = Static<typeof ProjectIdListVOSchema>

export const ProjectSimpleVOSchema = Type.Object(
  {
    client_account: Type.Optional(
      Type.String({ description: '', examples: ['sample client_account'] }),
    ),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_hot: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_spec_update: Type.Optional(Type.String({ format: 'date', description: '' })),
    project_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
    project_number: Type.Optional(
      Type.String({ description: '', examples: ['sample project_number'] }),
    ),
    project_status: Type.Optional(
      Type.String({ description: '', examples: ['sample project_status'] }),
    ),
  },
  { ref: 'ProjectSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectSimpleVO' },
)

export type ProjectSimpleVO = Static<typeof ProjectSimpleVOSchema>

export const ProjectListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ProjectSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ProjectListVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectListVO' },
)

export type ProjectListVO = Static<typeof ProjectListVOSchema>

export const ProjectPatchPOSchema = Type.Object(
  {
    client_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    deactivation_reason_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_hot: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    project_category_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_description: Type.Optional(
      Type.String({ description: '', examples: ['sample project_description'] }),
    ),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
    project_number: Type.Optional(
      Type.String({ description: '', examples: ['sample project_number'] }),
    ),
    project_status_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'ProjectPatchPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.ProjectPatchPO',
  },
)

export type ProjectPatchPO = Static<typeof ProjectPatchPOSchema>

export const ProjectPersistVOSchema = Type.Object(
  {
    client_account: Type.Optional(
      Type.String({ description: '', examples: ['sample client_account'] }),
    ),
    client_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    deactivation_reason_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_hot: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_paper_direct: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    project_category_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_description: Type.Optional(
      Type.String({ description: '', examples: ['sample project_description'] }),
    ),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
    project_number: Type.Optional(
      Type.String({ description: '', examples: ['sample project_number'] }),
    ),
    project_owner_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_status_id: Type.Integer({ description: '', examples: ['1'] }),
  },
  {
    ref: 'ProjectPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectPersistVO',
  },
)

export type ProjectPersistVO = Static<typeof ProjectPersistVOSchema>

export const ProjectStatusSimpleVOSchema = Type.Object(
  {
    project_status_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_status_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_status_name'] }),
    ),
  },
  {
    ref: 'ProjectStatusSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusSimpleVO',
  },
)

export type ProjectStatusSimpleVO = Static<typeof ProjectStatusSimpleVOSchema>

export const ProjectStatusListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ProjectStatusSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'ProjectStatusListVO',
    description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusListVO',
  },
)

export type ProjectStatusListVO = Static<typeof ProjectStatusListVOSchema>

export const ProjectTimeCardVOSchema = Type.Object(
  {
    project_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    project_name: Type.Optional(
      Type.String({ description: '', examples: ['sample project_name'] }),
    ),
  },
  { ref: 'ProjectTimeCardVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectTimeCardVO' },
)

export type ProjectTimeCardVO = Static<typeof ProjectTimeCardVOSchema>

export const ProjectVOSchema = Type.Object(
  {
    project_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ProjectVO', description: 'Java type: com.noosh.nooshapi.vo.ProjectVO' },
)

export type ProjectVO = Static<typeof ProjectVOSchema>

export const PropertyParamSimpleVOSchema = Type.Object(
  {
    data_type: Type.Optional(Type.String({ description: '', examples: ['sample data_type'] })),
    param_name: Type.Optional(Type.String({ description: '', examples: ['sample param_name'] })),
  },
  {
    ref: 'PropertyParamSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.PropertyParamSimpleVO',
  },
)

export type PropertyParamSimpleVO = Static<typeof PropertyParamSimpleVOSchema>

export const PropertyParamListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(PropertyParamSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'PropertyParamListVO',
    description: 'Java type: com.noosh.nooshapi.vo.PropertyParamListVO',
  },
)

export type PropertyParamListVO = Static<typeof PropertyParamListVOSchema>

export const PropertyPersistVOSchema = Type.Object(
  {
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    paper_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'PropertyPersistVO', description: 'Java type: com.noosh.nooshapi.vo.PropertyPersistVO' },
)

export type PropertyPersistVO = Static<typeof PropertyPersistVOSchema>

export const QuoteBaseVOSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quote_title: Type.Optional(Type.String({ description: '', examples: ['sample quote_title'] })),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
  },
  { ref: 'QuoteBaseVO', description: 'Java type: com.noosh.nooshapi.vo.QuoteBaseVO' },
)

export type QuoteBaseVO = Static<typeof QuoteBaseVOSchema>

export const QuotePriceSourceVOSchema = Type.Any({
  ref: 'QuotePriceSourceVO',
  description: 'Java type: com.noosh.nooshapi.vo.QuotePriceSourceVO',
})

export type QuotePriceSourceVO = Static<typeof QuotePriceSourceVOSchema>

export const QuotePriceDetailVOSchema = Type.Object(
  {
    breakouts: Type.Optional(Type.Array(BreakoutVOSchema, { description: '' })),
    cost: Type.Optional(BigDecimalSchema),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    fixed: Type.Optional(BigDecimalSchema),
    is_chosen: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_included: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_quoted: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    parent_price_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    price_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity: Type.Optional(BigDecimalSchema),
    sell_price: Type.Optional(BigDecimalSchema),
    shipping: Type.Optional(BigDecimalSchema),
    source: Type.Optional(QuotePriceSourceVOSchema),
    supplier: Type.Optional(Type.String({ description: '', examples: ['sample supplier'] })),
    tax: Type.Optional(BigDecimalSchema),
    total: Type.Optional(BigDecimalSchema),
    transactional_cost: Type.Optional(BigDecimalSchema),
    transactional_fixed: Type.Optional(BigDecimalSchema),
    transactional_sell_price: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    transactional_total: Type.Optional(BigDecimalSchema),
    transactional_variable: Type.Optional(BigDecimalSchema),
    variable: Type.Optional(BigDecimalSchema),
    variable_percent: Type.Optional(BigDecimalSchema),
  },
  { ref: 'QuotePriceDetailVO', description: 'Java type: com.noosh.nooshapi.vo.QuotePriceDetailVO' },
)

export type QuotePriceDetailVO = Static<typeof QuotePriceDetailVOSchema>

export const QuoteItemDetailVOSchema = Type.Object(
  {
    chosen_quantity: Type.Optional(BigDecimalSchema),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    item_prices: Type.Optional(Type.Array(QuotePriceDetailVOSchema, { description: '' })),
    item_shipping_total: Type.Optional(BigDecimalSchema),
    item_tax_total: Type.Optional(BigDecimalSchema),
    item_total: Type.Optional(BigDecimalSchema),
    reason_for_quote_selection: Type.Optional(
      Type.String({ description: '', examples: ['sample reason_for_quote_selection'] }),
    ),
    show_cost_prices_and_markup: Type.Optional(
      Type.Boolean({ description: '', examples: ['false'] }),
    ),
    spec: Type.Optional(SpecBaseVOSchema),
    transactional_item_shipping_total: Type.Optional(BigDecimalSchema),
    transactional_item_tax_total: Type.Optional(BigDecimalSchema),
    transactional_item_total: Type.Optional(BigDecimalSchema),
    vat_code: Type.Optional(Type.String({ description: '', examples: ['sample vat_code'] })),
    vat_rate: Type.Optional(BigDecimalSchema),
  },
  { ref: 'QuoteItemDetailVO', description: 'Java type: com.noosh.nooshapi.vo.QuoteItemDetailVO' },
)

export type QuoteItemDetailVO = Static<typeof QuoteItemDetailVOSchema>

export const QuoteDetailVOSchema = Type.Object(
  {
    client: Type.Optional(Type.String({ description: '', examples: ['sample client'] })),
    client_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    creator_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    is_show_supplier_information: Type.Optional(
      Type.Boolean({ description: '', examples: ['false'] }),
    ),
    last_update_by_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    proposed_order_completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    quote_expiration_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quote_items: Type.Optional(Type.Array(QuoteItemDetailVOSchema, { description: '' })),
    quote_items_total: Type.Optional(BigDecimalSchema),
    quote_title: Type.Optional(Type.String({ description: '', examples: ['sample quote_title'] })),
    shipping: Type.Optional(BigDecimalSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    tax: Type.Optional(BigDecimalSchema),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
    transactional_quote_items_total: Type.Optional(BigDecimalSchema),
    transactional_shipping: Type.Optional(BigDecimalSchema),
    transactional_tax: Type.Optional(BigDecimalSchema),
    vat_code: Type.Optional(Type.String({ description: '', examples: ['sample vat_code'] })),
    vat_rate: Type.Optional(BigDecimalSchema),
  },
  { ref: 'QuoteDetailVO', description: 'Java type: com.noosh.nooshapi.vo.QuoteDetailVO' },
)

export type QuoteDetailVO = Static<typeof QuoteDetailVOSchema>

export const QuoteExpandVOSchema = Type.Object(
  {
    result: Type.Optional(QuoteDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'QuoteExpandVO', description: 'Java type: com.noosh.nooshapi.vo.QuoteExpandVO' },
)

export type QuoteExpandVO = Static<typeof QuoteExpandVOSchema>

export const RfqBaseVOSchema = Type.Object(
  {
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    rfq_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfq_title: Type.Optional(Type.String({ description: '', examples: ['sample rfq_title'] })),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
  },
  { ref: 'RfqBaseVO', description: 'Java type: com.noosh.nooshapi.vo.RfqBaseVO' },
)

export type RfqBaseVO = Static<typeof RfqBaseVOSchema>

export const QuoteSimpleVOSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quote_title: Type.Optional(Type.String({ description: '', examples: ['sample quote_title'] })),
    rfq: Type.Optional(RfqBaseVOSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
  },
  { ref: 'QuoteSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.QuoteSimpleVO' },
)

export type QuoteSimpleVO = Static<typeof QuoteSimpleVOSchema>

export const QuoteListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(QuoteSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'QuoteListVO', description: 'Java type: com.noosh.nooshapi.vo.QuoteListVO' },
)

export type QuoteListVO = Static<typeof QuoteListVOSchema>

export const QuoteOfWgLevelSimpleVOSchema = Type.Object(
  {
    currency: Type.Optional(Type.String({ description: '', examples: ['sample currency'] })),
    grand_total: Type.Optional(BigDecimalSchema),
    project: Type.Optional(ProjectBaseVOSchema),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quote_title: Type.Optional(Type.String({ description: '', examples: ['sample quote_title'] })),
    rfq: Type.Optional(RfqBaseVOSchema),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    transactional_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample transactional_currency'] }),
    ),
    transactional_grand_total: Type.Optional(BigDecimalSchema),
  },
  {
    ref: 'QuoteOfWgLevelSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.QuoteOfWgLevelSimpleVO',
  },
)

export type QuoteOfWgLevelSimpleVO = Static<typeof QuoteOfWgLevelSimpleVOSchema>

export const QuotePutPersistVOSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: '', examples: ['sample action'] })),
    po_number: Type.Optional(Type.String({ description: '', examples: ['sample po_number'] })),
    quote_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    state_change_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample state_change_comments'] }),
    ),
  },
  {
    ref: 'QuotePutPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.QuotePutPersistVO',
  },
)

export type QuotePutPersistVO = Static<typeof QuotePutPersistVOSchema>

export const RfeItemOptionVOSchema = Type.Object(
  {
    item_option_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity: Type.Optional(BigDecimalSchema),
    quantity_index: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'RfeItemOptionVO', description: 'Java type: com.noosh.nooshapi.vo.RfeItemOptionVO' },
)

export type RfeItemOptionVO = Static<typeof RfeItemOptionVOSchema>

export const RfeItemSimpleEXTVOSchema = Type.Object(
  {
    job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfe_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfe_item_options: Type.Optional(Type.Array(RfeItemOptionVOSchema, { description: '' })),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
  },
  { ref: 'RfeItemSimpleEXTVO', description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleEXTVO' },
)

export type RfeItemSimpleEXTVO = Static<typeof RfeItemSimpleEXTVOSchema>

export const RfeSuEstimateSimpleVOSchema = Type.Object(
  {
    supplier_estimates: Type.Optional(Type.Array(EstimateSimpleVOSchema, { description: '' })),
    workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  {
    ref: 'RfeSuEstimateSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.RfeSuEstimateSimpleVO',
  },
)

export type RfeSuEstimateSimpleVO = Static<typeof RfeSuEstimateSimpleVOSchema>

export const RfeDetailsVOSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    details: Type.Optional(Type.String({ description: '', examples: ['sample details'] })),
    estimate_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    estimators: Type.Optional(
      Type.Array(Type.String({ examples: ['sample estimators'] }), { description: '' }),
    ),
    itemized_tax_and_shipping: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    proposed_order_completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    requestor: Type.Optional(Type.String({ description: '', examples: ['sample requestor'] })),
    rfe_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfe_items: Type.Optional(Type.Array(RfeItemSimpleEXTVOSchema, { description: '' })),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    submitted_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    supplier_estimates: Type.Optional(Type.Array(RfeSuEstimateSimpleVOSchema, { description: '' })),
    title: Type.Optional(Type.String({ description: '', examples: ['sample title'] })),
  },
  { ref: 'RfeDetailsVO', description: 'Java type: com.noosh.nooshapi.vo.RfeDetailsVO' },
)

export type RfeDetailsVO = Static<typeof RfeDetailsVOSchema>

export const RfeExpandVOSchema = Type.Object(
  {
    result: Type.Optional(RfeDetailsVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'RfeExpandVO', description: 'Java type: com.noosh.nooshapi.vo.RfeExpandVO' },
)

export type RfeExpandVO = Static<typeof RfeExpandVOSchema>

export const RfeItemSimpleVOSchema = Type.Object(
  { rfe_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })) },
  { ref: 'RfeItemSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleVO' },
)

export type RfeItemSimpleVO = Static<typeof RfeItemSimpleVOSchema>

export const RfeSimpleVOSchema = Type.Object(
  {
    estimate_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    rfe_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfe_items: Type.Optional(Type.Array(RfeItemSimpleVOSchema, { description: '' })),
    rfe_title: Type.Optional(Type.String({ description: '', examples: ['sample rfe_title'] })),
    supplier_estimates: Type.Optional(Type.Array(RfeSuEstimateSimpleVOSchema, { description: '' })),
  },
  { ref: 'RfeSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.RfeSimpleVO' },
)

export type RfeSimpleVO = Static<typeof RfeSimpleVOSchema>

export const RfeListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(RfeSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'RfeListVO', description: 'Java type: com.noosh.nooshapi.vo.RfeListVO' },
)

export type RfeListVO = Static<typeof RfeListVOSchema>

export const RfeSpecPOSchema = Type.Object(
  {
    quantity_1: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_2: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_3: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_4: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_5: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'RfeSpecPO', description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfeSpecPO' },
)

export type RfeSpecPO = Static<typeof RfeSpecPOSchema>

export const RfePOSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    details: Type.Optional(Type.String({ description: '', examples: ['sample details'] })),
    estimate_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    proposed_order_completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    rfe_number: Type.Optional(Type.String({ description: '', examples: ['sample rfe_number'] })),
    rfe_title: Type.Optional(Type.String({ description: '', examples: ['sample rfe_title'] })),
    specs: Type.Optional(Type.Array(RfeSpecPOSchema, { description: '' })),
    supplier_user_ids: Type.Optional(
      Type.Array(Type.Integer({ examples: ['1'] }), { description: '' }),
    ),
  },
  { ref: 'RfePO', description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfePO' },
)

export type RfePO = Static<typeof RfePOSchema>

export const RfqItemBaseVOSchema = Type.Object(
  {
    job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfq_item_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec: Type.Optional(ErgoSpecSimpleVOSchema),
  },
  { ref: 'RfqItemBaseVO', description: 'Java type: com.noosh.nooshapi.vo.RfqItemBaseVO' },
)

export type RfqItemBaseVO = Static<typeof RfqItemBaseVOSchema>

export const RfqDetailsVOSchema = Type.Object(
  {
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    proposed_completion_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    quote_due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    quotes: Type.Optional(Type.Array(QuoteBaseVOSchema, { description: '' })),
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    recipient_name: Type.Optional(
      Type.String({ description: '', examples: ['sample recipient_name'] }),
    ),
    requestor_name: Type.Optional(
      Type.String({ description: '', examples: ['sample requestor_name'] }),
    ),
    rfq_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfq_items: Type.Optional(Type.Array(RfqItemBaseVOSchema, { description: '' })),
    rfq_title: Type.Optional(Type.String({ description: '', examples: ['sample rfq_title'] })),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
  },
  { ref: 'RfqDetailsVO', description: 'Java type: com.noosh.nooshapi.vo.RfqDetailsVO' },
)

export type RfqDetailsVO = Static<typeof RfqDetailsVOSchema>

export const RfqExpandVOSchema = Type.Object(
  {
    result: Type.Optional(RfqDetailsVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'RfqExpandVO', description: 'Java type: com.noosh.nooshapi.vo.RfqExpandVO' },
)

export type RfqExpandVO = Static<typeof RfqExpandVOSchema>

export const RfqSimpleVOSchema = Type.Object(
  {
    quotes: Type.Optional(Type.Array(QuoteBaseVOSchema, { description: '' })),
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    rfq_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    rfq_title: Type.Optional(Type.String({ description: '', examples: ['sample rfq_title'] })),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
  },
  { ref: 'RfqSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.RfqSimpleVO' },
)

export type RfqSimpleVO = Static<typeof RfqSimpleVOSchema>

export const RfqListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(RfqSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'RfqListVO', description: 'Java type: com.noosh.nooshapi.vo.RfqListVO' },
)

export type RfqListVO = Static<typeof RfqListVOSchema>

export const RfqVOSchema = Type.Object(
  {
    rfq_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'RfqVO', description: 'Java type: com.noosh.nooshapi.vo.RfqVO' },
)

export type RfqVO = Static<typeof RfqVOSchema>

export const RoleSimpleVOSchema = Type.Object(
  {
    role_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    role_name: Type.Optional(Type.String({ description: '', examples: ['sample role_name'] })),
  },
  { ref: 'RoleSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.RoleSimpleVO' },
)

export type RoleSimpleVO = Static<typeof RoleSimpleVOSchema>

export const RoleListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(RoleSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'RoleListVO', description: 'Java type: com.noosh.nooshapi.vo.RoleListVO' },
)

export type RoleListVO = Static<typeof RoleListVOSchema>

export const ShipmentRequestBaseVOSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: '', examples: ['sample city'] })),
    company_name: Type.Optional(
      Type.String({ description: '', examples: ['sample company_name'] }),
    ),
    country: Type.Optional(Type.String({ description: '', examples: ['sample country'] })),
    country_code: Type.Optional(
      Type.String({ description: '', examples: ['sample country_code'] }),
    ),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    description_or_title: Type.Optional(
      Type.String({ description: '', examples: ['sample description_or_title'] }),
    ),
    due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    is_use_spec_packaging: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    line_1: Type.Optional(Type.String({ description: '', examples: ['sample line_1'] })),
    line_2: Type.Optional(Type.String({ description: '', examples: ['sample line_2'] })),
    line_3: Type.Optional(Type.String({ description: '', examples: ['sample line_3'] })),
    location_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    middle_name: Type.Optional(Type.String({ description: '', examples: ['sample middle_name'] })),
    postal: Type.Optional(Type.String({ description: '', examples: ['sample postal'] })),
    proof_type: Type.Optional(Type.String({ description: '', examples: ['sample proof_type'] })),
    qty_received: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_requested: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_shipped: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    received_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample received_comments'] }),
    ),
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    requested_shipping_carrier: Type.Optional(
      Type.String({ description: '', examples: ['sample requested_shipping_carrier'] }),
    ),
    requested_shipping_method: Type.Optional(
      Type.String({ description: '', examples: ['sample requested_shipping_method'] }),
    ),
    shipped_comments: Type.Optional(
      Type.String({ description: '', examples: ['sample shipped_comments'] }),
    ),
    shipped_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    shipped_in_units: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipped_in_uofm: Type.Optional(
      Type.String({ description: '', examples: ['sample shipped_in_uofm'] }),
    ),
    shipped_shipping_carrier: Type.Optional(
      Type.String({ description: '', examples: ['sample shipped_shipping_carrier'] }),
    ),
    shipped_shipping_method: Type.Optional(
      Type.String({ description: '', examples: ['sample shipped_shipping_method'] }),
    ),
    shipping_cost: Type.Optional(BigDecimalSchema),
    shipping_instruction: Type.Optional(
      Type.String({ description: '', examples: ['sample shipping_instruction'] }),
    ),
    state: Type.Optional(Type.String({ description: '', examples: ['sample state'] })),
    tax: Type.Optional(BigDecimalSchema),
    tracking_number: Type.Optional(
      Type.String({ description: '', examples: ['sample tracking_number'] }),
    ),
    type: Type.Optional(Type.String({ description: '', examples: ['sample type'] })),
    weight: Type.Optional(BigDecimalSchema),
    weight_uofm: Type.Optional(Type.String({ description: '', examples: ['sample weight_uofm'] })),
    work_phone_number: Type.Optional(
      Type.String({ description: '', examples: ['sample work_phone_number'] }),
    ),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  {
    ref: 'ShipmentRequestBaseVO',
    description: 'Java type: com.noosh.nooshapi.vo.ShipmentRequestBaseVO',
  },
)

export type ShipmentRequestBaseVO = Static<typeof ShipmentRequestBaseVOSchema>

export const ShipmentDetailVOSchema = Type.Object(
  {
    locations: Type.Optional(Type.Array(ShipmentRequestBaseVOSchema, { description: '' })),
    locations_count: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_received: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_requested: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_shipped: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    shipment_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipment_status: Type.Optional(
      Type.String({ description: '', examples: ['sample shipment_status'] }),
    ),
    shipped_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    spec: Type.Optional(SpecBaseVOSchema),
  },
  { ref: 'ShipmentDetailVO', description: 'Java type: com.noosh.nooshapi.vo.ShipmentDetailVO' },
)

export type ShipmentDetailVO = Static<typeof ShipmentDetailVOSchema>

export const ShipmentExpandVOSchema = Type.Object(
  {
    result: Type.Optional(ShipmentDetailVOSchema),
    resut: Type.Optional(ShipmentDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ShipmentExpandVO', description: 'Java type: com.noosh.nooshapi.vo.ShipmentExpandVO' },
)

export type ShipmentExpandVO = Static<typeof ShipmentExpandVOSchema>

export const ShipmentSimpleVOSchema = Type.Object(
  {
    locations_count: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_received: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_requested: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_shipped: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    shipment_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipment_status: Type.Optional(
      Type.String({ description: '', examples: ['sample shipment_status'] }),
    ),
    shipped_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    spec: Type.Optional(SpecBaseVOSchema),
  },
  { ref: 'ShipmentSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.ShipmentSimpleVO' },
)

export type ShipmentSimpleVO = Static<typeof ShipmentSimpleVOSchema>

export const ShipmentListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(ShipmentSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'ShipmentListVO', description: 'Java type: com.noosh.nooshapi.vo.ShipmentListVO' },
)

export type ShipmentListVO = Static<typeof ShipmentListVOSchema>

export const ShipmentLocationPersistVOSchema = Type.Object(
  {
    due_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    qty_received: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_requested: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    qty_shipped: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    received_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    shipped_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    shipping_cost: Type.Optional(BigDecimalSchema),
    type: Type.Optional(Type.String({ description: '', examples: ['sample type'] })),
  },
  {
    ref: 'ShipmentLocationPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPersistVO',
  },
)

export type ShipmentLocationPersistVO = Static<typeof ShipmentLocationPersistVOSchema>

export const ShipmentLocationPostPersistVOSchema = Type.Object(
  {
    address_line1: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line1'] }),
    ),
    address_line2: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line2'] }),
    ),
    address_line3: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line3'] }),
    ),
    batch_label: Type.Optional(Type.String({ description: '', examples: ['sample batch_label'] })),
    city: Type.Optional(Type.String({ description: '', examples: ['sample city'] })),
    company_name: Type.Optional(
      Type.String({ description: '', examples: ['sample company_name'] }),
    ),
    country_iso_code: Type.Optional(
      Type.String({ description: '', examples: ['sample country_iso_code'] }),
    ),
    delivery_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    description_or_title: Type.Optional(
      Type.String({ description: '', examples: ['sample description_or_title'] }),
    ),
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    inner_carton_label: Type.Optional(
      Type.String({ description: '', examples: ['sample inner_carton_label'] }),
    ),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    middle_name: Type.Optional(Type.String({ description: '', examples: ['sample middle_name'] })),
    outer_carton_label: Type.Optional(
      Type.String({ description: '', examples: ['sample outer_carton_label'] }),
    ),
    pallet_lablel: Type.Optional(
      Type.String({ description: '', examples: ['sample pallet_lablel'] }),
    ),
    poof_type: Type.Optional(Type.String({ description: '', examples: ['sample poof_type'] })),
    postal_code: Type.Optional(Type.String({ description: '', examples: ['sample postal_code'] })),
    request_type: Type.Optional(
      Type.String({ description: '', examples: ['sample request_type'] }),
    ),
    requested_quantity: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipment_custom_fields: Type.Optional(
      Type.Array(CustomFieldPersistVOSchema, { description: '' }),
    ),
    shipment_request_custom_fields: Type.Optional(
      Type.Array(CustomFieldPersistVOSchema, { description: '' }),
    ),
    shipping_carrier: Type.Optional(
      Type.String({ description: '', examples: ['sample shipping_carrier'] }),
    ),
    shipping_instruction: Type.Optional(
      Type.String({ description: '', examples: ['sample shipping_instruction'] }),
    ),
    shpping_method: Type.Optional(
      Type.String({ description: '', examples: ['sample shpping_method'] }),
    ),
    spec_ids: Type.Optional(Type.String({ description: '', examples: ['sample spec_ids'] })),
    state: Type.Optional(Type.String({ description: '', examples: ['sample state'] })),
    work_phone_number: Type.Optional(
      Type.String({ description: '', examples: ['sample work_phone_number'] }),
    ),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  {
    ref: 'ShipmentLocationPostPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPostPersistVO',
  },
)

export type ShipmentLocationPostPersistVO = Static<typeof ShipmentLocationPostPersistVOSchema>

export const ShipmentLocationsPOSTVOSchema = Type.Object(
  {
    location_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    shipment_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'ShipmentLocationsPOSTVO',
    description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTVO',
  },
)

export type ShipmentLocationsPOSTVO = Static<typeof ShipmentLocationsPOSTVOSchema>

export const ShipmentLocationsPOSTResultVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(ShipmentLocationsPOSTVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'ShipmentLocationsPOSTResultVO',
    description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTResultVO',
  },
)

export type ShipmentLocationsPOSTResultVO = Static<typeof ShipmentLocationsPOSTResultVOSchema>

export const SpecHTTPStatusVOSchema = Type.Object(
  {
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'SpecHTTPStatusVO', description: 'Java type: com.noosh.nooshapi.vo.SpecHTTPStatusVO' },
)

export type SpecHTTPStatusVO = Static<typeof SpecHTTPStatusVOSchema>

export const UofmSimpleVOSchema = Type.Object(
  {
    is_default: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    uofm_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    uofm_name: Type.Optional(Type.String({ description: '', examples: ['sample uofm_name'] })),
  },
  { ref: 'UofmSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.UofmSimpleVO' },
)

export type UofmSimpleVO = Static<typeof UofmSimpleVOSchema>

export const SpecSimpleVOSchema = Type.Cyclic(
  {
    SpecSimpleVOSchema: Type.Object(
      {
        client_status: Type.Optional(
          Type.String({ description: '', examples: ['sample client_status'] }),
        ),
        create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
        created_by: Type.Optional(PersonVOSchema),
        job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
        last_updated: Type.Optional(Type.String({ format: 'date', description: '' })),
        reference_number: Type.Optional(
          Type.String({ description: '', examples: ['sample reference_number'] }),
        ),
        spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
        spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
        spec_options_complete: Type.Optional(
          Type.Array(Type.Ref('SpecSimpleVOSchema'), { description: '' }),
        ),
        supplier_status: Type.Optional(
          Type.String({ description: '', examples: ['sample supplier_status'] }),
        ),
        uofms: Type.Optional(Type.Array(UofmSimpleVOSchema, { description: '' })),
        user_state: Type.Optional(
          Type.String({ description: '', examples: ['sample user_state'] }),
        ),
      },
      { description: 'Java type: com.noosh.nooshapi.vo.SpecSimpleVO' },
    ),
  },
  'SpecSimpleVOSchema',
  { ref: 'SpecSimpleVO' },
)

export type SpecSimpleVO = Static<typeof SpecSimpleVOSchema>

export const SpecListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(SpecSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'SpecListVO', description: 'Java type: com.noosh.nooshapi.vo.SpecListVO' },
)

export type SpecListVO = Static<typeof SpecListVOSchema>

export const SpecVersionPersistVOSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    qty: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'SpecVersionPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecVersionPersistVO',
  },
)

export type SpecVersionPersistVO = Static<typeof SpecVersionPersistVOSchema>

export const SpecPersistVOSchema = Type.Object(
  {
    jsonBody: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    product_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_1: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_2: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_3: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_4: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_5: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    sku: Type.Optional(Type.String({ description: '', examples: ['sample sku'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    spec_template_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    versions: Type.Optional(Type.Array(SpecVersionPersistVOSchema, { description: '' })),
  },
  {
    ref: 'SpecPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecPersistVO',
  },
)

export type SpecPersistVO = Static<typeof SpecPersistVOSchema>

export const SpecSimplestVOSchema = Type.Object(
  {
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
  },
  { ref: 'SpecSimplestVO', description: 'Java type: com.noosh.nooshapi.vo.SpecSimplestVO' },
)

export type SpecSimplestVO = Static<typeof SpecSimplestVOSchema>

export const SpecTypeVOSchema = Type.Object(
  {
    spec_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_type_name: Type.Optional(
      Type.String({ description: '', examples: ['sample spec_type_name'] }),
    ),
  },
  { ref: 'SpecTypeVO', description: 'Java type: com.noosh.nooshapi.vo.SpecTypeVO' },
)

export type SpecTypeVO = Static<typeof SpecTypeVOSchema>

export const SpecTemplateDetailVOSchema = Type.Object(
  {
    created_by: Type.Optional(PersonVOSchema),
    created_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_externally_published: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_locked: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    product_type: Type.Optional(
      Type.String({ description: '', examples: ['sample product_type'] }),
    ),
    product_type_info: Type.Optional(ProductTypeVOSchema),
    spec_template_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_template_name: Type.Optional(
      Type.String({ description: '', examples: ['sample spec_template_name'] }),
    ),
    spec_type: Type.Optional(SpecTypeVOSchema),
  },
  {
    ref: 'SpecTemplateDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateDetailVO',
  },
)

export type SpecTemplateDetailVO = Static<typeof SpecTemplateDetailVOSchema>

export const SpecTemplateExpandVOSchema = Type.Object(
  {
    result: Type.Optional(SpecTemplateDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'SpecTemplateExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateExpandVO',
  },
)

export type SpecTemplateExpandVO = Static<typeof SpecTemplateExpandVOSchema>

export const SpecTemplateSimpleVOSchema = Type.Object(
  {
    created_by: Type.Optional(PersonVOSchema),
    created_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_externally_published: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_locked: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    spec_template_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_template_name: Type.Optional(
      Type.String({ description: '', examples: ['sample spec_template_name'] }),
    ),
  },
  {
    ref: 'SpecTemplateSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateSimpleVO',
  },
)

export type SpecTemplateSimpleVO = Static<typeof SpecTemplateSimpleVOSchema>

export const SpecTemplateListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(SpecTemplateSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'SpecTemplateListVO', description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateListVO' },
)

export type SpecTemplateListVO = Static<typeof SpecTemplateListVOSchema>

export const SpecTypeFieldsVOSchema = Type.Any({
  ref: 'SpecTypeFieldsVO',
  description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsVO',
})

export type SpecTypeFieldsVO = Static<typeof SpecTypeFieldsVOSchema>

export const SpecTypeFieldsListVOSchema = Type.Object(
  {
    result: Type.Optional(SpecTypeFieldsVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'SpecTypeFieldsListVO',
    description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsListVO',
  },
)

export type SpecTypeFieldsListVO = Static<typeof SpecTypeFieldsListVOSchema>

export const SpecTypePersistVOSchema = Type.Object(
  {
    prdType_labels: Type.Optional(
      Type.Array(Type.String({ examples: ['sample prdType_labels'] }), { description: '' }),
    ),
    spec_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'SpecTypePersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecTypePersistVO',
  },
)

export type SpecTypePersistVO = Static<typeof SpecTypePersistVOSchema>

export const SpecUpdatePersistVOSchema = Type.Object(
  {
    inks_and_paper: Type.Optional(Type.Array(PropertyPersistVOSchema, { description: '' })),
    product_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_1: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_2: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_3: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_4: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_5: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    sku: Type.Optional(Type.String({ description: '', examples: ['sample sku'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
  },
  {
    ref: 'SpecUpdatePersistVO',
    description: 'Java type: com.noosh.nooshapi.vo.SpecUpdatePersistVO',
  },
)

export type SpecUpdatePersistVO = Static<typeof SpecUpdatePersistVOSchema>

export const SpecVOSchema = Type.Object(
  {
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'SpecVO', description: 'Java type: com.noosh.nooshapi.vo.SpecVO' },
)

export type SpecVO = Static<typeof SpecVOSchema>

export const SupplierWorkgroupBasicVOSchema = Type.Object(
  {
    bu_supplier_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    bu_supplier_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample bu_supplier_workgroup_name'] }),
    ),
  },
  {
    ref: 'SupplierWorkgroupBasicVO',
    description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupBasicVO',
  },
)

export type SupplierWorkgroupBasicVO = Static<typeof SupplierWorkgroupBasicVOSchema>

export const SupplierWorkgroupDetailVOSchema = Type.Object(
  {
    additional_workgroups_contain_same_supplier: Type.Optional(
      Type.Array(SupplierWorkgroupBasicVOSchema, { description: '' }),
    ),
    bu_supplier_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    bu_supplier_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample bu_supplier_workgroup_name'] }),
    ),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample client_workgroup_name'] }),
    ),
    is_approved: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    supplier_code: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_code'] }),
    ),
    supplier_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    supplier_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_workgroup_name'] }),
    ),
  },
  {
    ref: 'SupplierWorkgroupDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupDetailVO',
  },
)

export type SupplierWorkgroupDetailVO = Static<typeof SupplierWorkgroupDetailVOSchema>

export const SupplierWorkgroupExpandVOSchema = Type.Object(
  {
    result: Type.Optional(SupplierWorkgroupDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'SupplierWorkgroupExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupExpandVO',
  },
)

export type SupplierWorkgroupExpandVO = Static<typeof SupplierWorkgroupExpandVOSchema>

export const SupplierWorkgroupSimpleVOSchema = Type.Object(
  {
    bu_supplier_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    bu_supplier_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample bu_supplier_workgroup_name'] }),
    ),
    client_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    client_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample client_workgroup_name'] }),
    ),
    is_approved: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    supplier_code: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_code'] }),
    ),
    supplier_workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    supplier_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_workgroup_name'] }),
    ),
  },
  {
    ref: 'SupplierWorkgroupSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupSimpleVO',
  },
)

export type SupplierWorkgroupSimpleVO = Static<typeof SupplierWorkgroupSimpleVOSchema>

export const SupplierWorkgroupListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(SupplierWorkgroupSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'SupplierWorkgroupListVO',
    description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupListVO',
  },
)

export type SupplierWorkgroupListVO = Static<typeof SupplierWorkgroupListVOSchema>

export const TaskCreatedVOSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'TaskCreatedVO', description: 'Java type: com.noosh.nooshapi.vo.ne.TaskCreatedVO' },
)

export type TaskCreatedVO = Static<typeof TaskCreatedVOSchema>

export const TaskDetailVOSchema = Type.Object(
  {
    actual_duration: Type.Optional(BigDecimalSchema),
    actual_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    actual_hours: Type.Optional(BigDecimalSchema),
    actual_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    assign_to: Type.Optional(PersonVOSchema),
    baseline_duration: Type.Optional(BigDecimalSchema),
    baseline_end_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    baseline_start_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    creator_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample creator_workgroup_name'] }),
    ),
    current_duration: Type.Optional(BigDecimalSchema),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    is_milestone: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_by: Type.Optional(PersonVOSchema),
    mod_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    percent_complete: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    plan_duration: Type.Optional(BigDecimalSchema),
    plan_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    plan_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    priority: Type.Optional(Type.String({ description: '', examples: ['sample priority'] })),
    requested_by: Type.Optional(PersonVOSchema),
    schedule_code: Type.Optional(
      Type.String({ description: '', examples: ['sample schedule_code'] }),
    ),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_name: Type.Optional(Type.String({ description: '', examples: ['sample task_name'] })),
    task_type: Type.Optional(Type.String({ description: '', examples: ['sample task_type'] })),
  },
  { ref: 'TaskDetailVO', description: 'Java type: com.noosh.nooshapi.vo.TaskDetailVO' },
)

export type TaskDetailVO = Static<typeof TaskDetailVOSchema>

export const TaskDetailWorkgroupLevelVOSchema = Type.Object(
  {
    actual_duration: Type.Optional(BigDecimalSchema),
    actual_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    actual_hours: Type.Optional(BigDecimalSchema),
    actual_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    assign_to: Type.Optional(PersonVOSchema),
    baseline_duration: Type.Optional(BigDecimalSchema),
    baseline_end_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    baseline_start_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    creator_workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample creator_workgroup_name'] }),
    ),
    current_duration: Type.Optional(BigDecimalSchema),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    is_milestone: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_by: Type.Optional(PersonVOSchema),
    mod_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    percent_complete: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    plan_duration: Type.Optional(BigDecimalSchema),
    plan_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    plan_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    priority: Type.Optional(Type.String({ description: '', examples: ['sample priority'] })),
    project: Type.Optional(ProjectBaseVOSchema),
    requested_by: Type.Optional(PersonVOSchema),
    schedule_code: Type.Optional(
      Type.String({ description: '', examples: ['sample schedule_code'] }),
    ),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_name: Type.Optional(Type.String({ description: '', examples: ['sample task_name'] })),
    task_type: Type.Optional(Type.String({ description: '', examples: ['sample task_type'] })),
  },
  {
    ref: 'TaskDetailWorkgroupLevelVO',
    description: 'Java type: com.noosh.nooshapi.vo.TaskDetailWorkgroupLevelVO',
  },
)

export type TaskDetailWorkgroupLevelVO = Static<typeof TaskDetailWorkgroupLevelVOSchema>

export const TaskExpandVOSchema = Type.Object(
  {
    result: Type.Optional(TaskDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TaskExpandVO', description: 'Java type: com.noosh.nooshapi.vo.TaskExpandVO' },
)

export type TaskExpandVO = Static<typeof TaskExpandVOSchema>

export const TaskExpandWorkgroupLevelVOSchema = Type.Object(
  {
    result: Type.Optional(TaskDetailWorkgroupLevelVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'TaskExpandWorkgroupLevelVO',
    description: 'Java type: com.noosh.nooshapi.vo.TaskExpandWorkgroupLevelVO',
  },
)

export type TaskExpandWorkgroupLevelVO = Static<typeof TaskExpandWorkgroupLevelVOSchema>

export const TaskSimpleVOSchema = Type.Object(
  {
    actual_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    actual_hours: Type.Optional(BigDecimalSchema),
    actual_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    assign_to: Type.Optional(PersonVOSchema),
    baseline_duration: Type.Optional(BigDecimalSchema),
    baseline_end_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    baseline_start_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    current_duration: Type.Optional(BigDecimalSchema),
    is_milestone: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    mod_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    plan_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    plan_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    priority: Type.Optional(Type.String({ description: '', examples: ['sample priority'] })),
    schedule_code: Type.Optional(
      Type.String({ description: '', examples: ['sample schedule_code'] }),
    ),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_name: Type.Optional(Type.String({ description: '', examples: ['sample task_name'] })),
    task_type: Type.Optional(Type.String({ description: '', examples: ['sample task_type'] })),
  },
  { ref: 'TaskSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.TaskSimpleVO' },
)

export type TaskSimpleVO = Static<typeof TaskSimpleVOSchema>

export const TaskListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TaskSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TaskListVO', description: 'Java type: com.noosh.nooshapi.vo.TaskListVO' },
)

export type TaskListVO = Static<typeof TaskListVOSchema>

export const TaskPersistVOSchema = Type.Object(
  {
    actual_duration: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    actual_duration_hour: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    actual_end_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    actual_start_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    assign_to_user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    comments: Type.Optional(Type.String({ description: '', examples: ['sample comments'] })),
    contributors: Type.Optional(
      Type.String({ description: '', examples: ['sample contributors'] }),
    ),
    custom_status_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    name: Type.Optional(Type.String({ description: '', examples: ['sample name'] })),
    percentage_complete: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    priority: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    revised_duration: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    revised_duration_hour: Type.Optional(Type.Number({ description: '', examples: ['1.1'] })),
    revised_end_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    revised_start_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    status_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'TaskPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.TaskPersistVO',
  },
)

export type TaskPersistVO = Static<typeof TaskPersistVOSchema>

export const TaskPriorityVOSchema = Type.Object(
  {
    task_priority_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_priority_name: Type.Optional(
      Type.String({ description: '', examples: ['sample task_priority_name'] }),
    ),
  },
  { ref: 'TaskPriorityVO', description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityVO' },
)

export type TaskPriorityVO = Static<typeof TaskPriorityVOSchema>

export const TaskPriorityListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TaskPriorityVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TaskPriorityListVO', description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityListVO' },
)

export type TaskPriorityListVO = Static<typeof TaskPriorityListVOSchema>

export const TaskStatusVOSchema = Type.Object(
  {
    task_status_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_status_name: Type.Optional(
      Type.String({ description: '', examples: ['sample task_status_name'] }),
    ),
  },
  { ref: 'TaskStatusVO', description: 'Java type: com.noosh.nooshapi.vo.TaskStatusVO' },
)

export type TaskStatusVO = Static<typeof TaskStatusVOSchema>

export const TaskStatusListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TaskStatusVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TaskStatusListVO', description: 'Java type: com.noosh.nooshapi.vo.TaskStatusListVO' },
)

export type TaskStatusListVO = Static<typeof TaskStatusListVOSchema>

export const TaskTimeCardVOSchema = Type.Object(
  {
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_name: Type.Optional(Type.String({ description: '', examples: ['sample task_name'] })),
  },
  { ref: 'TaskTimeCardVO', description: 'Java type: com.noosh.nooshapi.vo.TaskTimeCardVO' },
)

export type TaskTimeCardVO = Static<typeof TaskTimeCardVOSchema>

export const TaskTypeSimpleVOSchema = Type.Object(
  {
    task_type: Type.Optional(Type.String({ description: '', examples: ['sample task_type'] })),
    task_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'TaskTypeSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.TaskTypeSimpleVO' },
)

export type TaskTypeSimpleVO = Static<typeof TaskTypeSimpleVOSchema>

export const TaskTypeListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TaskTypeSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TaskTypeListVO', description: 'Java type: com.noosh.nooshapi.vo.TaskTypeListVO' },
)

export type TaskTypeListVO = Static<typeof TaskTypeListVOSchema>

export const TaskWorkgroupLevelSimpleVOSchema = Type.Object(
  {
    actual_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    actual_hours: Type.Optional(BigDecimalSchema),
    actual_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    assign_to: Type.Optional(PersonVOSchema),
    baseline_duration: Type.Optional(BigDecimalSchema),
    baseline_end_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    baseline_start_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    current_duration: Type.Optional(BigDecimalSchema),
    is_milestone: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    mod_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    plan_end: Type.Optional(Type.String({ format: 'date', description: '' })),
    plan_start: Type.Optional(Type.String({ format: 'date', description: '' })),
    priority: Type.Optional(Type.String({ description: '', examples: ['sample priority'] })),
    project: Type.Optional(ProjectBaseVOSchema),
    schedule_code: Type.Optional(
      Type.String({ description: '', examples: ['sample schedule_code'] }),
    ),
    status: Type.Optional(Type.String({ description: '', examples: ['sample status'] })),
    task_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    task_name: Type.Optional(Type.String({ description: '', examples: ['sample task_name'] })),
    task_type: Type.Optional(Type.String({ description: '', examples: ['sample task_type'] })),
  },
  {
    ref: 'TaskWorkgroupLevelSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelSimpleVO',
  },
)

export type TaskWorkgroupLevelSimpleVO = Static<typeof TaskWorkgroupLevelSimpleVOSchema>

export const TaskWorkgroupLevelListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TaskWorkgroupLevelSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'TaskWorkgroupLevelListVO',
    description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelListVO',
  },
)

export type TaskWorkgroupLevelListVO = Static<typeof TaskWorkgroupLevelListVOSchema>

export const TeamMemberBaseInfVOSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
    teammember_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'TeamMemberBaseInfVO',
    description: 'Java type: com.noosh.nooshapi.vo.TeamMemberBaseInfVO',
  },
)

export type TeamMemberBaseInfVO = Static<typeof TeamMemberBaseInfVOSchema>

export const TeamMemberSimpleVOSchema = Type.Object(
  {
    company_name: Type.Optional(
      Type.String({ description: '', examples: ['sample company_name'] }),
    ),
    name: Type.Optional(Type.String({ description: '', examples: ['sample name'] })),
    phone: Type.Optional(Type.String({ description: '', examples: ['sample phone'] })),
    role: Type.Optional(Type.String({ description: '', examples: ['sample role'] })),
    teammember_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  { ref: 'TeamMemberSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.TeamMemberSimpleVO' },
)

export type TeamMemberSimpleVO = Static<typeof TeamMemberSimpleVOSchema>

export const TeamMemberListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TeamMemberSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TeamMemberListVO', description: 'Java type: com.noosh.nooshapi.vo.TeamMemberListVO' },
)

export type TeamMemberListVO = Static<typeof TeamMemberListVOSchema>

export const TeamMemberPOSchema = Type.Object(
  {
    role_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    team_template_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'TeamMemberPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.TeamMemberPO',
  },
)

export type TeamMemberPO = Static<typeof TeamMemberPOSchema>

export const UserPersonVOSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    middle_name: Type.Optional(Type.String({ description: '', examples: ['sample middle_name'] })),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'UserPersonVO', description: 'Java type: com.noosh.nooshapi.vo.UserPersonVO' },
)

export type UserPersonVO = Static<typeof UserPersonVOSchema>

export const TeamTemplateItemVOSchema = Type.Object(
  { role: Type.Optional(RoleSimpleVOSchema), user: Type.Optional(UserPersonVOSchema) },
  { ref: 'TeamTemplateItemVO', description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateItemVO' },
)

export type TeamTemplateItemVO = Static<typeof TeamTemplateItemVOSchema>

export const TeamTemplateDetailVOSchema = Type.Object(
  {
    team_teample_item: Type.Optional(Type.Array(TeamTemplateItemVOSchema, { description: '' })),
    team_template_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    team_template_name: Type.Optional(
      Type.String({ description: '', examples: ['sample team_template_name'] }),
    ),
  },
  {
    ref: 'TeamTemplateDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateDetailVO',
  },
)

export type TeamTemplateDetailVO = Static<typeof TeamTemplateDetailVOSchema>

export const TeamTemplateExpandVOSchema = Type.Object(
  {
    results: Type.Optional(TeamTemplateDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'TeamTemplateExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateExpandVO',
  },
)

export type TeamTemplateExpandVO = Static<typeof TeamTemplateExpandVOSchema>

export const TeamTemplateListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TeamTemplateSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TeamTemplateListVO', description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateListVO' },
)

export type TeamTemplateListVO = Static<typeof TeamTemplateListVOSchema>

export const TimeCardLineVOSchema = Type.Object(
  {
    activity_name: Type.Optional(
      Type.String({ description: '', examples: ['sample activity_name'] }),
    ),
    day1_hours_spent: Type.Optional(BigDecimalSchema),
    day2_hours_spent: Type.Optional(BigDecimalSchema),
    day3_hours_spent: Type.Optional(BigDecimalSchema),
    day4_hours_spent: Type.Optional(BigDecimalSchema),
    day5_hours_spent: Type.Optional(BigDecimalSchema),
    day6_hours_spent: Type.Optional(BigDecimalSchema),
    day7_hours_spent: Type.Optional(BigDecimalSchema),
    project: Type.Optional(ProjectTimeCardVOSchema),
    task: Type.Optional(TaskTimeCardVOSchema),
    time_card_line_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    total_hours_spent: Type.Optional(BigDecimalSchema),
  },
  { ref: 'TimeCardLineVO', description: 'Java type: com.noosh.nooshapi.vo.TimeCardLineVO' },
)

export type TimeCardLineVO = Static<typeof TimeCardLineVOSchema>

export const TimeCardDetailVOSchema = Type.Object(
  {
    billable_hours: Type.Optional(BigDecimalSchema),
    is_submit: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    no_of_workdays: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    nonbillable_hours: Type.Optional(BigDecimalSchema),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    time_card_line: Type.Optional(Type.Array(TimeCardLineVOSchema, { description: '' })),
    timecard_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    total_hours: Type.Optional(BigDecimalSchema),
    week_beginning: Type.Optional(Type.String({ format: 'date', description: '' })),
  },
  { ref: 'TimeCardDetailVO', description: 'Java type: com.noosh.nooshapi.vo.TimeCardDetailVO' },
)

export type TimeCardDetailVO = Static<typeof TimeCardDetailVOSchema>

export const TimeCardSimpleVOSchema = Type.Object(
  {
    is_submit: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    no_of_workdays: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    timecard_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    total_hours: Type.Optional(BigDecimalSchema),
    week_beginning: Type.Optional(Type.String({ format: 'date', description: '' })),
  },
  { ref: 'TimeCardSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.TimeCardSimpleVO' },
)

export type TimeCardSimpleVO = Static<typeof TimeCardSimpleVOSchema>

export const TimeCardListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(TimeCardSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'TimeCardListVO', description: 'Java type: com.noosh.nooshapi.vo.TimeCardListVO' },
)

export type TimeCardListVO = Static<typeof TimeCardListVOSchema>

export const TimeCardReceivedDetailVOSchema = Type.Object(
  {
    billable_hours: Type.Optional(BigDecimalSchema),
    is_submit: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    last_updated_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    no_of_workdays: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    nonbillable_hours: Type.Optional(BigDecimalSchema),
    owner: Type.Optional(PersonVOSchema),
    submit_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    time_card_line: Type.Optional(Type.Array(TimeCardLineVOSchema, { description: '' })),
    timecard_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    total_hours: Type.Optional(BigDecimalSchema),
    week_beginning: Type.Optional(Type.String({ format: 'date', description: '' })),
  },
  {
    ref: 'TimeCardReceivedDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.TimeCardReceivedDetailVO',
  },
)

export type TimeCardReceivedDetailVO = Static<typeof TimeCardReceivedDetailVOSchema>

export const UserDetailsVOSchema = Type.Object(
  {
    address: Type.Optional(MapSchema),
    company_name: Type.Optional(
      Type.String({ description: '', examples: ['sample company_name'] }),
    ),
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    fax_number: Type.Optional(Type.String({ description: '', examples: ['sample fax_number'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    locale: Type.Optional(Type.String({ description: '', examples: ['sample locale'] })),
    middle_name: Type.Optional(Type.String({ description: '', examples: ['sample middle_name'] })),
    organization: Type.Optional(
      Type.String({ description: '', examples: ['sample organization'] }),
    ),
    phone_number: Type.Optional(
      Type.String({ description: '', examples: ['sample phone_number'] }),
    ),
    time_zone: Type.Optional(Type.String({ description: '', examples: ['sample time_zone'] })),
    title: Type.Optional(Type.String({ description: '', examples: ['sample title'] })),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'UserDetailsVO', description: 'Java type: com.noosh.nooshapi.vo.UserDetailsVO' },
)

export type UserDetailsVO = Static<typeof UserDetailsVOSchema>

export const UserDetailsExpandVOSchema = Type.Object(
  {
    result: Type.Optional(UserDetailsVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'UserDetailsExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.UserDetailsExpandVO',
  },
)

export type UserDetailsExpandVO = Static<typeof UserDetailsExpandVOSchema>

export const V1x1SpecPamAndAttPOSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    attribute_value: Type.Optional(ObjectSchema),
    label: Type.Optional(Type.String({ description: '', examples: ['sample label'] })),
    param_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    param_name: Type.Optional(Type.String({ description: '', examples: ['sample param_name'] })),
  },
  {
    ref: 'V1x1SpecPamAndAttPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1SpecPamAndAttPO',
  },
)

export type V1x1SpecPamAndAttPO = Static<typeof V1x1SpecPamAndAttPOSchema>

export const V1x1ProperyPOSchema = Type.Object(
  {
    property_attributes: Type.Optional(Type.Array(V1x1SpecPamAndAttPOSchema, { description: '' })),
    property_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    property_name: Type.Optional(
      Type.String({ description: '', examples: ['sample property_name'] }),
    ),
  },
  {
    ref: 'V1x1ProperyPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1ProperyPO',
  },
)

export type V1x1ProperyPO = Static<typeof V1x1ProperyPOSchema>

export const V1X1SpecUpdatingPOSchema = Type.Object(
  {
    first_level_custom_fields: Type.Optional(V1x1ProperyPOSchema),
    header_custom_fields: Type.Optional(V1x1ProperyPOSchema),
    product_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_1: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_2: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_3: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_4: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_5: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    second_level_custom_fields: Type.Optional(Type.Array(V1x1ProperyPOSchema, { description: '' })),
    sku: Type.Optional(Type.String({ description: '', examples: ['sample sku'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    spec_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    versions: Type.Optional(Type.Array(SpecVersionPersistVOSchema, { description: '' })),
  },
  {
    ref: 'V1X1SpecUpdatingPO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1X1SpecUpdatingPO',
  },
)

export type V1X1SpecUpdatingPO = Static<typeof V1X1SpecUpdatingPOSchema>

export const V1x1InvitedTeamMemberVOSchema = Type.Object(
  {
    role: Type.Optional(RoleSimpleVOSchema),
    team_member_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    user: Type.Optional(UserPersonVOSchema),
    was_invited_before: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
  },
  {
    ref: 'V1x1InvitedTeamMemberVO',
    description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberVO',
  },
)

export type V1x1InvitedTeamMemberVO = Static<typeof V1x1InvitedTeamMemberVOSchema>

export const V1x1InvitedTeamMemberResultsVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(V1x1InvitedTeamMemberVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'V1x1InvitedTeamMemberResultsVO',
    description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberResultsVO',
  },
)

export type V1x1InvitedTeamMemberResultsVO = Static<typeof V1x1InvitedTeamMemberResultsVOSchema>

export const V1x1SpecPamAndAttVOSchema = Type.Object(
  {
    attribute_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    attribute_value: Type.Optional(ObjectSchema),
    label: Type.Optional(Type.String({ description: '', examples: ['sample label'] })),
    param_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    param_name: Type.Optional(Type.String({ description: '', examples: ['sample param_name'] })),
  },
  {
    ref: 'V1x1SpecPamAndAttVO',
    description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecPamAndAttVO',
  },
)

export type V1x1SpecPamAndAttVO = Static<typeof V1x1SpecPamAndAttVOSchema>

export const V1x1ProperyVOSchema = Type.Object(
  {
    property_attributes: Type.Optional(Type.Array(V1x1SpecPamAndAttVOSchema, { description: '' })),
    property_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    property_name: Type.Optional(
      Type.String({ description: '', examples: ['sample property_name'] }),
    ),
  },
  { ref: 'V1x1ProperyVO', description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1ProperyVO' },
)

export type V1x1ProperyVO = Static<typeof V1x1ProperyVOSchema>

export const V1x1SpecDetailVOSchema = Type.Object(
  {
    client_status: Type.Optional(
      Type.String({ description: '', examples: ['sample client_status'] }),
    ),
    create_date: Type.Optional(Type.String({ format: 'date', description: '' })),
    created_by: Type.Optional(PersonVOSchema),
    first_level_custom_fields: Type.Optional(V1x1ProperyVOSchema),
    header_custom_fields: Type.Optional(V1x1ProperyVOSchema),
    job_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    last_updated: Type.Optional(Type.String({ format: 'date', description: '' })),
    product_type: Type.Optional(
      Type.String({ description: '', examples: ['sample product_type'] }),
    ),
    product_type_info: Type.Optional(ProductTypeVOSchema),
    quantity_1: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_2: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_3: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_4: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    quantity_5: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    reference_number: Type.Optional(
      Type.String({ description: '', examples: ['sample reference_number'] }),
    ),
    second_level_custom_fields: Type.Optional(Type.Array(V1x1ProperyVOSchema, { description: '' })),
    sku: Type.Optional(Type.String({ description: '', examples: ['sample sku'] })),
    spec_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    spec_name: Type.Optional(Type.String({ description: '', examples: ['sample spec_name'] })),
    spec_options: Type.Optional(Type.Array(SpecSimplestVOSchema, { description: '' })),
    spec_options_complete: Type.Optional(Type.Array(SpecSimpleVOSchema, { description: '' })),
    spec_original: Type.Optional(SpecSimplestVOSchema),
    spec_type: Type.Optional(SpecTypeVOSchema),
    supplier_status: Type.Optional(
      Type.String({ description: '', examples: ['sample supplier_status'] }),
    ),
    uofms: Type.Optional(Type.Array(UofmSimpleVOSchema, { description: '' })),
    user_state: Type.Optional(Type.String({ description: '', examples: ['sample user_state'] })),
  },
  {
    ref: 'V1x1SpecDetailVO',
    description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecDetailVO',
  },
)

export type V1x1SpecDetailVO = Static<typeof V1x1SpecDetailVOSchema>

export const V1x1SpecExpandVOSchema = Type.Object(
  {
    result: Type.Optional(V1x1SpecDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'V1x1SpecExpandVO',
    description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecExpandVO',
  },
)

export type V1x1SpecExpandVO = Static<typeof V1x1SpecExpandVOSchema>

export const WgSpecPrdTypeRegPersistVOSchema = Type.Object(
  {
    enableDifferentiatePrdTypePreference: Type.Optional(
      Type.Boolean({ description: '', examples: ['false'] }),
    ),
    spec_prdType_list: Type.Optional(Type.Array(SpecTypePersistVOSchema, { description: '' })),
  },
  {
    ref: 'WgSpecPrdTypeRegPersistVO',
    description: 'Java type: com.noosh.domain.nooshapi.persist.vo.WgSpecPrdTypeRegPersistVO',
  },
)

export type WgSpecPrdTypeRegPersistVO = Static<typeof WgSpecPrdTypeRegPersistVOSchema>

export const WgTaskStatusVOSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: '', examples: ['sample description'] })),
    is_active: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    is_default: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    task_status_name: Type.Optional(
      Type.String({ description: '', examples: ['sample task_status_name'] }),
    ),
    tasks_status_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  { ref: 'WgTaskStatusVO', description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusVO' },
)

export type WgTaskStatusVO = Static<typeof WgTaskStatusVOSchema>

export const WgTaskStatusListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(WgTaskStatusVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'WgTaskStatusListVO', description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusListVO' },
)

export type WgTaskStatusListVO = Static<typeof WgTaskStatusListVOSchema>

export const WorkgroupAttributeVOSchema = Type.Object(
  {
    is_checked: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    label: Type.Optional(Type.String({ description: '', examples: ['sample label'] })),
    product_type_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'WorkgroupAttributeVO',
    description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeVO',
  },
)

export type WorkgroupAttributeVO = Static<typeof WorkgroupAttributeVOSchema>

export const WorkgroupAttributeListVOSchema = Type.Object(
  {
    result: Type.Optional(Type.Array(WorkgroupAttributeVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'WorkgroupAttributeListVO',
    description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeListVO',
  },
)

export type WorkgroupAttributeListVO = Static<typeof WorkgroupAttributeListVOSchema>

export const WorkgroupDetailVOSchema = Type.Object(
  {
    address_line1: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line1'] }),
    ),
    address_line2: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line2'] }),
    ),
    address_line3: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line3'] }),
    ),
    city: Type.Optional(Type.String({ description: '', examples: ['sample city'] })),
    country: Type.Optional(Type.String({ description: '', examples: ['sample country'] })),
    country_code: Type.Optional(
      Type.String({ description: '', examples: ['sample country_code'] }),
    ),
    custom_fields: Type.Optional(Type.Array(PropertyPaAndAttVOSchema, { description: '' })),
    default_currency: Type.Optional(
      Type.String({ description: '', examples: ['sample default_currency'] }),
    ),
    portal: Type.Optional(Type.String({ description: '', examples: ['sample portal'] })),
    postal: Type.Optional(Type.String({ description: '', examples: ['sample postal'] })),
    state: Type.Optional(Type.String({ description: '', examples: ['sample state'] })),
    workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  { ref: 'WorkgroupDetailVO', description: 'Java type: com.noosh.nooshapi.vo.WorkgroupDetailVO' },
)

export type WorkgroupDetailVO = Static<typeof WorkgroupDetailVOSchema>

export const WorkgroupExpandVOSchema = Type.Object(
  {
    result: Type.Optional(WorkgroupDetailVOSchema),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'WorkgroupExpandVO', description: 'Java type: com.noosh.nooshapi.vo.WorkgroupExpandVO' },
)

export type WorkgroupExpandVO = Static<typeof WorkgroupExpandVOSchema>

export const WorkgroupHTTPStatusVOSchema = Type.Object(
  {
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
    workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  {
    ref: 'WorkgroupHTTPStatusVO',
    description: 'Java type: com.noosh.nooshapi.vo.WorkgroupHTTPStatusVO',
  },
)

export type WorkgroupHTTPStatusVO = Static<typeof WorkgroupHTTPStatusVOSchema>

export const WorkgroupSimpleVOSchema = Type.Object(
  {
    is_default: Type.Optional(Type.Boolean({ description: '', examples: ['false'] })),
    parent_workgroup: Type.Optional(WorkgroupBaseVOSchema),
    workgroup_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  { ref: 'WorkgroupSimpleVO', description: 'Java type: com.noosh.nooshapi.vo.WorkgroupSimpleVO' },
)

export type WorkgroupSimpleVO = Static<typeof WorkgroupSimpleVOSchema>

export const WorkgroupListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(WorkgroupSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  { ref: 'WorkgroupListVO', description: 'Java type: com.noosh.nooshapi.vo.WorkgroupListVO' },
)

export type WorkgroupListVO = Static<typeof WorkgroupListVOSchema>

export const WorkgroupMembersSimpleVOSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '', examples: ['sample email'] })),
    first_name: Type.Optional(Type.String({ description: '', examples: ['sample first_name'] })),
    last_name: Type.Optional(Type.String({ description: '', examples: ['sample last_name'] })),
    user_id: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
  },
  {
    ref: 'WorkgroupMembersSimpleVO',
    description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersSimpleVO',
  },
)

export type WorkgroupMembersSimpleVO = Static<typeof WorkgroupMembersSimpleVOSchema>

export const WorkgroupMembersListVOSchema = Type.Object(
  {
    results: Type.Optional(Type.Array(WorkgroupMembersSimpleVOSchema, { description: '' })),
    status_code: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    status_reason: Type.Optional(
      Type.String({ description: '', examples: ['sample status_reason'] }),
    ),
  },
  {
    ref: 'WorkgroupMembersListVO',
    description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersListVO',
  },
)

export type WorkgroupMembersListVO = Static<typeof WorkgroupMembersListVOSchema>

export const WorkgroupUpdPersistVOSchema = Type.Object(
  {
    address_line1: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line1'] }),
    ),
    address_line2: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line2'] }),
    ),
    address_line3: Type.Optional(
      Type.String({ description: '', examples: ['sample address_line3'] }),
    ),
    city: Type.Optional(Type.String({ description: '', examples: ['sample city'] })),
    country: Type.Optional(Type.String({ description: '', examples: ['sample country'] })),
    custom_fields: Type.Optional(Type.Array(CustomFieldPersistVOSchema, { description: '' })),
    decimal_places: Type.Optional(Type.Integer({ description: '', examples: ['1'] })),
    postal: Type.Optional(Type.String({ description: '', examples: ['sample postal'] })),
    state: Type.Optional(Type.String({ description: '', examples: ['sample state'] })),
    workgroup_name: Type.Optional(
      Type.String({ description: '', examples: ['sample workgroup_name'] }),
    ),
  },
  {
    ref: 'WorkgroupUpdPersistVO',
    description: 'Java type: com.noosh.nooshapi.vo.WorkgroupUpdPersistVO',
  },
)

export type WorkgroupUpdPersistVO = Static<typeof WorkgroupUpdPersistVOSchema>

export const HTTPBASICSecurityScheme = { scheme: 'basic', type: 'http' }

export const OrderUpdPersistVORequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
    'application/x-json-smile': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
    'application/x-yaml': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
    'application/xml': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
    'text/csv': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
    'text/x-yaml': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(OrderUpdPersistVOSchema)) },
  },
}
export const ProjectPersistVORequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
    'application/x-json-smile': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
    'application/x-yaml': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
    'application/xml': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
    'text/csv': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
    'text/x-yaml': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(ProjectPersistVOSchema)) },
  },
}
