import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CTASettingsSchema = z.strictObject({
  background_color: z.string().exactOptional(),
  button_background_color: z.string().exactOptional(),
  button_color: z.string().exactOptional(),
  button_label: z.string().exactOptional(),
  button_link: z.string().exactOptional(),
  color: z.string().exactOptional(),
  description: z.string().exactOptional(),
  enabled: z.boolean().exactOptional(),
  title: z.string().exactOptional(),
})

export type CTASettings = z.infer<typeof CTASettingsSchema>

export const CardSettingsSchema = z.strictObject({
  background_color: z.string().exactOptional(),
  border_color: z.string().exactOptional(),
  border_radius: z.string().exactOptional(),
  border_size: z.string().exactOptional(),
  color: z.string().exactOptional(),
  columns: z.int().exactOptional(),
  description_lines: z.int().exactOptional(),
  icon_border_radius: z.string().exactOptional(),
  icon_shadow_enabled: z.boolean().exactOptional(),
  icon_size: z.int().exactOptional(),
  shadow_enabled: z.boolean().exactOptional(),
  show_action: z.boolean().exactOptional(),
  show_badges: z.boolean().exactOptional(),
  show_category: z.boolean().exactOptional(),
  show_description: z.boolean().exactOptional(),
  style: z.string().exactOptional(),
})

export type CardSettings = z.infer<typeof CardSettingsSchema>

export const LogoSchema = z.strictObject({
  content_type: z.string().exactOptional(),
  id: z.string().exactOptional(),
  type: z.enum(['LOGO', 'BANNER', 'SCREENSHOT']).exactOptional(),
  url: z.string(),
})

export type Logo = z.infer<typeof LogoSchema>

export const TranslationSchema = z.object({
  key: z.string(),
  locale: z.string(),
  value: z.string().exactOptional(),
})

export type Translation = z.infer<typeof TranslationSchema>

export const TranslationsSchema = z.array(TranslationSchema).nullable()

export type Translations = z.infer<typeof TranslationsSchema>

