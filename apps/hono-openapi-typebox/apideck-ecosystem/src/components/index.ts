import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const CTASettingsSchema = Type.Object(
  {
    background_color: Type.Optional(Type.String()),
    button_background_color: Type.Optional(Type.String()),
    button_color: Type.Optional(Type.String()),
    button_label: Type.Optional(Type.String()),
    button_link: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'CTASettings', additionalProperties: false },
)

export type CTASettings = Static<typeof CTASettingsSchema>

export const CardSettingsSchema = Type.Object(
  {
    background_color: Type.Optional(Type.String()),
    border_color: Type.Optional(Type.String()),
    border_radius: Type.Optional(Type.String()),
    border_size: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    columns: Type.Optional(Type.Integer()),
    description_lines: Type.Optional(Type.Integer()),
    icon_border_radius: Type.Optional(Type.String()),
    icon_shadow_enabled: Type.Optional(Type.Boolean()),
    icon_size: Type.Optional(Type.Integer()),
    shadow_enabled: Type.Optional(Type.Boolean()),
    show_action: Type.Optional(Type.Boolean()),
    show_badges: Type.Optional(Type.Boolean()),
    show_category: Type.Optional(Type.Boolean()),
    show_description: Type.Optional(Type.Boolean()),
    style: Type.Optional(Type.String()),
  },
  { ref: 'CardSettings', additionalProperties: false },
)

export type CardSettings = Static<typeof CardSettingsSchema>

export const LogoSchema = Type.Object(
  {
    content_type: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([Type.Literal('LOGO'), Type.Literal('BANNER'), Type.Literal('SCREENSHOT')]),
    ),
    url: Type.String(),
  },
  { ref: 'Logo', additionalProperties: false },
)

export type Logo = Static<typeof LogoSchema>

export const TranslationSchema = Type.Object(
  { key: Type.String(), locale: Type.String(), value: Type.Optional(Type.String()) },
  { ref: 'Translation' },
)

export type Translation = Static<typeof TranslationSchema>

export const TranslationsSchema = Type.Union([
  Type.Array(TranslationSchema, { ref: 'Translations' }),
  Type.Null(),
])

export type Translations = Static<typeof TranslationsSchema>

export const CategorySchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [1] })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    listing_description_text_template: Type.Optional(Type.String()),
    listing_features_text_template: Type.Optional(Type.String()),
    listing_pricing_text_template: Type.Optional(Type.String()),
    logo: Type.Optional(LogoSchema),
    name: Type.String(),
    slug: Type.String(),
    translations: Type.Optional(TranslationsSchema),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
  },
  { ref: 'Category', additionalProperties: false },
)

export type Category = Static<typeof CategorySchema>

export const FileSchema = Type.Object(
  {
    content_type: Type.Optional(Type.String({ examples: ['application/jpeg'] })),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    type: Type.Optional(
      Type.Union([Type.Literal('LOGO'), Type.Literal('BANNER'), Type.Literal('SCREENSHOT')]),
    ),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    url: Type.String(),
  },
  { ref: 'File' },
)

export type File = Static<typeof FileSchema>

export const CollectionSchema = Type.Object(
  {
    card_background_color: Type.Optional(Type.String()),
    card_background_image: Type.Optional(FileSchema),
    card_columns: Type.Optional(Type.Integer()),
    card_style: Type.Optional(Type.String()),
    count: Type.Optional(Type.Integer({ examples: [1] })),
    description: Type.Optional(Type.String()),
    hidden_from_homepage: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    logo: Type.Optional(FileSchema),
    name: Type.String(),
    sequence: Type.Optional(Type.Integer()),
    show_max_items_homepage: Type.Optional(Type.Integer()),
    slug: Type.String(),
    translations: Type.Optional(TranslationsSchema),
    visible: Type.Boolean(),
  },
  { ref: 'Collection', additionalProperties: false },
)

export type Collection = Static<typeof CollectionSchema>

export const ContactSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    last_name: Type.Optional(Type.String()),
    linked_in: Type.Optional(Type.String()),
    name: Type.String(),
    role: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const CustomSettingsSchema = Type.Object(
  {
    css: Type.Optional(Type.String()),
    css_link: Type.Optional(Type.String()),
    domain: Type.Optional(Type.String()),
    html_footer: Type.Optional(Type.String()),
    html_nav: Type.Optional(Type.String()),
    java_script_link: Type.Optional(Type.String()),
  },
  { ref: 'CustomSettings', additionalProperties: false },
)

