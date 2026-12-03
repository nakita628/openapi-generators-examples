import { t } from 'elysia'

export const TeamTemplateSimpleVOSchema = t.Object(
  {
    team_template_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    team_template_name: t.Optional(
      t.String({ example: 'sample team_template_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateSimpleVO' },
)

export const AutomaticInvitationVOSchema = t.Object(
  {
    automatic_invitation_type_name: t.Optional(
      t.String({ example: 'sample automatic_invitation_type_name', description: '' }),
    ),
    team_template: t.Optional(TeamTemplateSimpleVOSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationVO' },
)

export const AutomaticInvitationsListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(AutomaticInvitationVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.AutomaticInvitationsListVO' },
)

export const BigDecimalSchema = t.Unknown()

export const BreakoutVOSchema = t.Object(
  {
    breakout_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    breakout_name: t.Optional(t.String({ example: 'sample breakout_name', description: '' })),
    breakout_pre_markup: t.Optional(BigDecimalSchema),
    breakout_price: t.Optional(BigDecimalSchema),
    transactional_breakout_pre_markup: t.Optional(BigDecimalSchema),
    transactional_breakout_price: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.BreakoutVO' },
)

export const PropertyPaAndAttVOSchema = t.Object(
  {
    date_value: t.Optional(t.Date({ description: '' })),
    number_value: t.Optional(BigDecimalSchema),
    param_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    param_name: t.Optional(t.String({ example: 'sample param_name', description: '' })),
    property_attribute_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    string_value: t.Optional(t.String({ example: 'sample string_value', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.PropertyPaAndAttVO' },
)

export const ClientWorkgroupDetailVOSchema = t.Object(
  {
    client_ac_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_name: t.Optional(
      t.String({ example: 'sample client_workgroup_name', description: '' }),
    ),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    margin_percent: t.Optional(BigDecimalSchema),
    markup: t.Optional(BigDecimalSchema),
    markup_percent: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupDetailVO' },
)

export const ClientWorkgroupExpandVOSchema = t.Object(
  {
    result: t.Optional(ClientWorkgroupDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupExpandVO' },
)

export const ClientWorkgroupSimpleVOSchema = t.Object(
  {
    client_ac_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_name: t.Optional(
      t.String({ example: 'sample client_workgroup_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupSimpleVO' },
)

export const ClientWorkgroupListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ClientWorkgroupSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ClientWorkgroupListVO' },
)

export const ContactUserVOSchema = t.Object(
  {
    role_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: '1',
      description: '',
    }),
    user_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: '1',
      description: '',
    }),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ContactUserVO' },
)

export const ContactsSimpleVOSchema = t.Object(
  {
    address: t.Optional(t.String({ example: 'sample address', description: '' })),
    company_name: t.Optional(t.String({ example: 'sample company_name', description: '' })),
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    primary_phone: t.Optional(t.String({ example: 'sample primary_phone', description: '' })),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ContactsSimpleVO' },
)

export const ContactsListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ContactsSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ContactsListVO' },
)

export const CountryVOSchema = t.Object(
  {
    constant_token: t.Optional(t.String({ example: 'sample constant_token', description: '' })),
    country: t.Optional(t.String({ example: 'sample country', description: '' })),
    country_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.CountryVO' },
)

export const CountryListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(CountryVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.CountryListVO' },
)

export const CustomFieldPersistVOSchema = t.Object(
  {
    date_value: t.Optional(t.Date({ description: '' })),
    number_value: t.Optional(BigDecimalSchema),
    param_name: t.Optional(t.String({ example: 'sample param_name', description: '' })),
    string_value: t.Optional(t.String({ example: 'sample string_value', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.CustomFieldPersistVO' },
)

export const DeactivationReasonVOSchema = t.Object(
  {
    deactivation_reason_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    deactivation_reason_name: t.Optional(
      t.String({ example: 'sample deactivation_reason_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonVO' },
)

export const DeactivationReasonListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(DeactivationReasonVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.DeactivationReasonListVO' },
)

export const ErgoSpecSimpleVOSchema = t.Object(
  {
    is_active: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    is_template: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    quantity_1: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    quantity_2: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    quantity_3: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    quantity_4: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    quantity_5: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ergo.ErgoSpecSimpleVO' },
)

export const ProjectBaseVOSchema = t.Object(
  {
    project_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
    project_number: t.Optional(t.String({ example: 'sample project_number', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectBaseVO' },
)

export const RfeBaseVOSchema = t.Object(
  {
    rfe_due_date: t.Optional(t.Date({ description: '' })),
    rfe_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfe_title: t.Optional(t.String({ example: 'sample rfe_title', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeBaseVO' },
)

export const WorkgroupBaseVOSchema = t.Object(
  {
    workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupBaseVO' },
)

export const EstimateBaseVOSchema = t.Object(
  {
    create_date: t.Optional(t.Date({ description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    estimate_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    estimate_title: t.Optional(t.String({ example: 'sample estimate_title', description: '' })),
    expiration_date: t.Optional(t.Date({ description: '' })),
    project: t.Optional(ProjectBaseVOSchema),
    rfe: t.Optional(RfeBaseVOSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submit_date: t.Optional(t.Date({ description: '' })),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateBaseVO' },
)

export const ItemOptionVOSchema = t.Object(
  {
    item_option_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity: t.Optional(t.String({ example: 'sample quantity', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ItemOptionVO' },
)

export const EstimateItemPriceVOSchema = t.Object(
  {
    add_price: t.Optional(BigDecimalSchema),
    breakouts: t.Optional(t.Array(BreakoutVOSchema, { description: '' })),
    em_estimate_item_price_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_option: t.Optional(ItemOptionVOSchema),
    price: t.Optional(BigDecimalSchema),
    shipping: t.Optional(BigDecimalSchema),
    tax: t.Optional(BigDecimalSchema),
    total_price: t.Optional(BigDecimalSchema),
    transactional_add_price: t.Optional(BigDecimalSchema),
    transactional_price: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    transactional_total_price: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateItemPriceVO' },
)

export const EstimateItemDetailsVOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    estimate_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    option_prices: t.Optional(t.Array(EstimateItemPriceVOSchema, { description: '' })),
    pc_job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    spec_reference: t.Optional(t.String({ example: 'sample spec_reference', description: '' })),
    spec_reference_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateItemDetailsVO' },
)

export const EstimateDetailsVOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    create_date: t.Optional(t.Date({ description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    estimate_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    estimate_title: t.Optional(t.String({ example: 'sample estimate_title', description: '' })),
    expiration_date: t.Optional(t.Date({ description: '' })),
    items: t.Optional(t.Array(EstimateItemDetailsVOSchema, { description: '' })),
    project: t.Optional(ProjectBaseVOSchema),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    rfe: t.Optional(RfeBaseVOSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submit_date: t.Optional(t.Date({ description: '' })),
    submitted_by: t.Optional(t.String({ example: 'sample submitted_by', description: '' })),
    submitted_by_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateDetailsVO' },
)

export const EstimateExpandVOSchema = t.Object(
  {
    result: t.Optional(EstimateDetailsVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateExpandVO' },
)

export const PaperItemPOSchema = t.Object(
  {
    min_uom_qty: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    paper_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    price_1: t.Optional(BigDecimalSchema),
    price_2: t.Optional(BigDecimalSchema),
    price_3: t.Optional(BigDecimalSchema),
    price_4: t.Optional(BigDecimalSchema),
    price_5: t.Optional(BigDecimalSchema),
    price_per_tonne: t.Optional(BigDecimalSchema),
    qty_uom: t.Optional(t.String({ example: 'sample qty_uom', description: '' })),
    quantity_1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_3: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_4: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_5: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    size: t.Optional(t.String({ example: 'sample size', description: '' })),
    sku: t.Optional(t.String({ example: 'sample sku', description: '' })),
    unit_price_1: t.Optional(BigDecimalSchema),
    unit_price_2: t.Optional(BigDecimalSchema),
    unit_price_3: t.Optional(BigDecimalSchema),
    unit_price_4: t.Optional(BigDecimalSchema),
    unit_price_5: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.PaperItemPO' },
)

export const EstimateItemPOSchema = t.Object(
  {
    paper_items: t.Optional(t.Array(PaperItemPOSchema, { description: '' })),
    quantity_1_price: t.Optional(BigDecimalSchema),
    quantity_1_shipping: t.Optional(BigDecimalSchema),
    quantity_1_tax: t.Optional(BigDecimalSchema),
    quantity_2_price: t.Optional(BigDecimalSchema),
    quantity_2_shipping: t.Optional(BigDecimalSchema),
    quantity_2_tax: t.Optional(BigDecimalSchema),
    quantity_3_price: t.Optional(BigDecimalSchema),
    quantity_3_shipping: t.Optional(BigDecimalSchema),
    quantity_3_tax: t.Optional(BigDecimalSchema),
    quantity_4_price: t.Optional(BigDecimalSchema),
    quantity_4_shipping: t.Optional(BigDecimalSchema),
    quantity_4_tax: t.Optional(BigDecimalSchema),
    quantity_5_price: t.Optional(BigDecimalSchema),
    quantity_5_shipping: t.Optional(BigDecimalSchema),
    quantity_5_tax: t.Optional(BigDecimalSchema),
    rfe_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimateItemPO' },
)

export const EstimateListExpandVOSchema = t.Object(
  {
    result: t.Optional(t.Array(EstimateBaseVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateListExpandVO' },
)

export const EstimatePOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    estimate_items: t.Optional(t.Array(EstimateItemPOSchema, { description: '' })),
    estimate_title: t.Optional(t.String({ example: 'sample estimate_title', description: '' })),
    expiration_date: t.Optional(t.Date({ description: '' })),
    owner_reference: t.Optional(t.String({ example: 'sample owner_reference', description: '' })),
    rfe_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.EstimatePO' },
)

export const EstimateSimpleVOSchema = t.Object(
  {
    estimate_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    estimate_title: t.Optional(t.String({ example: 'sample estimate_title', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.EstimateSimpleVO' },
)

export const TagVOSchema = t.Object(
  {
    isSpec: t.Optional(t.Boolean({ example: 'false', description: '' })),
    tagId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    tagName: t.Optional(t.String({ example: 'sample tagName', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.collaboration.vo.TagVO' },
)

export const FileVOSchema = t.Object(
  {
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    download_link: t.Optional(t.String({ example: 'sample download_link', description: '' })),
    file_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    file_name: t.Optional(t.String({ example: 'sample file_name', description: '' })),
    file_size: t.Optional(BigDecimalSchema),
    file_type: t.Optional(t.String({ example: 'sample file_type', description: '' })),
    is_remote: t.Optional(t.Boolean({ example: 'false', description: '' })),
    modified_date: t.Optional(t.String({ example: 'sample modified_date', description: '' })),
    tagList: t.Optional(t.Array(TagVOSchema, { description: '' })),
    upload_date: t.Optional(t.String({ example: 'sample upload_date', description: '' })),
    uploaded_by: t.Optional(t.String({ example: 'sample uploaded_by', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.file.FileVO' },
)

export const FileListResponseVOSchema = t.Object(
  {
    result: t.Optional(t.Array(FileVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.file.FileListResponseVO' },
)

export const FileResponseVOSchema = t.Object(
  {
    result: t.Optional(FileVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.file.FileResponseVO' },
)

export const TagRepoVOSchema = t.Object(
  {
    isSpec: t.Optional(t.Boolean({ example: 'false', description: '' })),
    tagId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    tagName: t.Optional(t.String({ example: 'sample tagName', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.collaboration.vo.TagRepoVO' },
)

export const FileTagResponseVOSchema = t.Object(
  {
    result: t.Optional(t.Array(TagRepoVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.file.FileTagResponseVO' },
)

export const HTTPStatusSchema = t.Unknown()

export const HTTPStatusVOSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.core.vo.HTTPStatusVO' },
)

export const InvoiceItemSimpleVOSchema = t.Object(
  {
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    invoice_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_cost: t.Optional(BigDecimalSchema),
    item_quantity: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_shipping: t.Optional(BigDecimalSchema),
    item_sub_total: t.Optional(BigDecimalSchema),
    item_tax: t.Optional(BigDecimalSchema),
    job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    transactional_item_cost: t.Optional(BigDecimalSchema),
    transactional_item_shipping: t.Optional(BigDecimalSchema),
    transactional_item_sub_total: t.Optional(BigDecimalSchema),
    transactional_item_tax: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemSimpleVO' },
)

export const InvoiceSimpleVOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    invoice_date: t.Optional(t.Date({ description: '' })),
    invoice_due_date: t.Optional(t.Date({ description: '' })),
    invoice_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    invoice_number: t.Optional(t.String({ example: 'sample invoice_number', description: '' })),
    invoice_to: t.Optional(t.String({ example: 'sample invoice_to', description: '' })),
    is_final: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    is_nonBillable: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    items: t.Optional(t.Array(InvoiceItemSimpleVOSchema, { description: '' })),
    order_reference: t.Optional(t.String({ example: 'sample order_reference', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    payment_method: t.Optional(t.String({ example: 'sample payment_method', description: '' })),
    prepared_by: t.Optional(t.String({ example: 'sample prepared_by', description: '' })),
    project_number: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    sub_total: t.Optional(BigDecimalSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_sub_total: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.InvoiceSimpleVO' },
)

export const InvoiceDetailListExpandVOSchema = t.Object(
  {
    result: t.Optional(t.Array(InvoiceSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailListExpandVO' },
)

export const InvoiceItemDetailVOSchema = t.Object(
  {
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    invoice_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_cost: t.Optional(BigDecimalSchema),
    item_quantity: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_shipping: t.Optional(BigDecimalSchema),
    item_sub_total: t.Optional(BigDecimalSchema),
    item_tax: t.Optional(BigDecimalSchema),
    job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipment_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    transactional_item_cost: t.Optional(BigDecimalSchema),
    transactional_item_shipping: t.Optional(BigDecimalSchema),
    transactional_item_sub_total: t.Optional(BigDecimalSchema),
    transactional_item_tax: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.InvoiceItemDetailVO' },
)

export const InvoiceDetailVOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    invoice_date: t.Optional(t.Date({ description: '' })),
    invoice_due_date: t.Optional(t.Date({ description: '' })),
    invoice_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    invoice_number: t.Optional(t.String({ example: 'sample invoice_number', description: '' })),
    invoice_to: t.Optional(t.String({ example: 'sample invoice_to', description: '' })),
    is_final: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    is_nonBillable: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    items: t.Optional(t.Array(InvoiceItemDetailVOSchema, { description: '' })),
    order_reference: t.Optional(t.String({ example: 'sample order_reference', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    payment_method: t.Optional(t.String({ example: 'sample payment_method', description: '' })),
    prepared_by: t.Optional(t.String({ example: 'sample prepared_by', description: '' })),
    project_number: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    sub_total: t.Optional(BigDecimalSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_sub_total: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.InvoiceDetailVO' },
)

export const InvoiceExpandVOSchema = t.Object(
  {
    result: t.Optional(InvoiceDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.InvoiceExpandVO' },
)

export const MapSchema = t.Unknown()

export const MultiExchangeRateListVOSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.MultiExchangeRateListVO' },
)

export const MultiExchangeRatePersisitVOSchema = t.Object(
  {
    activate_date: t.Optional(t.Date({ description: '' })),
    buClientWorkgroupId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    rate: t.Optional(BigDecimalSchema),
    target: t.Optional(t.String({ example: 'sample target', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersisitVO' },
)

export const MultiExchangeRatePersistListVOSchema = t.Object(
  { exchange_rates: t.Optional(t.Array(MultiExchangeRatePersisitVOSchema, { description: '' })) },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.MultiExchangeRatePersistListVO' },
)

export const ObjectSchema = t.Unknown()

export const ObjectStateSimpleVOSchema = t.Object(
  {
    object_state_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    object_state_name: t.Optional(
      t.String({ example: 'sample object_state_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ObjectStateSimpleVO' },
)

export const ObjectStateListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ObjectStateSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ObjectStateListVO' },
)

export const UserVOSchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    middle_name: t.Optional(t.String({ example: 'sample middle_name', description: '' })),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.UserVO' },
)

export const OrderDetailBaseVOSchema = t.Object(
  {
    accepted_date: t.Optional(t.Date({ description: '' })),
    annulled_date: t.Optional(t.Date({ description: '' })),
    approved_date: t.Optional(t.Date({ description: '' })),
    awarded_date: t.Optional(t.Date({ description: '' })),
    budget_type: t.Optional(t.String({ example: 'sample budget_type', description: '' })),
    buyer: t.Optional(UserVOSchema),
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    classification: t.Optional(t.String({ example: 'sample classification', description: '' })),
    closed_date: t.Optional(t.Date({ description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    creator_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    item_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    last_activity_date: t.Optional(t.Date({ description: '' })),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    misc_cost: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    order_total: t.Optional(BigDecimalSchema),
    overs_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    parent_order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier: t.Optional(UserVOSchema),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_selection_reason: t.Optional(
      t.String({ example: 'sample supplier_selection_reason', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_order_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    unders_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderDetailBaseVO' },
)

export const SpecBaseVOSchema = t.Object(
  {
    job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecBaseVO' },
)

export const OrderItemSimpleVOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_price: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    quantity: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    shipping: t.Optional(BigDecimalSchema),
    spec: t.Optional(SpecBaseVOSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_item_price: t.Optional(
      t.Number({ format: 'double', example: '1.1', description: '' }),
    ),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    transactional_unit_price: t.Optional(BigDecimalSchema),
    unit_description: t.Optional(t.String({ example: 'sample unit_description', description: '' })),
    unit_price: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderItemSimpleVO' },
)

export const OrderDetailVOSchema = t.Object(
  {
    accepted_date: t.Optional(t.Date({ description: '' })),
    annulled_date: t.Optional(t.Date({ description: '' })),
    approved_date: t.Optional(t.Date({ description: '' })),
    awarded_date: t.Optional(t.Date({ description: '' })),
    budget_type: t.Optional(t.String({ example: 'sample budget_type', description: '' })),
    buyer: t.Optional(UserVOSchema),
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    change_orders: t.Optional(t.Array(OrderDetailBaseVOSchema, { description: '' })),
    classification: t.Optional(t.String({ example: 'sample classification', description: '' })),
    closed_date: t.Optional(t.Date({ description: '' })),
    closing_change_orders: t.Optional(t.Array(OrderDetailBaseVOSchema, { description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    creator_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    grand_total_with_changes: t.Optional(BigDecimalSchema),
    item_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    last_activity_date: t.Optional(t.Date({ description: '' })),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    misc_cost: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_items: t.Optional(t.Array(OrderItemSimpleVOSchema, { description: '' })),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    order_total: t.Optional(BigDecimalSchema),
    overs_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    parent_order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier: t.Optional(UserVOSchema),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_selection_reason: t.Optional(
      t.String({ example: 'sample supplier_selection_reason', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: t.Optional(BigDecimalSchema),
    transactional_order_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    unders_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderDetailVO' },
)

export const OrderDetailWithIndicatorVOSchema = t.Object(
  {
    accepted_date: t.Optional(t.Date({ description: '' })),
    annulled_date: t.Optional(t.Date({ description: '' })),
    approved_date: t.Optional(t.Date({ description: '' })),
    awarded_date: t.Optional(t.Date({ description: '' })),
    budget_type: t.Optional(t.String({ example: 'sample budget_type', description: '' })),
    buyer: t.Optional(UserVOSchema),
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    change_orders: t.Optional(t.Array(OrderDetailBaseVOSchema, { description: '' })),
    classification: t.Optional(t.String({ example: 'sample classification', description: '' })),
    closed_date: t.Optional(t.Date({ description: '' })),
    closing_change_orders: t.Optional(t.Array(OrderDetailBaseVOSchema, { description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    creator_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    grand_total_with_changes: t.Optional(BigDecimalSchema),
    is_sell_order: t.Optional(t.Boolean({ example: 'false', description: '' })),
    item_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    last_activity_date: t.Optional(t.Date({ description: '' })),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    misc_cost: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_items: t.Optional(t.Array(OrderItemSimpleVOSchema, { description: '' })),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    order_total: t.Optional(BigDecimalSchema),
    overs_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    parent_order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier: t.Optional(UserVOSchema),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_selection_reason: t.Optional(
      t.String({ example: 'sample supplier_selection_reason', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: t.Optional(BigDecimalSchema),
    transactional_order_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    unders_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWithIndicatorVO' },
)

export const OrderDetailWorkgroupLevelVOSchema = t.Object(
  {
    accepted_date: t.Optional(t.Date({ description: '' })),
    annulled_date: t.Optional(t.Date({ description: '' })),
    approved_date: t.Optional(t.Date({ description: '' })),
    awarded_date: t.Optional(t.Date({ description: '' })),
    budget_type: t.Optional(t.String({ example: 'sample budget_type', description: '' })),
    buyer: t.Optional(UserVOSchema),
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    change_orders: t.Optional(t.Array(OrderDetailBaseVOSchema, { description: '' })),
    classification: t.Optional(t.String({ example: 'sample classification', description: '' })),
    closed_date: t.Optional(t.Date({ description: '' })),
    closing_change_orders: t.Optional(t.Array(OrderDetailBaseVOSchema, { description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    creator_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    grand_total_with_changes: t.Optional(BigDecimalSchema),
    item_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    last_activity_date: t.Optional(t.Date({ description: '' })),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    misc_cost: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_items: t.Optional(t.Array(OrderItemSimpleVOSchema, { description: '' })),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    order_total: t.Optional(BigDecimalSchema),
    overs_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    parent_order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    project: t.Optional(ProjectBaseVOSchema),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier: t.Optional(UserVOSchema),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_selection_reason: t.Optional(
      t.String({ example: 'sample supplier_selection_reason', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: t.Optional(BigDecimalSchema),
    transactional_order_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    unders_percent: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderDetailWorkgroupLevelVO' },
)

export const OrderExpandWorkgroupLevelVOSchema = t.Object(
  {
    result: t.Optional(OrderDetailWorkgroupLevelVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderExpandWorkgroupLevelVO' },
)

export const OrderItemPersistVOSchema = t.Object(
  {
    completion_date: t.Optional(t.Date({ description: '' })),
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    ex_tax_value_calculated: t.Optional(BigDecimalSchema),
    notes: t.Optional(t.String({ example: 'sample notes', description: '' })),
    per: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    price: t.Optional(BigDecimalSchema),
    quantity: t.Optional(BigDecimalSchema),
    shipping: t.Optional(BigDecimalSchema),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_reference_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    tax: t.Optional(t.String({ example: 'sample tax', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.OrderItemPersistVO' },
)

export const OrderSimpleBaseVOSchema = t.Object(
  {
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleBaseVO' },
)

export const OrderSimpleVOSchema = t.Object(
  {
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    change_orders: t.Optional(t.Array(OrderSimpleBaseVOSchema, { description: '' })),
    closing_change_orders: t.Optional(t.Array(OrderSimpleBaseVOSchema, { description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    grand_total_with_changes: t.Optional(BigDecimalSchema),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderSimpleVO' },
)

export const OrderListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(OrderSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderListVO' },
)

export const OrderPOSchema = t.Object(
  {
    buyer_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    invoice_or_billing_recipient: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_completion_date: t.Optional(t.Date({ description: '' })),
    order_items: t.Optional(t.Array(OrderItemPersistVOSchema, { description: '' })),
    other_selection_reason: t.Optional(
      t.String({ example: 'sample other_selection_reason', description: '' }),
    ),
    payment_method_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    payment_reference_no: t.Optional(
      t.String({ example: 'sample payment_reference_no', description: '' }),
    ),
    sellOrder: t.Optional(t.Boolean({ example: 'false', description: '' })),
    shipping: t.Optional(BigDecimalSchema),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_selection_reason_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    supplier_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    tax: t.Optional(t.String({ example: 'sample tax', description: '' })),
    title: t.Optional(t.String({ example: 'sample title', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.OrderPO' },
)

export const OrderUpdPersistVOSchema = t.Object(
  {
    action: t.Optional(t.String({ example: 'sample action', description: 'accept or reject' })),
    budget_type_field_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    order_completion_date: t.Optional(t.Date({ description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    other_selection_reason: t.Optional(
      t.String({ example: 'sample other_selection_reason', description: '' }),
    ),
    overs_percent: t.Optional(BigDecimalSchema),
    payment_method_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    payment_reference_no: t.Optional(
      t.String({ example: 'sample payment_reference_no', description: '' }),
    ),
    reject_reason: t.Optional(t.String({ example: 'sample reject_reason', description: '' })),
    supplier_selection_reason_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    unders_percent: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderUpdPersistVO' },
)

export const OrderVOSchema = t.Object(
  {
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderVO' },
)

export const OrderWorkgroupLevelSimpleVOSchema = t.Object(
  {
    buyer_workgroup: t.Optional(WorkgroupBaseVOSchema),
    change_orders: t.Optional(t.Array(OrderSimpleBaseVOSchema, { description: '' })),
    closing_change_orders: t.Optional(t.Array(OrderSimpleBaseVOSchema, { description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    grand_total_with_changes: t.Optional(BigDecimalSchema),
    last_changed: t.Optional(t.Date({ description: '' })),
    last_status_change: t.Optional(t.Date({ description: '' })),
    order_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    order_number: t.Optional(t.String({ example: 'sample order_number', description: '' })),
    order_title: t.Optional(t.String({ example: 'sample order_title', description: '' })),
    payment_reference: t.Optional(
      t.String({ example: 'sample payment_reference', description: '' }),
    ),
    print_order_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
    project: t.Optional(ProjectBaseVOSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    status_comments: t.Optional(t.String({ example: 'sample status_comments', description: '' })),
    supplier_reference: t.Optional(
      t.String({ example: 'sample supplier_reference', description: '' }),
    ),
    supplier_workgroup: t.Optional(WorkgroupBaseVOSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_grand_total_with_changes: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelSimpleVO' },
)

export const OrderWorkgroupLevelListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(OrderWorkgroupLevelSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.OrderWorkgroupLevelListVO' },
)

export const PersonVOSchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    middle_name: t.Optional(t.String({ example: 'sample middle_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.PersonVO' },
)

export const ProductTypeVOSchema = t.Object(
  {
    label: t.Optional(t.String({ example: 'sample label', description: '' })),
    product_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProductTypeVO' },
)

export const ProfileImageVOSchema = t.Object(
  {
    profileImgUrl: t.Optional(t.String({ example: 'sample profileImgUrl', description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProfileImageVO' },
)

export const ProjectCategorySimpleVOSchema = t.Object(
  {
    project_category_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_category_name: t.Optional(
      t.String({ example: 'sample project_category_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectCategorySimpleVO' },
)

export const ProjectCategoryListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ProjectCategorySimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectCategoryListVO' },
)

export const ProjectParentVOSchema = t.Object(
  {
    client_account: t.Optional(t.String({ example: 'sample client_account', description: '' })),
    client_user: t.Optional(t.String({ example: 'sample client_user', description: '' })),
    client_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    created_by: t.Optional(PersonVOSchema),
    project_create_date: t.Optional(t.Date({ description: '' })),
    project_description: t.Optional(
      t.String({ example: 'sample project_description', description: '' }),
    ),
    project_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
    project_number: t.Optional(t.String({ example: 'sample project_number', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectParentVO' },
)

export const ProjectDetailVOSchema = t.Object(
  {
    category: t.Optional(t.String({ example: 'sample category', description: '' })),
    client_account: t.Optional(t.String({ example: 'sample client_account', description: '' })),
    client_user: t.Optional(t.String({ example: 'sample client_user', description: '' })),
    client_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    deactivation_reason: t.Optional(
      t.String({ example: 'sample deactivation_reason', description: '' }),
    ),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_hot: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_spec_update: t.Optional(t.Date({ description: '' })),
    mod_date: t.Optional(t.Date({ description: '' })),
    owner_workgroup: t.Optional(t.String({ example: 'sample owner_workgroup', description: '' })),
    parent_project: t.Optional(ProjectParentVOSchema),
    project_create_date: t.Optional(t.Date({ description: '' })),
    project_description: t.Optional(
      t.String({ example: 'sample project_description', description: '' }),
    ),
    project_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
    project_number: t.Optional(t.String({ example: 'sample project_number', description: '' })),
    project_status: t.Optional(t.String({ example: 'sample project_status', description: '' })),
    team_owners: t.Optional(t.String({ example: 'sample team_owners', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectDetailVO' },
)

export const ProjectExpandVOSchema = t.Object(
  {
    result: t.Optional(ProjectDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectExpandVO' },
)

export const UserFieldsSimpleVOSchema = t.Object(
  {
    is_required: t.Optional(t.Boolean({ example: 'false', description: '' })),
    label: t.Optional(t.String({ example: 'sample label', description: '' })),
    ordinal_number: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    param_name: t.Optional(t.String({ example: 'sample param_name', description: '' })),
    type: t.Optional(t.String({ example: 'sample type', description: '' })),
    user_field_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.UserFieldsSimpleVO' },
)

export const ProjectHomeUserFieldsListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(UserFieldsSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectHomeUserFieldsListVO' },
)

export const ProjectIdListVOSchema = t.Object(
  {
    childProjectIds: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectIdListVO' },
)

export const ProjectSimpleVOSchema = t.Object(
  {
    client_account: t.Optional(t.String({ example: 'sample client_account', description: '' })),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    completion_date: t.Optional(t.Date({ description: '' })),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_hot: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_spec_update: t.Optional(t.Date({ description: '' })),
    project_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
    project_number: t.Optional(t.String({ example: 'sample project_number', description: '' })),
    project_status: t.Optional(t.String({ example: 'sample project_status', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectSimpleVO' },
)

export const ProjectListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ProjectSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectListVO' },
)

export const ProjectPatchPOSchema = t.Object(
  {
    client_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    deactivation_reason_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_hot: t.Optional(t.Boolean({ example: 'false', description: '' })),
    project_category_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_description: t.Optional(
      t.String({ example: 'sample project_description', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
    project_number: t.Optional(t.String({ example: 'sample project_number', description: '' })),
    project_status_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.ProjectPatchPO' },
)

export const ProjectPersistVOSchema = t.Object(
  {
    client_account: t.Optional(t.String({ example: 'sample client_account', description: '' })),
    client_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    deactivation_reason_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_hot: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_paper_direct: t.Optional(t.Boolean({ example: 'false', description: '' })),
    project_category_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_description: t.Optional(
      t.String({ example: 'sample project_description', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
    project_number: t.Optional(t.String({ example: 'sample project_number', description: '' })),
    project_owner_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_status_id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: '1',
      description: '',
    }),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ProjectPersistVO' },
)

export const ProjectStatusSimpleVOSchema = t.Object(
  {
    project_status_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_status_name: t.Optional(
      t.String({ example: 'sample project_status_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusSimpleVO' },
)

export const ProjectStatusListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ProjectStatusSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectStatusListVO' },
)

export const ProjectTimeCardVOSchema = t.Object(
  {
    project_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    project_name: t.Optional(t.String({ example: 'sample project_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectTimeCardVO' },
)

export const ProjectVOSchema = t.Object(
  {
    project_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ProjectVO' },
)

export const PropertyParamSimpleVOSchema = t.Object(
  {
    data_type: t.Optional(t.String({ example: 'sample data_type', description: '' })),
    param_name: t.Optional(t.String({ example: 'sample param_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.PropertyParamSimpleVO' },
)

export const PropertyParamListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(PropertyParamSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.PropertyParamListVO' },
)

export const PropertyPersistVOSchema = t.Object(
  {
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    paper_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.PropertyPersistVO' },
)

export const QuoteBaseVOSchema = t.Object(
  {
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quote_title: t.Optional(t.String({ example: 'sample quote_title', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submit_date: t.Optional(t.Date({ description: '' })),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteBaseVO' },
)

export const QuotePriceSourceVOSchema = t.Unknown()

export const QuotePriceDetailVOSchema = t.Object(
  {
    breakouts: t.Optional(t.Array(BreakoutVOSchema, { description: '' })),
    cost: t.Optional(BigDecimalSchema),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    fixed: t.Optional(BigDecimalSchema),
    is_chosen: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_included: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_quoted: t.Optional(t.Boolean({ example: 'false', description: '' })),
    parent_price_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    price_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity: t.Optional(BigDecimalSchema),
    sell_price: t.Optional(BigDecimalSchema),
    shipping: t.Optional(BigDecimalSchema),
    source: t.Optional(QuotePriceSourceVOSchema),
    supplier: t.Optional(t.String({ example: 'sample supplier', description: '' })),
    tax: t.Optional(BigDecimalSchema),
    total: t.Optional(BigDecimalSchema),
    transactional_cost: t.Optional(BigDecimalSchema),
    transactional_fixed: t.Optional(BigDecimalSchema),
    transactional_sell_price: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    transactional_total: t.Optional(BigDecimalSchema),
    transactional_variable: t.Optional(BigDecimalSchema),
    variable: t.Optional(BigDecimalSchema),
    variable_percent: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuotePriceDetailVO' },
)

export const QuoteItemDetailVOSchema = t.Object(
  {
    chosen_quantity: t.Optional(BigDecimalSchema),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    completion_date: t.Optional(t.Date({ description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    item_prices: t.Optional(t.Array(QuotePriceDetailVOSchema, { description: '' })),
    item_shipping_total: t.Optional(BigDecimalSchema),
    item_tax_total: t.Optional(BigDecimalSchema),
    item_total: t.Optional(BigDecimalSchema),
    reason_for_quote_selection: t.Optional(
      t.String({ example: 'sample reason_for_quote_selection', description: '' }),
    ),
    show_cost_prices_and_markup: t.Optional(t.Boolean({ example: 'false', description: '' })),
    spec: t.Optional(SpecBaseVOSchema),
    transactional_item_shipping_total: t.Optional(BigDecimalSchema),
    transactional_item_tax_total: t.Optional(BigDecimalSchema),
    transactional_item_total: t.Optional(BigDecimalSchema),
    vat_code: t.Optional(t.String({ example: 'sample vat_code', description: '' })),
    vat_rate: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteItemDetailVO' },
)

export const QuoteDetailVOSchema = t.Object(
  {
    client: t.Optional(t.String({ example: 'sample client', description: '' })),
    client_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    creator_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    is_show_supplier_information: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_update_by_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    proposed_order_completion_date: t.Optional(t.Date({ description: '' })),
    quote_expiration_date: t.Optional(t.Date({ description: '' })),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quote_items: t.Optional(t.Array(QuoteItemDetailVOSchema, { description: '' })),
    quote_items_total: t.Optional(BigDecimalSchema),
    quote_title: t.Optional(t.String({ example: 'sample quote_title', description: '' })),
    shipping: t.Optional(BigDecimalSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submit_date: t.Optional(t.Date({ description: '' })),
    tax: t.Optional(BigDecimalSchema),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
    transactional_quote_items_total: t.Optional(BigDecimalSchema),
    transactional_shipping: t.Optional(BigDecimalSchema),
    transactional_tax: t.Optional(BigDecimalSchema),
    vat_code: t.Optional(t.String({ example: 'sample vat_code', description: '' })),
    vat_rate: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteDetailVO' },
)

export const QuoteExpandVOSchema = t.Object(
  {
    result: t.Optional(QuoteDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteExpandVO' },
)

export const RfqBaseVOSchema = t.Object(
  {
    received_date: t.Optional(t.Date({ description: '' })),
    rfq_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfq_title: t.Optional(t.String({ example: 'sample rfq_title', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqBaseVO' },
)

export const QuoteSimpleVOSchema = t.Object(
  {
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quote_title: t.Optional(t.String({ example: 'sample quote_title', description: '' })),
    rfq: t.Optional(RfqBaseVOSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submit_date: t.Optional(t.Date({ description: '' })),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteSimpleVO' },
)

export const QuoteListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(QuoteSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteListVO' },
)

export const QuoteOfWgLevelSimpleVOSchema = t.Object(
  {
    currency: t.Optional(t.String({ example: 'sample currency', description: '' })),
    grand_total: t.Optional(BigDecimalSchema),
    project: t.Optional(ProjectBaseVOSchema),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quote_title: t.Optional(t.String({ example: 'sample quote_title', description: '' })),
    rfq: t.Optional(RfqBaseVOSchema),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submit_date: t.Optional(t.Date({ description: '' })),
    transactional_currency: t.Optional(
      t.String({ example: 'sample transactional_currency', description: '' }),
    ),
    transactional_grand_total: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.QuoteOfWgLevelSimpleVO' },
)

export const QuotePutPersistVOSchema = t.Object(
  {
    action: t.Optional(t.String({ example: 'sample action', description: '' })),
    po_number: t.Optional(t.String({ example: 'sample po_number', description: '' })),
    quote_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    state_change_comments: t.Optional(
      t.String({ example: 'sample state_change_comments', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.QuotePutPersistVO' },
)

export const RfeItemOptionVOSchema = t.Object(
  {
    item_option_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity: t.Optional(BigDecimalSchema),
    quantity_index: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeItemOptionVO' },
)

export const RfeItemSimpleEXTVOSchema = t.Object(
  {
    job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfe_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfe_item_options: t.Optional(t.Array(RfeItemOptionVOSchema, { description: '' })),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleEXTVO' },
)

export const RfeSuEstimateSimpleVOSchema = t.Object(
  {
    supplier_estimates: t.Optional(t.Array(EstimateSimpleVOSchema, { description: '' })),
    workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeSuEstimateSimpleVO' },
)

export const RfeDetailsVOSchema = t.Object(
  {
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    details: t.Optional(t.String({ example: 'sample details', description: '' })),
    estimate_due_date: t.Optional(t.Date({ description: '' })),
    estimators: t.Optional(
      t.Array(t.String({ example: 'sample estimators' }), { description: '' }),
    ),
    itemized_tax_and_shipping: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    proposed_order_completion_date: t.Optional(t.Date({ description: '' })),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    requestor: t.Optional(t.String({ example: 'sample requestor', description: '' })),
    rfe_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfe_items: t.Optional(t.Array(RfeItemSimpleEXTVOSchema, { description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    submitted_date: t.Optional(t.Date({ description: '' })),
    supplier_estimates: t.Optional(t.Array(RfeSuEstimateSimpleVOSchema, { description: '' })),
    title: t.Optional(t.String({ example: 'sample title', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeDetailsVO' },
)

export const RfeExpandVOSchema = t.Object(
  {
    result: t.Optional(RfeDetailsVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeExpandVO' },
)

export const RfeItemSimpleVOSchema = t.Object(
  {
    rfe_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeItemSimpleVO' },
)

export const RfeSimpleVOSchema = t.Object(
  {
    estimate_due_date: t.Optional(t.Date({ description: '' })),
    rfe_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfe_items: t.Optional(t.Array(RfeItemSimpleVOSchema, { description: '' })),
    rfe_title: t.Optional(t.String({ example: 'sample rfe_title', description: '' })),
    supplier_estimates: t.Optional(t.Array(RfeSuEstimateSimpleVOSchema, { description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeSimpleVO' },
)

export const RfeListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(RfeSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfeListVO' },
)

export const RfeSpecPOSchema = t.Object(
  {
    quantity_1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_3: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_4: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_5: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfeSpecPO' },
)

export const RfePOSchema = t.Object(
  {
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    details: t.Optional(t.String({ example: 'sample details', description: '' })),
    estimate_due_date: t.Optional(t.Date({ description: '' })),
    proposed_order_completion_date: t.Optional(t.Date({ description: '' })),
    rfe_number: t.Optional(t.String({ example: 'sample rfe_number', description: '' })),
    rfe_title: t.Optional(t.String({ example: 'sample rfe_title', description: '' })),
    specs: t.Optional(t.Array(RfeSpecPOSchema, { description: '' })),
    supplier_user_ids: t.Optional(
      t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1' }), {
        description: '',
      }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.RfePO' },
)

export const RfqItemBaseVOSchema = t.Object(
  {
    job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfq_item_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec: t.Optional(ErgoSpecSimpleVOSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqItemBaseVO' },
)

export const RfqDetailsVOSchema = t.Object(
  {
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    proposed_completion_date: t.Optional(t.Date({ description: '' })),
    quote_due_date: t.Optional(t.Date({ description: '' })),
    quotes: t.Optional(t.Array(QuoteBaseVOSchema, { description: '' })),
    received_date: t.Optional(t.Date({ description: '' })),
    recipient_name: t.Optional(t.String({ example: 'sample recipient_name', description: '' })),
    requestor_name: t.Optional(t.String({ example: 'sample requestor_name', description: '' })),
    rfq_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfq_items: t.Optional(t.Array(RfqItemBaseVOSchema, { description: '' })),
    rfq_title: t.Optional(t.String({ example: 'sample rfq_title', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqDetailsVO' },
)

export const RfqExpandVOSchema = t.Object(
  {
    result: t.Optional(RfqDetailsVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqExpandVO' },
)

export const RfqSimpleVOSchema = t.Object(
  {
    quotes: t.Optional(t.Array(QuoteBaseVOSchema, { description: '' })),
    received_date: t.Optional(t.Date({ description: '' })),
    rfq_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    rfq_title: t.Optional(t.String({ example: 'sample rfq_title', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqSimpleVO' },
)

export const RfqListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(RfqSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqListVO' },
)

export const RfqVOSchema = t.Object(
  {
    rfq_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RfqVO' },
)

export const RoleSimpleVOSchema = t.Object(
  {
    role_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    role_name: t.Optional(t.String({ example: 'sample role_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RoleSimpleVO' },
)

export const RoleListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(RoleSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.RoleListVO' },
)

export const ShipmentRequestBaseVOSchema = t.Object(
  {
    city: t.Optional(t.String({ example: 'sample city', description: '' })),
    company_name: t.Optional(t.String({ example: 'sample company_name', description: '' })),
    country: t.Optional(t.String({ example: 'sample country', description: '' })),
    country_code: t.Optional(t.String({ example: 'sample country_code', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    description_or_title: t.Optional(
      t.String({ example: 'sample description_or_title', description: '' }),
    ),
    due_date: t.Optional(t.Date({ description: '' })),
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    is_use_spec_packaging: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    line_1: t.Optional(t.String({ example: 'sample line_1', description: '' })),
    line_2: t.Optional(t.String({ example: 'sample line_2', description: '' })),
    line_3: t.Optional(t.String({ example: 'sample line_3', description: '' })),
    location_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    middle_name: t.Optional(t.String({ example: 'sample middle_name', description: '' })),
    postal: t.Optional(t.String({ example: 'sample postal', description: '' })),
    proof_type: t.Optional(t.String({ example: 'sample proof_type', description: '' })),
    qty_received: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_requested: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_shipped: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    received_comments: t.Optional(
      t.String({ example: 'sample received_comments', description: '' }),
    ),
    received_date: t.Optional(t.Date({ description: '' })),
    requested_shipping_carrier: t.Optional(
      t.String({ example: 'sample requested_shipping_carrier', description: '' }),
    ),
    requested_shipping_method: t.Optional(
      t.String({ example: 'sample requested_shipping_method', description: '' }),
    ),
    shipped_comments: t.Optional(t.String({ example: 'sample shipped_comments', description: '' })),
    shipped_date: t.Optional(t.Date({ description: '' })),
    shipped_in_units: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipped_in_uofm: t.Optional(t.String({ example: 'sample shipped_in_uofm', description: '' })),
    shipped_shipping_carrier: t.Optional(
      t.String({ example: 'sample shipped_shipping_carrier', description: '' }),
    ),
    shipped_shipping_method: t.Optional(
      t.String({ example: 'sample shipped_shipping_method', description: '' }),
    ),
    shipping_cost: t.Optional(BigDecimalSchema),
    shipping_instruction: t.Optional(
      t.String({ example: 'sample shipping_instruction', description: '' }),
    ),
    state: t.Optional(t.String({ example: 'sample state', description: '' })),
    tax: t.Optional(BigDecimalSchema),
    tracking_number: t.Optional(t.String({ example: 'sample tracking_number', description: '' })),
    type: t.Optional(t.String({ example: 'sample type', description: '' })),
    weight: t.Optional(BigDecimalSchema),
    weight_uofm: t.Optional(t.String({ example: 'sample weight_uofm', description: '' })),
    work_phone_number: t.Optional(
      t.String({ example: 'sample work_phone_number', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentRequestBaseVO' },
)

export const ShipmentDetailVOSchema = t.Object(
  {
    locations: t.Optional(t.Array(ShipmentRequestBaseVOSchema, { description: '' })),
    locations_count: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_received: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_requested: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_shipped: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    received_date: t.Optional(t.Date({ description: '' })),
    shipment_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipment_status: t.Optional(t.String({ example: 'sample shipment_status', description: '' })),
    shipped_date: t.Optional(t.Date({ description: '' })),
    spec: t.Optional(SpecBaseVOSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentDetailVO' },
)

export const ShipmentExpandVOSchema = t.Object(
  {
    result: t.Optional(ShipmentDetailVOSchema),
    resut: t.Optional(ShipmentDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentExpandVO' },
)

export const ShipmentSimpleVOSchema = t.Object(
  {
    locations_count: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_received: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_requested: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_shipped: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    received_date: t.Optional(t.Date({ description: '' })),
    shipment_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipment_status: t.Optional(t.String({ example: 'sample shipment_status', description: '' })),
    shipped_date: t.Optional(t.Date({ description: '' })),
    spec: t.Optional(SpecBaseVOSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentSimpleVO' },
)

export const ShipmentListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(ShipmentSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentListVO' },
)

export const ShipmentLocationPersistVOSchema = t.Object(
  {
    due_date: t.Optional(t.Date({ description: '' })),
    qty_received: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_requested: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    qty_shipped: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    received_date: t.Optional(t.Date({ description: '' })),
    shipped_date: t.Optional(t.Date({ description: '' })),
    shipping_cost: t.Optional(BigDecimalSchema),
    type: t.Optional(t.String({ example: 'sample type', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPersistVO' },
)

export const ShipmentLocationPostPersistVOSchema = t.Object(
  {
    address_line1: t.Optional(t.String({ example: 'sample address_line1', description: '' })),
    address_line2: t.Optional(t.String({ example: 'sample address_line2', description: '' })),
    address_line3: t.Optional(t.String({ example: 'sample address_line3', description: '' })),
    batch_label: t.Optional(t.String({ example: 'sample batch_label', description: '' })),
    city: t.Optional(t.String({ example: 'sample city', description: '' })),
    company_name: t.Optional(t.String({ example: 'sample company_name', description: '' })),
    country_iso_code: t.Optional(t.String({ example: 'sample country_iso_code', description: '' })),
    delivery_date: t.Optional(t.Date({ description: '' })),
    description_or_title: t.Optional(
      t.String({ example: 'sample description_or_title', description: '' }),
    ),
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    inner_carton_label: t.Optional(
      t.String({ example: 'sample inner_carton_label', description: '' }),
    ),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    middle_name: t.Optional(t.String({ example: 'sample middle_name', description: '' })),
    outer_carton_label: t.Optional(
      t.String({ example: 'sample outer_carton_label', description: '' }),
    ),
    pallet_lablel: t.Optional(t.String({ example: 'sample pallet_lablel', description: '' })),
    poof_type: t.Optional(t.String({ example: 'sample poof_type', description: '' })),
    postal_code: t.Optional(t.String({ example: 'sample postal_code', description: '' })),
    request_type: t.Optional(t.String({ example: 'sample request_type', description: '' })),
    requested_quantity: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipment_custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    shipment_request_custom_fields: t.Optional(
      t.Array(CustomFieldPersistVOSchema, { description: '' }),
    ),
    shipping_carrier: t.Optional(t.String({ example: 'sample shipping_carrier', description: '' })),
    shipping_instruction: t.Optional(
      t.String({ example: 'sample shipping_instruction', description: '' }),
    ),
    shpping_method: t.Optional(t.String({ example: 'sample shpping_method', description: '' })),
    spec_ids: t.Optional(t.String({ example: 'sample spec_ids', description: '' })),
    state: t.Optional(t.String({ example: 'sample state', description: '' })),
    work_phone_number: t.Optional(
      t.String({ example: 'sample work_phone_number', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.ShipmentLocationPostPersistVO' },
)

export const ShipmentLocationsPOSTVOSchema = t.Object(
  {
    location_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    shipment_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTVO' },
)

export const ShipmentLocationsPOSTResultVOSchema = t.Object(
  {
    results: t.Optional(t.Array(ShipmentLocationsPOSTVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ShipmentLocationsPOSTResultVO' },
)

export const SpecHTTPStatusVOSchema = t.Object(
  {
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecHTTPStatusVO' },
)

export const UofmSimpleVOSchema = t.Object(
  {
    is_default: t.Optional(t.Boolean({ example: 'false', description: '' })),
    uofm_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    uofm_name: t.Optional(t.String({ example: 'sample uofm_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.UofmSimpleVO' },
)

export const SpecSimpleVOSchema = t.Recursive((Self) =>
  t.Object(
    {
      client_status: t.Optional(t.String({ example: 'sample client_status', description: '' })),
      create_date: t.Optional(t.Date({ description: '' })),
      created_by: t.Optional(PersonVOSchema),
      job_id: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
      ),
      last_updated: t.Optional(t.Date({ description: '' })),
      reference_number: t.Optional(
        t.String({ example: 'sample reference_number', description: '' }),
      ),
      spec_id: t.Optional(
        t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
      ),
      spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
      spec_options_complete: t.Optional(t.Array(Self, { description: '' })),
      supplier_status: t.Optional(t.String({ example: 'sample supplier_status', description: '' })),
      uofms: t.Optional(t.Array(UofmSimpleVOSchema, { description: '' })),
      user_state: t.Optional(t.String({ example: 'sample user_state', description: '' })),
    },
    { description: 'Java type: com.noosh.nooshapi.vo.SpecSimpleVO' },
  ),
)

export const SpecListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(SpecSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecListVO' },
)

export const SpecVersionPersistVOSchema = t.Object(
  {
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    qty: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecVersionPersistVO' },
)

export const SpecPersistVOSchema = t.Object(
  {
    jsonBody: t.Optional(t.Boolean({ example: 'false', description: '' })),
    product_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_3: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_4: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_5: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    sku: t.Optional(t.String({ example: 'sample sku', description: '' })),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    spec_template_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    versions: t.Optional(t.Array(SpecVersionPersistVOSchema, { description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecPersistVO' },
)

export const SpecSimplestVOSchema = t.Object(
  {
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecSimplestVO' },
)

export const SpecTypeVOSchema = t.Object(
  {
    spec_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_type_name: t.Optional(t.String({ example: 'sample spec_type_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecTypeVO' },
)

export const SpecTemplateDetailVOSchema = t.Object(
  {
    created_by: t.Optional(PersonVOSchema),
    created_date: t.Optional(t.Date({ description: '' })),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_externally_published: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_locked: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_date: t.Optional(t.Date({ description: '' })),
    product_type: t.Optional(t.String({ example: 'sample product_type', description: '' })),
    product_type_info: t.Optional(ProductTypeVOSchema),
    spec_template_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_template_name: t.Optional(
      t.String({ example: 'sample spec_template_name', description: '' }),
    ),
    spec_type: t.Optional(SpecTypeVOSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateDetailVO' },
)

export const SpecTemplateExpandVOSchema = t.Object(
  {
    result: t.Optional(SpecTemplateDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateExpandVO' },
)

export const SpecTemplateSimpleVOSchema = t.Object(
  {
    created_by: t.Optional(PersonVOSchema),
    created_date: t.Optional(t.Date({ description: '' })),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_externally_published: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_locked: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_date: t.Optional(t.Date({ description: '' })),
    spec_template_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_template_name: t.Optional(
      t.String({ example: 'sample spec_template_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateSimpleVO' },
)

export const SpecTemplateListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(SpecTemplateSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecTemplateListVO' },
)

export const SpecTypeFieldsVOSchema = t.Unknown()

export const SpecTypeFieldsListVOSchema = t.Object(
  {
    result: t.Optional(SpecTypeFieldsVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.SpecTypeFieldsListVO' },
)

export const SpecTypePersistVOSchema = t.Object(
  {
    prdType_labels: t.Optional(
      t.Array(t.String({ example: 'sample prdType_labels' }), { description: '' }),
    ),
    spec_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.SpecTypePersistVO' },
)

export const SpecUpdatePersistVOSchema = t.Object(
  {
    inks_and_paper: t.Optional(t.Array(PropertyPersistVOSchema, { description: '' })),
    product_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_3: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_4: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_5: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    sku: t.Optional(t.String({ example: 'sample sku', description: '' })),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecUpdatePersistVO' },
)

export const SpecVOSchema = t.Object(
  {
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SpecVO' },
)

export const SupplierWorkgroupBasicVOSchema = t.Object(
  {
    bu_supplier_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    bu_supplier_workgroup_name: t.Optional(
      t.String({ example: 'sample bu_supplier_workgroup_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupBasicVO' },
)

export const SupplierWorkgroupDetailVOSchema = t.Object(
  {
    additional_workgroups_contain_same_supplier: t.Optional(
      t.Array(SupplierWorkgroupBasicVOSchema, { description: '' }),
    ),
    bu_supplier_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    bu_supplier_workgroup_name: t.Optional(
      t.String({ example: 'sample bu_supplier_workgroup_name', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_name: t.Optional(
      t.String({ example: 'sample client_workgroup_name', description: '' }),
    ),
    is_approved: t.Optional(t.Boolean({ example: 'false', description: '' })),
    supplier_code: t.Optional(t.String({ example: 'sample supplier_code', description: '' })),
    supplier_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    supplier_workgroup_name: t.Optional(
      t.String({ example: 'sample supplier_workgroup_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupDetailVO' },
)

export const SupplierWorkgroupExpandVOSchema = t.Object(
  {
    result: t.Optional(SupplierWorkgroupDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupExpandVO' },
)

export const SupplierWorkgroupSimpleVOSchema = t.Object(
  {
    bu_supplier_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    bu_supplier_workgroup_name: t.Optional(
      t.String({ example: 'sample bu_supplier_workgroup_name', description: '' }),
    ),
    client_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    client_workgroup_name: t.Optional(
      t.String({ example: 'sample client_workgroup_name', description: '' }),
    ),
    is_approved: t.Optional(t.Boolean({ example: 'false', description: '' })),
    supplier_code: t.Optional(t.String({ example: 'sample supplier_code', description: '' })),
    supplier_workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    supplier_workgroup_name: t.Optional(
      t.String({ example: 'sample supplier_workgroup_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupSimpleVO' },
)

export const SupplierWorkgroupListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(SupplierWorkgroupSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.SupplierWorkgroupListVO' },
)

export const TaskCreatedVOSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.ne.TaskCreatedVO' },
)

export const TaskDetailVOSchema = t.Object(
  {
    actual_duration: t.Optional(BigDecimalSchema),
    actual_end: t.Optional(t.Date({ description: '' })),
    actual_hours: t.Optional(BigDecimalSchema),
    actual_start: t.Optional(t.Date({ description: '' })),
    assign_to: t.Optional(PersonVOSchema),
    baseline_duration: t.Optional(BigDecimalSchema),
    baseline_end_date: t.Optional(t.Date({ description: '' })),
    baseline_start_date: t.Optional(t.Date({ description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    create_date: t.Optional(t.Date({ description: '' })),
    creator_workgroup_name: t.Optional(
      t.String({ example: 'sample creator_workgroup_name', description: '' }),
    ),
    current_duration: t.Optional(BigDecimalSchema),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    is_milestone: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_by: t.Optional(PersonVOSchema),
    mod_date: t.Optional(t.Date({ description: '' })),
    percent_complete: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    plan_duration: t.Optional(BigDecimalSchema),
    plan_end: t.Optional(t.Date({ description: '' })),
    plan_start: t.Optional(t.Date({ description: '' })),
    priority: t.Optional(t.String({ example: 'sample priority', description: '' })),
    requested_by: t.Optional(PersonVOSchema),
    schedule_code: t.Optional(t.String({ example: 'sample schedule_code', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_name: t.Optional(t.String({ example: 'sample task_name', description: '' })),
    task_type: t.Optional(t.String({ example: 'sample task_type', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskDetailVO' },
)

export const TaskDetailWorkgroupLevelVOSchema = t.Object(
  {
    actual_duration: t.Optional(BigDecimalSchema),
    actual_end: t.Optional(t.Date({ description: '' })),
    actual_hours: t.Optional(BigDecimalSchema),
    actual_start: t.Optional(t.Date({ description: '' })),
    assign_to: t.Optional(PersonVOSchema),
    baseline_duration: t.Optional(BigDecimalSchema),
    baseline_end_date: t.Optional(t.Date({ description: '' })),
    baseline_start_date: t.Optional(t.Date({ description: '' })),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    create_date: t.Optional(t.Date({ description: '' })),
    creator_workgroup_name: t.Optional(
      t.String({ example: 'sample creator_workgroup_name', description: '' }),
    ),
    current_duration: t.Optional(BigDecimalSchema),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    is_milestone: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_by: t.Optional(PersonVOSchema),
    mod_date: t.Optional(t.Date({ description: '' })),
    percent_complete: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    plan_duration: t.Optional(BigDecimalSchema),
    plan_end: t.Optional(t.Date({ description: '' })),
    plan_start: t.Optional(t.Date({ description: '' })),
    priority: t.Optional(t.String({ example: 'sample priority', description: '' })),
    project: t.Optional(ProjectBaseVOSchema),
    requested_by: t.Optional(PersonVOSchema),
    schedule_code: t.Optional(t.String({ example: 'sample schedule_code', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_name: t.Optional(t.String({ example: 'sample task_name', description: '' })),
    task_type: t.Optional(t.String({ example: 'sample task_type', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskDetailWorkgroupLevelVO' },
)

export const TaskExpandVOSchema = t.Object(
  {
    result: t.Optional(TaskDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskExpandVO' },
)

export const TaskExpandWorkgroupLevelVOSchema = t.Object(
  {
    result: t.Optional(TaskDetailWorkgroupLevelVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskExpandWorkgroupLevelVO' },
)

export const TaskSimpleVOSchema = t.Object(
  {
    actual_end: t.Optional(t.Date({ description: '' })),
    actual_hours: t.Optional(BigDecimalSchema),
    actual_start: t.Optional(t.Date({ description: '' })),
    assign_to: t.Optional(PersonVOSchema),
    baseline_duration: t.Optional(BigDecimalSchema),
    baseline_end_date: t.Optional(t.Date({ description: '' })),
    baseline_start_date: t.Optional(t.Date({ description: '' })),
    current_duration: t.Optional(BigDecimalSchema),
    is_milestone: t.Optional(t.Boolean({ example: 'false', description: '' })),
    mod_date: t.Optional(t.Date({ description: '' })),
    plan_end: t.Optional(t.Date({ description: '' })),
    plan_start: t.Optional(t.Date({ description: '' })),
    priority: t.Optional(t.String({ example: 'sample priority', description: '' })),
    schedule_code: t.Optional(t.String({ example: 'sample schedule_code', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_name: t.Optional(t.String({ example: 'sample task_name', description: '' })),
    task_type: t.Optional(t.String({ example: 'sample task_type', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskSimpleVO' },
)

export const TaskListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TaskSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskListVO' },
)

export const TaskPersistVOSchema = t.Object(
  {
    actual_duration: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    actual_duration_hour: t.Optional(
      t.Number({ format: 'double', example: '1.1', description: '' }),
    ),
    actual_end_date: t.Optional(t.Date({ description: '' })),
    actual_start_date: t.Optional(t.Date({ description: '' })),
    assign_to_user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    comments: t.Optional(t.String({ example: 'sample comments', description: '' })),
    contributors: t.Optional(t.String({ example: 'sample contributors', description: '' })),
    custom_status_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    name: t.Optional(t.String({ example: 'sample name', description: '' })),
    percentage_complete: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    priority: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    revised_duration: t.Optional(t.Number({ format: 'double', example: '1.1', description: '' })),
    revised_duration_hour: t.Optional(
      t.Number({ format: 'double', example: '1.1', description: '' }),
    ),
    revised_end_date: t.Optional(t.Date({ description: '' })),
    revised_start_date: t.Optional(t.Date({ description: '' })),
    status_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.TaskPersistVO' },
)

export const TaskPriorityVOSchema = t.Object(
  {
    task_priority_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_priority_name: t.Optional(
      t.String({ example: 'sample task_priority_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityVO' },
)

export const TaskPriorityListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TaskPriorityVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskPriorityListVO' },
)

export const TaskStatusVOSchema = t.Object(
  {
    task_status_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_status_name: t.Optional(t.String({ example: 'sample task_status_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskStatusVO' },
)

export const TaskStatusListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TaskStatusVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskStatusListVO' },
)

export const TaskTimeCardVOSchema = t.Object(
  {
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_name: t.Optional(t.String({ example: 'sample task_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskTimeCardVO' },
)

export const TaskTypeSimpleVOSchema = t.Object(
  {
    task_type: t.Optional(t.String({ example: 'sample task_type', description: '' })),
    task_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskTypeSimpleVO' },
)

export const TaskTypeListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TaskTypeSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskTypeListVO' },
)

export const TaskWorkgroupLevelSimpleVOSchema = t.Object(
  {
    actual_end: t.Optional(t.Date({ description: '' })),
    actual_hours: t.Optional(BigDecimalSchema),
    actual_start: t.Optional(t.Date({ description: '' })),
    assign_to: t.Optional(PersonVOSchema),
    baseline_duration: t.Optional(BigDecimalSchema),
    baseline_end_date: t.Optional(t.Date({ description: '' })),
    baseline_start_date: t.Optional(t.Date({ description: '' })),
    current_duration: t.Optional(BigDecimalSchema),
    is_milestone: t.Optional(t.Boolean({ example: 'false', description: '' })),
    mod_date: t.Optional(t.Date({ description: '' })),
    plan_end: t.Optional(t.Date({ description: '' })),
    plan_start: t.Optional(t.Date({ description: '' })),
    priority: t.Optional(t.String({ example: 'sample priority', description: '' })),
    project: t.Optional(ProjectBaseVOSchema),
    schedule_code: t.Optional(t.String({ example: 'sample schedule_code', description: '' })),
    status: t.Optional(t.String({ example: 'sample status', description: '' })),
    task_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    task_name: t.Optional(t.String({ example: 'sample task_name', description: '' })),
    task_type: t.Optional(t.String({ example: 'sample task_type', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelSimpleVO' },
)

export const TaskWorkgroupLevelListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TaskWorkgroupLevelSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TaskWorkgroupLevelListVO' },
)

export const TeamMemberBaseInfVOSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
    teammember_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamMemberBaseInfVO' },
)

export const TeamMemberSimpleVOSchema = t.Object(
  {
    company_name: t.Optional(t.String({ example: 'sample company_name', description: '' })),
    name: t.Optional(t.String({ example: 'sample name', description: '' })),
    phone: t.Optional(t.String({ example: 'sample phone', description: '' })),
    role: t.Optional(t.String({ example: 'sample role', description: '' })),
    teammember_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamMemberSimpleVO' },
)

export const TeamMemberListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TeamMemberSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamMemberListVO' },
)

export const TeamMemberPOSchema = t.Object(
  {
    role_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    team_template_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.TeamMemberPO' },
)

export const UserPersonVOSchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    middle_name: t.Optional(t.String({ example: 'sample middle_name', description: '' })),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.UserPersonVO' },
)

export const TeamTemplateItemVOSchema = t.Object(
  { role: t.Optional(RoleSimpleVOSchema), user: t.Optional(UserPersonVOSchema) },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateItemVO' },
)

export const TeamTemplateDetailVOSchema = t.Object(
  {
    team_teample_item: t.Optional(t.Array(TeamTemplateItemVOSchema, { description: '' })),
    team_template_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    team_template_name: t.Optional(
      t.String({ example: 'sample team_template_name', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateDetailVO' },
)

export const TeamTemplateExpandVOSchema = t.Object(
  {
    results: t.Optional(TeamTemplateDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateExpandVO' },
)

export const TeamTemplateListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TeamTemplateSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TeamTemplateListVO' },
)

export const TimeCardLineVOSchema = t.Object(
  {
    activity_name: t.Optional(t.String({ example: 'sample activity_name', description: '' })),
    day1_hours_spent: t.Optional(BigDecimalSchema),
    day2_hours_spent: t.Optional(BigDecimalSchema),
    day3_hours_spent: t.Optional(BigDecimalSchema),
    day4_hours_spent: t.Optional(BigDecimalSchema),
    day5_hours_spent: t.Optional(BigDecimalSchema),
    day6_hours_spent: t.Optional(BigDecimalSchema),
    day7_hours_spent: t.Optional(BigDecimalSchema),
    project: t.Optional(ProjectTimeCardVOSchema),
    task: t.Optional(TaskTimeCardVOSchema),
    time_card_line_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    total_hours_spent: t.Optional(BigDecimalSchema),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TimeCardLineVO' },
)

export const TimeCardDetailVOSchema = t.Object(
  {
    billable_hours: t.Optional(BigDecimalSchema),
    is_submit: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_date: t.Optional(t.Date({ description: '' })),
    no_of_workdays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    nonbillable_hours: t.Optional(BigDecimalSchema),
    submit_date: t.Optional(t.Date({ description: '' })),
    time_card_line: t.Optional(t.Array(TimeCardLineVOSchema, { description: '' })),
    timecard_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    total_hours: t.Optional(BigDecimalSchema),
    week_beginning: t.Optional(t.Date({ description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TimeCardDetailVO' },
)

export const TimeCardSimpleVOSchema = t.Object(
  {
    is_submit: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_date: t.Optional(t.Date({ description: '' })),
    no_of_workdays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    submit_date: t.Optional(t.Date({ description: '' })),
    timecard_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    total_hours: t.Optional(BigDecimalSchema),
    week_beginning: t.Optional(t.Date({ description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TimeCardSimpleVO' },
)

export const TimeCardListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(TimeCardSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TimeCardListVO' },
)

export const TimeCardReceivedDetailVOSchema = t.Object(
  {
    billable_hours: t.Optional(BigDecimalSchema),
    is_submit: t.Optional(t.Boolean({ example: 'false', description: '' })),
    last_updated_date: t.Optional(t.Date({ description: '' })),
    no_of_workdays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    nonbillable_hours: t.Optional(BigDecimalSchema),
    owner: t.Optional(PersonVOSchema),
    submit_date: t.Optional(t.Date({ description: '' })),
    time_card_line: t.Optional(t.Array(TimeCardLineVOSchema, { description: '' })),
    timecard_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    total_hours: t.Optional(BigDecimalSchema),
    week_beginning: t.Optional(t.Date({ description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.TimeCardReceivedDetailVO' },
)

export const UserDetailsVOSchema = t.Object(
  {
    address: t.Optional(MapSchema),
    company_name: t.Optional(t.String({ example: 'sample company_name', description: '' })),
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    fax_number: t.Optional(t.String({ example: 'sample fax_number', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    locale: t.Optional(t.String({ example: 'sample locale', description: '' })),
    middle_name: t.Optional(t.String({ example: 'sample middle_name', description: '' })),
    organization: t.Optional(t.String({ example: 'sample organization', description: '' })),
    phone_number: t.Optional(t.String({ example: 'sample phone_number', description: '' })),
    time_zone: t.Optional(t.String({ example: 'sample time_zone', description: '' })),
    title: t.Optional(t.String({ example: 'sample title', description: '' })),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.UserDetailsVO' },
)

export const UserDetailsExpandVOSchema = t.Object(
  {
    result: t.Optional(UserDetailsVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.UserDetailsExpandVO' },
)

export const V1x1SpecPamAndAttPOSchema = t.Object(
  {
    attribute_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    attribute_value: t.Optional(ObjectSchema),
    label: t.Optional(t.String({ example: 'sample label', description: '' })),
    param_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    param_name: t.Optional(t.String({ example: 'sample param_name', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1SpecPamAndAttPO' },
)

export const V1x1ProperyPOSchema = t.Object(
  {
    property_attributes: t.Optional(t.Array(V1x1SpecPamAndAttPOSchema, { description: '' })),
    property_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    property_name: t.Optional(t.String({ example: 'sample property_name', description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1x1ProperyPO' },
)

export const V1X1SpecUpdatingPOSchema = t.Object(
  {
    first_level_custom_fields: t.Optional(V1x1ProperyPOSchema),
    header_custom_fields: t.Optional(V1x1ProperyPOSchema),
    product_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_3: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_4: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_5: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    second_level_custom_fields: t.Optional(t.Array(V1x1ProperyPOSchema, { description: '' })),
    sku: t.Optional(t.String({ example: 'sample sku', description: '' })),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    spec_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    versions: t.Optional(t.Array(SpecVersionPersistVOSchema, { description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.po.v1x1.V1X1SpecUpdatingPO' },
)

export const V1x1InvitedTeamMemberVOSchema = t.Object(
  {
    role: t.Optional(RoleSimpleVOSchema),
    team_member_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    user: t.Optional(UserPersonVOSchema),
    was_invited_before: t.Optional(t.Boolean({ example: 'false', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberVO' },
)

export const V1x1InvitedTeamMemberResultsVOSchema = t.Object(
  {
    results: t.Optional(t.Array(V1x1InvitedTeamMemberVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1InvitedTeamMemberResultsVO' },
)

export const V1x1SpecPamAndAttVOSchema = t.Object(
  {
    attribute_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    attribute_value: t.Optional(ObjectSchema),
    label: t.Optional(t.String({ example: 'sample label', description: '' })),
    param_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    param_name: t.Optional(t.String({ example: 'sample param_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecPamAndAttVO' },
)

export const V1x1ProperyVOSchema = t.Object(
  {
    property_attributes: t.Optional(t.Array(V1x1SpecPamAndAttVOSchema, { description: '' })),
    property_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    property_name: t.Optional(t.String({ example: 'sample property_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1ProperyVO' },
)

export const V1x1SpecDetailVOSchema = t.Object(
  {
    client_status: t.Optional(t.String({ example: 'sample client_status', description: '' })),
    create_date: t.Optional(t.Date({ description: '' })),
    created_by: t.Optional(PersonVOSchema),
    first_level_custom_fields: t.Optional(V1x1ProperyVOSchema),
    header_custom_fields: t.Optional(V1x1ProperyVOSchema),
    job_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    last_updated: t.Optional(t.Date({ description: '' })),
    product_type: t.Optional(t.String({ example: 'sample product_type', description: '' })),
    product_type_info: t.Optional(ProductTypeVOSchema),
    quantity_1: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_2: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_3: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_4: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    quantity_5: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    reference_number: t.Optional(t.String({ example: 'sample reference_number', description: '' })),
    second_level_custom_fields: t.Optional(t.Array(V1x1ProperyVOSchema, { description: '' })),
    sku: t.Optional(t.String({ example: 'sample sku', description: '' })),
    spec_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    spec_name: t.Optional(t.String({ example: 'sample spec_name', description: '' })),
    spec_options: t.Optional(t.Array(SpecSimplestVOSchema, { description: '' })),
    spec_options_complete: t.Optional(t.Array(SpecSimpleVOSchema, { description: '' })),
    spec_original: t.Optional(SpecSimplestVOSchema),
    spec_type: t.Optional(SpecTypeVOSchema),
    supplier_status: t.Optional(t.String({ example: 'sample supplier_status', description: '' })),
    uofms: t.Optional(t.Array(UofmSimpleVOSchema, { description: '' })),
    user_state: t.Optional(t.String({ example: 'sample user_state', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecDetailVO' },
)

export const V1x1SpecExpandVOSchema = t.Object(
  {
    result: t.Optional(V1x1SpecDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.v1x1.V1x1SpecExpandVO' },
)

export const WgSpecPrdTypeRegPersistVOSchema = t.Object(
  {
    enableDifferentiatePrdTypePreference: t.Optional(
      t.Boolean({ example: 'false', description: '' }),
    ),
    spec_prdType_list: t.Optional(t.Array(SpecTypePersistVOSchema, { description: '' })),
  },
  { description: 'Java type: com.noosh.domain.nooshapi.persist.vo.WgSpecPrdTypeRegPersistVO' },
)

export const WgTaskStatusVOSchema = t.Object(
  {
    description: t.Optional(t.String({ example: 'sample description', description: '' })),
    is_active: t.Optional(t.Boolean({ example: 'false', description: '' })),
    is_default: t.Optional(t.Boolean({ example: 'false', description: '' })),
    task_status_name: t.Optional(t.String({ example: 'sample task_status_name', description: '' })),
    tasks_status_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusVO' },
)

export const WgTaskStatusListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(WgTaskStatusVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WgTaskStatusListVO' },
)

export const WorkgroupAttributeVOSchema = t.Object(
  {
    is_checked: t.Optional(t.Boolean({ example: 'false', description: '' })),
    label: t.Optional(t.String({ example: 'sample label', description: '' })),
    product_type_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeVO' },
)

export const WorkgroupAttributeListVOSchema = t.Object(
  {
    result: t.Optional(t.Array(WorkgroupAttributeVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupAttributeListVO' },
)

export const WorkgroupDetailVOSchema = t.Object(
  {
    address_line1: t.Optional(t.String({ example: 'sample address_line1', description: '' })),
    address_line2: t.Optional(t.String({ example: 'sample address_line2', description: '' })),
    address_line3: t.Optional(t.String({ example: 'sample address_line3', description: '' })),
    city: t.Optional(t.String({ example: 'sample city', description: '' })),
    country: t.Optional(t.String({ example: 'sample country', description: '' })),
    country_code: t.Optional(t.String({ example: 'sample country_code', description: '' })),
    custom_fields: t.Optional(t.Array(PropertyPaAndAttVOSchema, { description: '' })),
    default_currency: t.Optional(t.String({ example: 'sample default_currency', description: '' })),
    portal: t.Optional(t.String({ example: 'sample portal', description: '' })),
    postal: t.Optional(t.String({ example: 'sample postal', description: '' })),
    state: t.Optional(t.String({ example: 'sample state', description: '' })),
    workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupDetailVO' },
)

export const WorkgroupExpandVOSchema = t.Object(
  {
    result: t.Optional(WorkgroupDetailVOSchema),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupExpandVO' },
)

export const WorkgroupHTTPStatusVOSchema = t.Object(
  {
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
    workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupHTTPStatusVO' },
)

export const WorkgroupSimpleVOSchema = t.Object(
  {
    is_default: t.Optional(t.Boolean({ example: 'false', description: '' })),
    parent_workgroup: t.Optional(WorkgroupBaseVOSchema),
    workgroup_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupSimpleVO' },
)

export const WorkgroupListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(WorkgroupSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupListVO' },
)

export const WorkgroupMembersSimpleVOSchema = t.Object(
  {
    email: t.Optional(t.String({ example: 'sample email', description: '' })),
    first_name: t.Optional(t.String({ example: 'sample first_name', description: '' })),
    last_name: t.Optional(t.String({ example: 'sample last_name', description: '' })),
    user_id: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersSimpleVO' },
)

export const WorkgroupMembersListVOSchema = t.Object(
  {
    results: t.Optional(t.Array(WorkgroupMembersSimpleVOSchema, { description: '' })),
    status_code: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: '1',
        description: '',
      }),
    ),
    status_reason: t.Optional(t.String({ example: 'sample status_reason', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupMembersListVO' },
)

export const WorkgroupUpdPersistVOSchema = t.Object(
  {
    address_line1: t.Optional(t.String({ example: 'sample address_line1', description: '' })),
    address_line2: t.Optional(t.String({ example: 'sample address_line2', description: '' })),
    address_line3: t.Optional(t.String({ example: 'sample address_line3', description: '' })),
    city: t.Optional(t.String({ example: 'sample city', description: '' })),
    country: t.Optional(t.String({ example: 'sample country', description: '' })),
    custom_fields: t.Optional(t.Array(CustomFieldPersistVOSchema, { description: '' })),
    decimal_places: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: '1', description: '' }),
    ),
    postal: t.Optional(t.String({ example: 'sample postal', description: '' })),
    state: t.Optional(t.String({ example: 'sample state', description: '' })),
    workgroup_name: t.Optional(t.String({ example: 'sample workgroup_name', description: '' })),
  },
  { description: 'Java type: com.noosh.nooshapi.vo.WorkgroupUpdPersistVO' },
)