export const CategorySchema = z.strictObject({
  count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  listing_description_text_template: z.string().exactOptional(),
  listing_features_text_template: z.string().exactOptional(),
  listing_pricing_text_template: z.string().exactOptional(),
  logo: LogoSchema.exactOptional(),
  name: z.string(),
  slug: z.string(),
  translations: TranslationsSchema.exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const FileSchema = z.object({
  content_type: z
    .string()
    .meta({ examples: ['application/jpeg'] })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  type: z.enum(['LOGO', 'BANNER', 'SCREENSHOT']).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  url: z.string(),
})

export type File = z.infer<typeof FileSchema>

export const CollectionSchema = z.strictObject({
  card_background_color: z.string().exactOptional(),
  card_background_image: FileSchema.exactOptional(),
  card_columns: z.int().exactOptional(),
  card_style: z.string().exactOptional(),
  count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  description: z.string().exactOptional(),
  hidden_from_homepage: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  logo: FileSchema.exactOptional(),
  name: z.string(),
  sequence: z.int().exactOptional(),
  show_max_items_homepage: z.int().exactOptional(),
  slug: z.string(),
  translations: TranslationsSchema.exactOptional(),
  visible: z.boolean(),
})

export type Collection = z.infer<typeof CollectionSchema>

export const ContactSchema = z.object({
  email: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  last_name: z.string().exactOptional(),
  linked_in: z.string().exactOptional(),
  name: z.string(),
  role: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
})

export type Contact = z.infer<typeof ContactSchema>

export const CustomSettingsSchema = z.strictObject({
  css: z.string().exactOptional(),
  css_link: z.string().exactOptional(),
  domain: z.string().exactOptional(),
  html_footer: z.string().exactOptional(),
  html_nav: z.string().exactOptional(),
  java_script_link: z.string().exactOptional(),
})

export type CustomSettings = z.infer<typeof CustomSettingsSchema>

export const IntegrationSettingsSchema = z.strictObject({
  albacross_id: z.string().exactOptional(),
  automate_enabled: z.boolean().exactOptional(),
  blendr_enabled: z.boolean().exactOptional(),
  combidesk_enabled: z.boolean().exactOptional(),
  crisp_id: z.string().exactOptional(),
  drift_id: z.string().exactOptional(),
  google_analytics_id: z.string().exactOptional(),
  google_tag_manager_id: z.string().exactOptional(),
  heap_id: z.string().exactOptional(),
  hubspot_portal_id: z.string().exactOptional(),
  integromat_enabled: z.boolean().exactOptional(),
  intercom_app_id: z.string().exactOptional(),
  iubenda_cookie_policy_id: z.string().exactOptional(),
  iubenda_site_id: z.string().exactOptional(),
  journy_io_domain: z.string().exactOptional(),
  journy_io_id: z.string().exactOptional(),
  livechat_id: z.string().exactOptional(),
  metomic_id: z.string().exactOptional(),
  microsoft_flow_enabled: z.boolean().exactOptional(),
  microsoft_flow_id: z.string().exactOptional(),
  onetrust_id: z.string().exactOptional(),
  piesync_enabled: z.boolean().exactOptional(),
  segment_enabled: z.boolean().exactOptional(),
  segment_id: z.string().exactOptional(),
  tray_io_enabled: z.boolean().exactOptional(),
  zapier_beta_link: z.string().exactOptional(),
  zapier_enabled: z.boolean().exactOptional(),
  zapier_id: z.string().exactOptional(),
})

export type IntegrationSettings = z.infer<typeof IntegrationSettingsSchema>

export const LeadFormSettingsSchema = z.strictObject({
  capture_form_enabled: z.boolean().exactOptional(),
  first_name_field_enabled: z.boolean().exactOptional(),
  first_name_field_required: z.boolean().exactOptional(),
  integration_enabled: z.boolean().exactOptional(),
  last_name_field_enabled: z.boolean().exactOptional(),
  last_name_field_required: z.boolean().exactOptional(),
  telephone_field_enabled: z.boolean().exactOptional(),
  telephone_field_required: z.boolean().exactOptional(),
  work_email_validation: z.boolean().exactOptional(),
})

export type LeadFormSettings = z.infer<typeof LeadFormSettingsSchema>

export const ListingSettingsSchema = z.strictObject({
  description_text_template: z.string().exactOptional(),
  description_title: z.string().exactOptional(),
  features_text_template: z.string().exactOptional(),
  features_title: z.string().exactOptional(),
  install_button_label: z.string().exactOptional(),
  name_postfix: z.string().exactOptional(),
  naming: z
    .enum([
      'LISTING',
      'LISTINGS',
      'INTEGRATIONS',
      'APPS',
      'CONNECTORS',
      'DATASOURCES',
      'ADDONS',
      'PLUGINS',
      'PARTNERS',
      'CHANNELS',
      'CONNECTIONS',
      'EXTENSIONS',
    ])
    .exactOptional(),
  native_integration_link: z.string().exactOptional(),
  pricing_disabled: z.boolean().exactOptional(),
  pricing_text_template: z.string().exactOptional(),
  pricing_title: z.string().exactOptional(),
  sidebar_position: z.enum(['TOP', 'LEFT', 'RIGHT', 'HIDDEN']).exactOptional(),
})

export type ListingSettings = z.infer<typeof ListingSettingsSchema>

export const MastheadSettingsSchema = z.strictObject({
  background: z.string().exactOptional(),
  background_color: z.string().exactOptional(),
  color: z.string().exactOptional(),
  columns: z.int().exactOptional(),
  description: z.string().exactOptional(),
  title: z.string().exactOptional(),
})

export type MastheadSettings = z.infer<typeof MastheadSettingsSchema>

export const MetaTagSettingsSchema = z.strictObject({
  description: z.string().exactOptional(),
  description_category_page: z.string().exactOptional(),
  description_collection_page: z.string().exactOptional(),
  description_listing_page: z.string().exactOptional(),
  keywords: z.string().exactOptional(),
  title: z.string().exactOptional(),
  title_postfix: z.string().exactOptional(),
})

export type MetaTagSettings = z.infer<typeof MetaTagSettingsSchema>

export const EcosystemSchema = z.strictObject({
  about: z.string().exactOptional(),
  alternatives_background_color: z.string().exactOptional(),
  alternatives_color: z.string().exactOptional(),
  attribution: z.boolean().exactOptional(),
  body_background_color: z.string().exactOptional(),
  body_button_background_color: z.string().exactOptional(),
  body_button_color: z.string().exactOptional(),
  body_color: z.string().exactOptional(),
  body_link_color: z.string().exactOptional(),
  card_settings: CardSettingsSchema.exactOptional(),
  categories_count_badge: z.boolean().exactOptional(),
  categories_show_max_items: z.int().exactOptional(),
  collections_count_badge: z.boolean().exactOptional(),
  collections_title: z.string().exactOptional(),
  create_link: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  cta_settings: CTASettingsSchema.exactOptional(),
  custom_domain: z.string().exactOptional(),
  custom_settings: CustomSettingsSchema.exactOptional(),
  detail_pages_enabled: z.boolean().exactOptional(),
  footer_background_color: z.string().exactOptional(),
  footer_color: z.string().exactOptional(),
  google_site_verification_id: z.string().exactOptional(),
  hide_install_buttons: z.boolean().exactOptional(),
  home_page_collection_category_cards: z.boolean().exactOptional(),
  home_page_show_all_listings: z.boolean().exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  installation_request_flow_enabled: z.boolean().exactOptional(),
  integration_settings: IntegrationSettingsSchema.exactOptional(),
  is_published: z.boolean(),
  lead_form_settings: LeadFormSettingsSchema.exactOptional(),
  listing_settings: ListingSettingsSchema.exactOptional(),
  masthead_settings: MastheadSettingsSchema.exactOptional(),
  menu_position: z.enum(['TOP', 'LEFT', 'RIGHT', 'HIDDEN']).exactOptional(),
  menu_style: z.enum(['LIST', 'PILL', 'FILTER']).exactOptional(),
  meta_tag_settings: MetaTagSettingsSchema.exactOptional(),
  name: z.string(),
  navigation_background_color: z.string().exactOptional(),
  navigation_color: z.string().exactOptional(),
  navigation_logo_post_fix: z.string().exactOptional(),
  navigation_mobile_menu_type: z.enum(['ICON', 'TEXT']).exactOptional(),
  navigation_sticky: z.boolean().exactOptional(),
  primary_color: z.string().exactOptional(),
  privacy_link: z.string().exactOptional(),
  request_link: z.string().exactOptional(),
  shadow_page_description: z.string().exactOptional(),
  shadow_pages_enabled: z.boolean().exactOptional(),
  show_attribution_badge: z.boolean().exactOptional(),
  show_requested_listings: z.boolean().exactOptional(),
  slug: z.string(),
  terms_link: z.string().exactOptional(),
  total_published_listings: z.int().exactOptional(),
  unify_application_id: z.string().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  utm_campaign: z.string().exactOptional(),
  website: z.string().exactOptional(),
  zaps_menu_title: z.string().exactOptional(),
  zaps_page_enabled: z.boolean().exactOptional(),
})

export type Ecosystem = z.infer<typeof EcosystemSchema>

export const LinksSchema = z
  .object({
    current: z
      .string()
      .meta({
        description: 'Link to navigate to the current page through the API',
        examples: ['https://api.apideck.com/ecosystem/123abc/listings'],
      }),
    next: z
      .string()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: [
          'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjM',
        ],
      })
      .exactOptional(),
    previous: z
      .string()
      .meta({
        description: 'Link to navigate to the previous page through the API',
        examples: [
          'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
        ],
      })
      .exactOptional(),
  })
  .meta({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = z.infer<typeof LinksSchema>

export const MetaSchema = z
  .object({
    cursors: z
      .object({
        current: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the current page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjI='],
          })
          .exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the next page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjM='],
          })
          .exactOptional(),
        previous: z
          .string()
          .nullable()
          .meta({
            description: 'Cursor to navigate to the previous page of results through the API',
            examples: ['em9oby1jcm06OnBhZ2U6OjE='],
          })
          .exactOptional(),
      })
      .meta({ description: 'Cursors to navigate to previous or next pages through the API' })
      .exactOptional(),
    items_on_page: z
      .int()
      .meta({
        description: 'Number of items returned in the data property of the response',
        examples: [50],
      })
      .exactOptional(),
  })
  .meta({ description: 'Response metadata' })