export type CustomSettings = Static<typeof CustomSettingsSchema>

export const IntegrationSettingsSchema = Type.Object(
  {
    albacross_id: Type.Optional(Type.String()),
    automate_enabled: Type.Optional(Type.Boolean()),
    blendr_enabled: Type.Optional(Type.Boolean()),
    combidesk_enabled: Type.Optional(Type.Boolean()),
    crisp_id: Type.Optional(Type.String()),
    drift_id: Type.Optional(Type.String()),
    google_analytics_id: Type.Optional(Type.String()),
    google_tag_manager_id: Type.Optional(Type.String()),
    heap_id: Type.Optional(Type.String()),
    hubspot_portal_id: Type.Optional(Type.String()),
    integromat_enabled: Type.Optional(Type.Boolean()),
    intercom_app_id: Type.Optional(Type.String()),
    iubenda_cookie_policy_id: Type.Optional(Type.String()),
    iubenda_site_id: Type.Optional(Type.String()),
    journy_io_domain: Type.Optional(Type.String()),
    journy_io_id: Type.Optional(Type.String()),
    livechat_id: Type.Optional(Type.String()),
    metomic_id: Type.Optional(Type.String()),
    microsoft_flow_enabled: Type.Optional(Type.Boolean()),
    microsoft_flow_id: Type.Optional(Type.String()),
    onetrust_id: Type.Optional(Type.String()),
    piesync_enabled: Type.Optional(Type.Boolean()),
    segment_enabled: Type.Optional(Type.Boolean()),
    segment_id: Type.Optional(Type.String()),
    tray_io_enabled: Type.Optional(Type.Boolean()),
    zapier_beta_link: Type.Optional(Type.String()),
    zapier_enabled: Type.Optional(Type.Boolean()),
    zapier_id: Type.Optional(Type.String()),
  },
  { ref: 'IntegrationSettings', additionalProperties: false },
)

export type IntegrationSettings = Static<typeof IntegrationSettingsSchema>

export const LeadFormSettingsSchema = Type.Object(
  {
    capture_form_enabled: Type.Optional(Type.Boolean()),
    first_name_field_enabled: Type.Optional(Type.Boolean()),
    first_name_field_required: Type.Optional(Type.Boolean()),
    integration_enabled: Type.Optional(Type.Boolean()),
    last_name_field_enabled: Type.Optional(Type.Boolean()),
    last_name_field_required: Type.Optional(Type.Boolean()),
    telephone_field_enabled: Type.Optional(Type.Boolean()),
    telephone_field_required: Type.Optional(Type.Boolean()),
    work_email_validation: Type.Optional(Type.Boolean()),
  },
  { ref: 'LeadFormSettings', additionalProperties: false },
)

export type LeadFormSettings = Static<typeof LeadFormSettingsSchema>

export const ListingSettingsSchema = Type.Object(
  {
    description_text_template: Type.Optional(Type.String()),
    description_title: Type.Optional(Type.String()),
    features_text_template: Type.Optional(Type.String()),
    features_title: Type.Optional(Type.String()),
    install_button_label: Type.Optional(Type.String()),
    name_postfix: Type.Optional(Type.String()),
    naming: Type.Optional(
      Type.Union([
        Type.Literal('LISTING'),
        Type.Literal('LISTINGS'),
        Type.Literal('INTEGRATIONS'),
        Type.Literal('APPS'),
        Type.Literal('CONNECTORS'),
        Type.Literal('DATASOURCES'),
        Type.Literal('ADDONS'),
        Type.Literal('PLUGINS'),
        Type.Literal('PARTNERS'),
        Type.Literal('CHANNELS'),
        Type.Literal('CONNECTIONS'),
        Type.Literal('EXTENSIONS'),
      ]),
    ),
    native_integration_link: Type.Optional(Type.String()),
    pricing_disabled: Type.Optional(Type.Boolean()),
    pricing_text_template: Type.Optional(Type.String()),
    pricing_title: Type.Optional(Type.String()),
    sidebar_position: Type.Optional(
      Type.Union([
        Type.Literal('TOP'),
        Type.Literal('LEFT'),
        Type.Literal('RIGHT'),
        Type.Literal('HIDDEN'),
      ]),
    ),
  },
  { ref: 'ListingSettings', additionalProperties: false },
)

export type ListingSettings = Static<typeof ListingSettingsSchema>

export const MastheadSettingsSchema = Type.Object(
  {
    background: Type.Optional(Type.String()),
    background_color: Type.Optional(Type.String()),
    color: Type.Optional(Type.String()),
    columns: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
  },
  { ref: 'MastheadSettings', additionalProperties: false },
)

export type MastheadSettings = Static<typeof MastheadSettingsSchema>

export const MetaTagSettingsSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    description_category_page: Type.Optional(Type.String()),
    description_collection_page: Type.Optional(Type.String()),
    description_listing_page: Type.Optional(Type.String()),
    keywords: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    title_postfix: Type.Optional(Type.String()),
  },
  { ref: 'MetaTagSettings', additionalProperties: false },
)

export type MetaTagSettings = Static<typeof MetaTagSettingsSchema>

export const EcosystemSchema = Type.Object(
  {
    about: Type.Optional(Type.String()),
    alternatives_background_color: Type.Optional(Type.String()),
    alternatives_color: Type.Optional(Type.String()),
    attribution: Type.Optional(Type.Boolean()),
    body_background_color: Type.Optional(Type.String()),
    body_button_background_color: Type.Optional(Type.String()),
    body_button_color: Type.Optional(Type.String()),
    body_color: Type.Optional(Type.String()),
    body_link_color: Type.Optional(Type.String()),
    card_settings: Type.Optional(CardSettingsSchema),
    categories_count_badge: Type.Optional(Type.Boolean()),
    categories_show_max_items: Type.Optional(Type.Integer()),
    collections_count_badge: Type.Optional(Type.Boolean()),
    collections_title: Type.Optional(Type.String()),
    create_link: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    cta_settings: Type.Optional(CTASettingsSchema),
    custom_domain: Type.Optional(Type.String()),
    custom_settings: Type.Optional(CustomSettingsSchema),
    detail_pages_enabled: Type.Optional(Type.Boolean()),
    footer_background_color: Type.Optional(Type.String()),
    footer_color: Type.Optional(Type.String()),
    google_site_verification_id: Type.Optional(Type.String()),
    hide_install_buttons: Type.Optional(Type.Boolean()),
    home_page_collection_category_cards: Type.Optional(Type.Boolean()),
    home_page_show_all_listings: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    installation_request_flow_enabled: Type.Optional(Type.Boolean()),
    integration_settings: Type.Optional(IntegrationSettingsSchema),
    is_published: Type.Boolean(),
    lead_form_settings: Type.Optional(LeadFormSettingsSchema),
    listing_settings: Type.Optional(ListingSettingsSchema),
    masthead_settings: Type.Optional(MastheadSettingsSchema),
    menu_position: Type.Optional(
      Type.Union([
        Type.Literal('TOP'),
        Type.Literal('LEFT'),
        Type.Literal('RIGHT'),
        Type.Literal('HIDDEN'),
      ]),
    ),
    menu_style: Type.Optional(
      Type.Union([Type.Literal('LIST'), Type.Literal('PILL'), Type.Literal('FILTER')]),
    ),
    meta_tag_settings: Type.Optional(MetaTagSettingsSchema),
    name: Type.String(),
    navigation_background_color: Type.Optional(Type.String()),
    navigation_color: Type.Optional(Type.String()),
    navigation_logo_post_fix: Type.Optional(Type.String()),
    navigation_mobile_menu_type: Type.Optional(
      Type.Union([Type.Literal('ICON'), Type.Literal('TEXT')]),
    ),
    navigation_sticky: Type.Optional(Type.Boolean()),
    primary_color: Type.Optional(Type.String()),
    privacy_link: Type.Optional(Type.String()),
    request_link: Type.Optional(Type.String()),
    shadow_page_description: Type.Optional(Type.String()),
    shadow_pages_enabled: Type.Optional(Type.Boolean()),
    show_attribution_badge: Type.Optional(Type.Boolean()),
    show_requested_listings: Type.Optional(Type.Boolean()),
    slug: Type.String(),
    terms_link: Type.Optional(Type.String()),
    total_published_listings: Type.Optional(Type.Integer()),
    unify_application_id: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    utm_campaign: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
    zaps_menu_title: Type.Optional(Type.String()),
    zaps_page_enabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'Ecosystem', additionalProperties: false },
)