export type Meta = z.infer<typeof MetaSchema>

export const GetCategoriesResponseSchema = z.object({
  data: z.array(CategorySchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCategoriesResponse = z.infer<typeof GetCategoriesResponseSchema>

export const GetCategoryResponseSchema = z.object({
  data: CategorySchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCategoryResponse = z.infer<typeof GetCategoryResponseSchema>

export const GetCollectionResponseSchema = z.object({
  data: CollectionSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionResponse = z.infer<typeof GetCollectionResponseSchema>

export const GetCollectionsResponseSchema = z.object({
  data: z.array(CollectionSchema),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetCollectionsResponse = z.infer<typeof GetCollectionsResponseSchema>

export const GetEcosystemResponseSchema = z.object({
  data: EcosystemSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetEcosystemResponse = z.infer<typeof GetEcosystemResponseSchema>

export const MediaSchema = z.strictObject({
  caption: z
    .string()
    .meta({ examples: ['Media'] })
    .exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  sequence: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  translations: TranslationsSchema.exactOptional(),
  type: z.enum(['SCREENSHOT', 'VIDEO']).exactOptional(),
  url: z.string(),
})

export type Media = z.infer<typeof MediaSchema>

export const PartnerSchema = z.strictObject({
  company: z.string(),
  contacts: z.array(ContactSchema).exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  icon: FileSchema.exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  listed: z.string().exactOptional(),
  twitter: z.string().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  website: z.string().exactOptional(),
})

export type Partner = z.infer<typeof PartnerSchema>

export const ProductSchema = z.strictObject({
  count: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  description: z.string().exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  logo: FileSchema.exactOptional(),
  name: z.string(),
  sequence: z
    .int()
    .meta({ examples: [1] })
    .exactOptional(),
  slug: z.string(),
  translations: TranslationsSchema.exactOptional(),
  visible: z.boolean(),
})

export type Product = z.infer<typeof ProductSchema>

export const ScreenshotSchema = z.strictObject({
  caption: z
    .string()
    .meta({ examples: ['Screenshot'] })
    .exactOptional(),
  file: FileSchema.exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  translations: TranslationsSchema.exactOptional(),
})

export type Screenshot = z.infer<typeof ScreenshotSchema>

export const ListingSchema = z.strictObject({
  automate_id: z.string().exactOptional(),
  blendr_id: z.string().exactOptional(),
  card_background_color: z.string().exactOptional(),
  card_background_image: FileSchema.exactOptional(),
  categories: z.array(CategorySchema).exactOptional(),
  cloud_service_id: z.string().exactOptional(),
  collections: z.array(CollectionSchema).exactOptional(),
  combidesk_id: z.string().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  description: z.string().exactOptional(),
  detail_page_disabled: z.boolean().exactOptional(),
  external_id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  features: z.string().exactOptional(),
  id: z
    .string()
    .meta({ examples: ['12345'], readOnly: true })
    .exactOptional(),
  integromat_id: z.string().exactOptional(),
  logo: LogoSchema.exactOptional(),
  media: z.array(MediaSchema).exactOptional(),
  meta_tag_description: z.string().exactOptional(),
  meta_tag_keywords: z.string().exactOptional(),
  meta_tag_title: z.string().exactOptional(),
  microsoft_flow_id: z.string().exactOptional(),
  name: z.string(),
  native_integration: z.boolean().exactOptional(),
  native_integration_link: z.string().exactOptional(),
  partner: PartnerSchema.exactOptional(),
  piesync_id: z.string().exactOptional(),
  pricing: z.string().exactOptional(),
  products: z.array(ProductSchema).exactOptional(),
  published: z.boolean().exactOptional(),
  published_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  screenshots: z.array(ScreenshotSchema).exactOptional(),
  segment_id: z.string().exactOptional(),
  slug: z.string(),
  sticky: z.boolean().exactOptional(),
  tag_line: z.string().exactOptional(),
  third_party_integration: z.boolean().exactOptional(),
  third_party_integration_link: z.string().exactOptional(),
  translations: TranslationsSchema.exactOptional(),
  tray_io_id: z.string().exactOptional(),
  unify_connector_id: z.string().exactOptional(),
  upcoming: z.boolean().exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
  zapier_id: z.string().exactOptional(),
})

export type Listing = z.infer<typeof ListingSchema>

export const GetListingResponseSchema = z.object({
  data: ListingSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetListingResponse = z.infer<typeof GetListingResponseSchema>

export const GetListingsResponseSchema = z.object({
  data: z.array(ListingSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetListingsResponse = z.infer<typeof GetListingsResponseSchema>

export const GetProductResponseSchema = z.object({
  data: ProductSchema,
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetProductResponse = z.infer<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = z.object({
  data: z.array(ProductSchema),
  links: LinksSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
  status: z.string().meta({ description: 'HTTP Response Status', examples: ['OK'] }),
  status_code: z.int().meta({ description: 'HTTP Response Status Code', examples: [200] }),
})

export type GetProductsResponse = z.infer<typeof GetProductsResponseSchema>

export const CursorParamsSchema = z.string().nullable()
export const EcosystemIdParamsSchema = z.string()
export const ExternalIdParamsSchema = z.string()
export const IdParamsSchema = z.string()
export const LimitParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(200),
  )
  .default(50)

export const GetCategoriesResponseResponse = {
  content: { 'application/json': { schema: GetCategoriesResponseSchema } },
  description: 'Categories',
}
export const GetCategoryResponseResponse = {
  content: { 'application/json': { schema: GetCategoryResponseSchema } },
  description: 'Category',
}
export const GetCollectionResponseResponse = {
  content: { 'application/json': { schema: GetCollectionResponseSchema } },
  description: 'Collection',
}
export const GetCollectionsResponseResponse = {
  content: { 'application/json': { schema: GetCollectionsResponseSchema } },
  description: 'Collections',
}
export const GetEcosystemResponseResponse = {
  content: { 'application/json': { schema: GetEcosystemResponseSchema } },
  description: 'Ecosystems',
}
export const GetListingResponseResponse = {
  content: { 'application/json': { schema: GetListingResponseSchema } },
  description: 'Listing',
}
export const GetListingsResponseResponse = {
  content: { 'application/json': { schema: GetListingsResponseSchema } },
  description: 'Listings',
}
export const GetProductResponseResponse = {
  content: { 'application/json': { schema: GetProductResponseSchema } },
  description: 'Product',
}
export const GetProductsResponseResponse = {
  content: { 'application/json': { schema: GetProductsResponseSchema } },
  description: 'Products',
}

export const getEcosystemsEcosystemIdHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string() }),
  response: GetEcosystemResponseSchema,
})

export const getEcosystemsEcosystemIdCategoriesHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string() }),
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
  response: GetCategoriesResponseSchema,
})

export const getEcosystemsEcosystemIdCategoriesIdHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  response: GetCategoryResponseSchema,
})

export const getEcosystemsEcosystemIdCategoriesIdListingsHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
  response: GetListingsResponseSchema,
})

export const getEcosystemsEcosystemIdCollectionsHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string() }),
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
  response: GetCollectionsResponseSchema,
})

export const getEcosystemsEcosystemIdCollectionsIdHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  response: GetCollectionResponseSchema,
})

export const getEcosystemsEcosystemIdCollectionsIdListingsHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
  response: GetListingsResponseSchema,
})

export const getEcosystemsEcosystemIdListingsHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string() }),
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
    external_id: z.string().exactOptional(),
  }),
  response: GetListingsResponseSchema,
})

export const getEcosystemsEcosystemIdListingsIdHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  response: GetListingResponseSchema,
})

export const getEcosystemsEcosystemIdProductsHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string() }),
  response: GetProductsResponseSchema,
})

export const getEcosystemsEcosystemIdProductsIdHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  response: GetProductResponseSchema,
})

export const getEcosystemsEcosystemIdProductsIdListingsHandler = defineHandler({
  param: z.object({ ecosystem_id: z.string(), id: z.string() }),
  query: z.object({
    cursor: z.string().nullable().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(200),
      )
      .default(50)
      .exactOptional(),
  }),
  response: GetListingsResponseSchema,
})