export type Ecosystem = Static<typeof EcosystemSchema>

export const LinksSchema = Type.Object(
  {
    current: Type.String({
      description: 'Link to navigate to the current page through the API',
      examples: ['https://api.apideck.com/ecosystem/123abc/listings'],
    }),
    next: Type.Optional(
      Type.String({
        description: 'Link to navigate to the previous page through the API',
        examples: [
          'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjM',
        ],
      }),
    ),
    previous: Type.Optional(
      Type.String({
        description: 'Link to navigate to the previous page through the API',
        examples: [
          'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
        ],
      }),
    ),
  },
  { ref: 'Links', description: 'Links to navigate to previous or next pages through the API' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    cursors: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the current page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjI='],
              }),
              Type.Null(),
            ]),
          ),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the next page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjM='],
              }),
              Type.Null(),
            ]),
          ),
          previous: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Cursor to navigate to the previous page of results through the API',
                examples: ['em9oby1jcm06OnBhZ2U6OjE='],
              }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: Type.Optional(
      Type.Integer({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      }),
    ),
  },
  { ref: 'Meta', description: 'Response metadata' },
)

export type Meta = Static<typeof MetaSchema>

export const GetCategoriesResponseSchema = Type.Object(
  {
    data: Type.Array(CategorySchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCategoriesResponse' },
)

export type GetCategoriesResponse = Static<typeof GetCategoriesResponseSchema>

export const GetCategoryResponseSchema = Type.Object(
  {
    data: CategorySchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCategoryResponse' },
)

export type GetCategoryResponse = Static<typeof GetCategoryResponseSchema>

export const GetCollectionResponseSchema = Type.Object(
  {
    data: CollectionSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionResponse' },
)

export type GetCollectionResponse = Static<typeof GetCollectionResponseSchema>

export const GetCollectionsResponseSchema = Type.Object(
  {
    data: Type.Array(CollectionSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetCollectionsResponse' },
)

export type GetCollectionsResponse = Static<typeof GetCollectionsResponseSchema>

export const GetEcosystemResponseSchema = Type.Object(
  {
    data: EcosystemSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetEcosystemResponse' },
)

export type GetEcosystemResponse = Static<typeof GetEcosystemResponseSchema>

export const MediaSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ examples: ['Media'] })),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    sequence: Type.Optional(Type.Integer({ examples: [1] })),
    translations: Type.Optional(TranslationsSchema),
    type: Type.Optional(Type.Union([Type.Literal('SCREENSHOT'), Type.Literal('VIDEO')])),
    url: Type.String(),
  },
  { ref: 'Media', additionalProperties: false },
)

export type Media = Static<typeof MediaSchema>

export const PartnerSchema = Type.Object(
  {
    company: Type.String(),
    contacts: Type.Optional(Type.Array(ContactSchema)),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    icon: Type.Optional(FileSchema),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    listed: Type.Optional(Type.String()),
    twitter: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    website: Type.Optional(Type.String()),
  },
  { ref: 'Partner', additionalProperties: false },
)

export type Partner = Static<typeof PartnerSchema>

export const ProductSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ examples: [1] })),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    logo: Type.Optional(FileSchema),
    name: Type.String(),
    sequence: Type.Optional(Type.Integer({ examples: [1] })),
    slug: Type.String(),
    translations: Type.Optional(TranslationsSchema),
    visible: Type.Boolean(),
  },
  { ref: 'Product', additionalProperties: false },
)

export type Product = Static<typeof ProductSchema>

export const ScreenshotSchema = Type.Object(
  {
    caption: Type.Optional(Type.String({ examples: ['Screenshot'] })),
    file: Type.Optional(FileSchema),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    translations: Type.Optional(TranslationsSchema),
  },
  { ref: 'Screenshot', additionalProperties: false },
)

export type Screenshot = Static<typeof ScreenshotSchema>

export const ListingSchema = Type.Object(
  {
    automate_id: Type.Optional(Type.String()),
    blendr_id: Type.Optional(Type.String()),
    card_background_color: Type.Optional(Type.String()),
    card_background_image: Type.Optional(FileSchema),
    categories: Type.Optional(Type.Array(CategorySchema)),
    cloud_service_id: Type.Optional(Type.String()),
    collections: Type.Optional(Type.Array(CollectionSchema)),
    combidesk_id: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    description: Type.Optional(Type.String()),
    detail_page_disabled: Type.Optional(Type.Boolean()),
    external_id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    features: Type.Optional(Type.String()),
    id: Type.Optional(Type.String({ examples: ['12345'], readOnly: true })),
    integromat_id: Type.Optional(Type.String()),
    logo: Type.Optional(LogoSchema),
    media: Type.Optional(Type.Array(MediaSchema)),
    meta_tag_description: Type.Optional(Type.String()),
    meta_tag_keywords: Type.Optional(Type.String()),
    meta_tag_title: Type.Optional(Type.String()),
    microsoft_flow_id: Type.Optional(Type.String()),
    name: Type.String(),
    native_integration: Type.Optional(Type.Boolean()),
    native_integration_link: Type.Optional(Type.String()),
    partner: Type.Optional(PartnerSchema),
    piesync_id: Type.Optional(Type.String()),
    pricing: Type.Optional(Type.String()),
    products: Type.Optional(Type.Array(ProductSchema)),
    published: Type.Optional(Type.Boolean()),
    published_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    screenshots: Type.Optional(Type.Array(ScreenshotSchema)),
    segment_id: Type.Optional(Type.String()),
    slug: Type.String(),
    sticky: Type.Optional(Type.Boolean()),
    tag_line: Type.Optional(Type.String()),
    third_party_integration: Type.Optional(Type.Boolean()),
    third_party_integration_link: Type.Optional(Type.String()),
    translations: Type.Optional(TranslationsSchema),
    tray_io_id: Type.Optional(Type.String()),
    unify_connector_id: Type.Optional(Type.String()),
    upcoming: Type.Optional(Type.Boolean()),
    updated_at: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    zapier_id: Type.Optional(Type.String()),
  },
  { ref: 'Listing', additionalProperties: false },
)

export type Listing = Static<typeof ListingSchema>

export const GetListingResponseSchema = Type.Object(
  {
    data: ListingSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetListingResponse' },
)

export type GetListingResponse = Static<typeof GetListingResponseSchema>

export const GetListingsResponseSchema = Type.Object(
  {
    data: Type.Array(ListingSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetListingsResponse' },
)

export type GetListingsResponse = Static<typeof GetListingsResponseSchema>

export const GetProductResponseSchema = Type.Object(
  {
    data: ProductSchema,
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetProductResponse' },
)

export type GetProductResponse = Static<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = Type.Object(
  {
    data: Type.Array(ProductSchema),
    links: Type.Optional(LinksSchema),
    meta: Type.Optional(MetaSchema),
    status: Type.String({ description: 'HTTP Response Status', examples: ['OK'] }),
    status_code: Type.Integer({ description: 'HTTP Response Status Code', examples: [200] }),
  },
  { ref: 'GetProductsResponse' },
)

export type GetProductsResponse = Static<typeof GetProductsResponseSchema>

export const CursorParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.String(), Type.Null()])),
)
export const EcosystemIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExternalIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const IdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 200,
          () => 'must be <= 200',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)

export const GetCategoriesResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCategoriesResponseSchema)) },
  },
  description: 'Categories',
}
export const GetCategoryResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCategoryResponseSchema)) },
  },
  description: 'Category',
}
export const GetCollectionResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionResponseSchema)) },
  },
  description: 'Collection',
}
export const GetCollectionsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetCollectionsResponseSchema)) },
  },
  description: 'Collections',
}
export const GetEcosystemResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetEcosystemResponseSchema)) },
  },
  description: 'Ecosystems',
}
export const GetListingResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetListingResponseSchema)) },
  },
  description: 'Listing',
}
export const GetListingsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetListingsResponseSchema)) },
  },
  description: 'Listings',
}
export const GetProductResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetProductResponseSchema)) },
  },
  description: 'Product',
}
export const GetProductsResponseResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(GetProductsResponseSchema)) },
  },
  description: 'Products',
}
