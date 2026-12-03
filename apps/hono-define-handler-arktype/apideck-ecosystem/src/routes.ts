import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const CTASettingsSchema = type({
  'background_color?': 'string',
  'button_background_color?': 'string',
  'button_color?': 'string',
  'button_label?': 'string',
  'button_link?': 'string',
  'color?': 'string',
  'description?': 'string',
  'enabled?': 'boolean',
  'title?': 'string',
  '+': 'reject',
})

export type CTASettings = typeof CTASettingsSchema.infer

export const CardSettingsSchema = type({
  'background_color?': 'string',
  'border_color?': 'string',
  'border_radius?': 'string',
  'border_size?': 'string',
  'color?': 'string',
  'columns?': 'number.integer',
  'description_lines?': 'number.integer',
  'icon_border_radius?': 'string',
  'icon_shadow_enabled?': 'boolean',
  'icon_size?': 'number.integer',
  'shadow_enabled?': 'boolean',
  'show_action?': 'boolean',
  'show_badges?': 'boolean',
  'show_category?': 'boolean',
  'show_description?': 'boolean',
  'style?': 'string',
  '+': 'reject',
})

export type CardSettings = typeof CardSettingsSchema.infer

export const LogoSchema = type({
  'content_type?': 'string',
  'id?': 'string',
  'type?': "'LOGO' | 'BANNER' | 'SCREENSHOT'",
  url: 'string',
  '+': 'reject',
})

export type Logo = typeof LogoSchema.infer

export const TranslationSchema = type({ key: 'string', locale: 'string', 'value?': 'string' })

export type Translation = typeof TranslationSchema.infer

export const TranslationsSchema = type(type(TranslationSchema).array()).or('null')

export type Translations = typeof TranslationsSchema.infer

export const CategorySchema = type({
  'count?': 'number.integer',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'id?': 'string',
  'listing_description_text_template?': 'string',
  'listing_features_text_template?': 'string',
  'listing_pricing_text_template?': 'string',
  'logo?': LogoSchema,
  name: 'string',
  slug: 'string',
  'translations?': TranslationsSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type Category = typeof CategorySchema.infer

export const FileSchema = type({
  'content_type?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': 'string',
  'type?': "'LOGO' | 'BANNER' | 'SCREENSHOT'",
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  url: 'string',
})

export type File = typeof FileSchema.infer

export const CollectionSchema = type({
  'card_background_color?': 'string',
  'card_background_image?': FileSchema,
  'card_columns?': 'number.integer',
  'card_style?': 'string',
  'count?': 'number.integer',
  'description?': 'string',
  'hidden_from_homepage?': 'boolean',
  'id?': 'string',
  'logo?': FileSchema,
  name: 'string',
  'sequence?': 'number.integer',
  'show_max_items_homepage?': 'number.integer',
  slug: 'string',
  'translations?': TranslationsSchema,
  visible: 'boolean',
  '+': 'reject',
})

export type Collection = typeof CollectionSchema.infer

export const ContactSchema = type({
  'email?': 'string',
  'first_name?': 'string',
  'id?': 'string',
  'last_name?': 'string',
  'linked_in?': 'string',
  name: 'string',
  'role?': 'string',
  'twitter?': 'string',
})

export type Contact = typeof ContactSchema.infer

export const CustomSettingsSchema = type({
  'css?': 'string',
  'css_link?': 'string',
  'domain?': 'string',
  'html_footer?': 'string',
  'html_nav?': 'string',
  'java_script_link?': 'string',
  '+': 'reject',
})

export type CustomSettings = typeof CustomSettingsSchema.infer

export const IntegrationSettingsSchema = type({
  'albacross_id?': 'string',
  'automate_enabled?': 'boolean',
  'blendr_enabled?': 'boolean',
  'combidesk_enabled?': 'boolean',
  'crisp_id?': 'string',
  'drift_id?': 'string',
  'google_analytics_id?': 'string',
  'google_tag_manager_id?': 'string',
  'heap_id?': 'string',
  'hubspot_portal_id?': 'string',
  'integromat_enabled?': 'boolean',
  'intercom_app_id?': 'string',
  'iubenda_cookie_policy_id?': 'string',
  'iubenda_site_id?': 'string',
  'journy_io_domain?': 'string',
  'journy_io_id?': 'string',
  'livechat_id?': 'string',
  'metomic_id?': 'string',
  'microsoft_flow_enabled?': 'boolean',
  'microsoft_flow_id?': 'string',
  'onetrust_id?': 'string',
  'piesync_enabled?': 'boolean',
  'segment_enabled?': 'boolean',
  'segment_id?': 'string',
  'tray_io_enabled?': 'boolean',
  'zapier_beta_link?': 'string',
  'zapier_enabled?': 'boolean',
  'zapier_id?': 'string',
  '+': 'reject',
})

export type IntegrationSettings = typeof IntegrationSettingsSchema.infer

export const LeadFormSettingsSchema = type({
  'capture_form_enabled?': 'boolean',
  'first_name_field_enabled?': 'boolean',
  'first_name_field_required?': 'boolean',
  'integration_enabled?': 'boolean',
  'last_name_field_enabled?': 'boolean',
  'last_name_field_required?': 'boolean',
  'telephone_field_enabled?': 'boolean',
  'telephone_field_required?': 'boolean',
  'work_email_validation?': 'boolean',
  '+': 'reject',
})

export type LeadFormSettings = typeof LeadFormSettingsSchema.infer

export const ListingSettingsSchema = type({
  'description_text_template?': 'string',
  'description_title?': 'string',
  'features_text_template?': 'string',
  'features_title?': 'string',
  'install_button_label?': 'string',
  'name_postfix?': 'string',
  'naming?':
    "'LISTING' | 'LISTINGS' | 'INTEGRATIONS' | 'APPS' | 'CONNECTORS' | 'DATASOURCES' | 'ADDONS' | 'PLUGINS' | 'PARTNERS' | 'CHANNELS' | 'CONNECTIONS' | 'EXTENSIONS'",
  'native_integration_link?': 'string',
  'pricing_disabled?': 'boolean',
  'pricing_text_template?': 'string',
  'pricing_title?': 'string',
  'sidebar_position?': "'TOP' | 'LEFT' | 'RIGHT' | 'HIDDEN'",
  '+': 'reject',
})

export type ListingSettings = typeof ListingSettingsSchema.infer

export const MastheadSettingsSchema = type({
  'background?': 'string',
  'background_color?': 'string',
  'color?': 'string',
  'columns?': 'number.integer',
  'description?': 'string',
  'title?': 'string',
  '+': 'reject',
})

export type MastheadSettings = typeof MastheadSettingsSchema.infer

export const MetaTagSettingsSchema = type({
  'description?': 'string',
  'description_category_page?': 'string',
  'description_collection_page?': 'string',
  'description_listing_page?': 'string',
  'keywords?': 'string',
  'title?': 'string',
  'title_postfix?': 'string',
  '+': 'reject',
})

export type MetaTagSettings = typeof MetaTagSettingsSchema.infer

export const EcosystemSchema = type({
  'about?': 'string',
  'alternatives_background_color?': 'string',
  'alternatives_color?': 'string',
  'attribution?': 'boolean',
  'body_background_color?': 'string',
  'body_button_background_color?': 'string',
  'body_button_color?': 'string',
  'body_color?': 'string',
  'body_link_color?': 'string',
  'card_settings?': CardSettingsSchema,
  'categories_count_badge?': 'boolean',
  'categories_show_max_items?': 'number.integer',
  'collections_count_badge?': 'boolean',
  'collections_title?': 'string',
  'create_link?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'cta_settings?': CTASettingsSchema,
  'custom_domain?': 'string',
  'custom_settings?': CustomSettingsSchema,
  'detail_pages_enabled?': 'boolean',
  'footer_background_color?': 'string',
  'footer_color?': 'string',
  'google_site_verification_id?': 'string',
  'hide_install_buttons?': 'boolean',
  'home_page_collection_category_cards?': 'boolean',
  'home_page_show_all_listings?': 'boolean',
  'id?': 'string',
  'installation_request_flow_enabled?': 'boolean',
  'integration_settings?': IntegrationSettingsSchema,
  is_published: 'boolean',
  'lead_form_settings?': LeadFormSettingsSchema,
  'listing_settings?': ListingSettingsSchema,
  'masthead_settings?': MastheadSettingsSchema,
  'menu_position?': "'TOP' | 'LEFT' | 'RIGHT' | 'HIDDEN'",
  'menu_style?': "'LIST' | 'PILL' | 'FILTER'",
  'meta_tag_settings?': MetaTagSettingsSchema,
  name: 'string',
  'navigation_background_color?': 'string',
  'navigation_color?': 'string',
  'navigation_logo_post_fix?': 'string',
  'navigation_mobile_menu_type?': "'ICON' | 'TEXT'",
  'navigation_sticky?': 'boolean',
  'primary_color?': 'string',
  'privacy_link?': 'string',
  'request_link?': 'string',
  'shadow_page_description?': 'string',
  'shadow_pages_enabled?': 'boolean',
  'show_attribution_badge?': 'boolean',
  'show_requested_listings?': 'boolean',
  slug: 'string',
  'terms_link?': 'string',
  'total_published_listings?': 'number.integer',
  'unify_application_id?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'utm_campaign?': 'string',
  'website?': 'string',
  'zaps_menu_title?': 'string',
  'zaps_page_enabled?': 'boolean',
  '+': 'reject',
})

export type Ecosystem = typeof EcosystemSchema.infer

export const LinksSchema = type({
  current: type('string').describe('Link to navigate to the current page through the API'),
  'next?': type('string').describe('Link to navigate to the previous page through the API'),
  'previous?': type('string').describe('Link to navigate to the previous page through the API'),
}).describe('Links to navigate to previous or next pages through the API')

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'cursors?': type({
    'current?': type('string | null').describe(
      'Cursor to navigate to the current page of results through the API',
    ),
    'next?': type('string | null').describe(
      'Cursor to navigate to the next page of results through the API',
    ),
    'previous?': type('string | null').describe(
      'Cursor to navigate to the previous page of results through the API',
    ),
  }).describe('Cursors to navigate to previous or next pages through the API'),
  'items_on_page?': type('number.integer').describe(
    'Number of items returned in the data property of the response',
  ),
}).describe('Response metadata')

export type Meta = typeof MetaSchema.infer

export const GetCategoriesResponseSchema = type({
  data: type(CategorySchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCategoriesResponse = typeof GetCategoriesResponseSchema.infer

export const GetCategoryResponseSchema = type({
  data: CategorySchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCategoryResponse = typeof GetCategoryResponseSchema.infer

export const GetCollectionResponseSchema = type({
  data: CollectionSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionResponse = typeof GetCollectionResponseSchema.infer

export const GetCollectionsResponseSchema = type({
  data: type(CollectionSchema).array(),
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetCollectionsResponse = typeof GetCollectionsResponseSchema.infer

export const GetEcosystemResponseSchema = type({
  data: EcosystemSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetEcosystemResponse = typeof GetEcosystemResponseSchema.infer

export const MediaSchema = type({
  'caption?': 'string',
  'id?': 'string',
  'sequence?': 'number.integer',
  'translations?': TranslationsSchema,
  'type?': "'SCREENSHOT' | 'VIDEO'",
  url: 'string',
  '+': 'reject',
})

export type Media = typeof MediaSchema.infer

export const PartnerSchema = type({
  company: 'string',
  'contacts?': type(ContactSchema).array(),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'icon?': FileSchema,
  'id?': 'string',
  'listed?': 'string',
  'twitter?': 'string',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'website?': 'string',
  '+': 'reject',
})

export type Partner = typeof PartnerSchema.infer

export const ProductSchema = type({
  'count?': 'number.integer',
  'description?': 'string',
  'id?': 'string',
  'logo?': FileSchema,
  name: 'string',
  'sequence?': 'number.integer',
  slug: 'string',
  'translations?': TranslationsSchema,
  visible: 'boolean',
  '+': 'reject',
})

export type Product = typeof ProductSchema.infer

export const ScreenshotSchema = type({
  'caption?': 'string',
  'file?': FileSchema,
  'id?': 'string',
  'translations?': TranslationsSchema,
  '+': 'reject',
})

export type Screenshot = typeof ScreenshotSchema.infer

export const ListingSchema = type({
  'automate_id?': 'string',
  'blendr_id?': 'string',
  'card_background_color?': 'string',
  'card_background_image?': FileSchema,
  'categories?': type(CategorySchema).array(),
  'cloud_service_id?': 'string',
  'collections?': type(CollectionSchema).array(),
  'combidesk_id?': 'string',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'detail_page_disabled?': 'boolean',
  'external_id?': 'string',
  'features?': 'string',
  'id?': 'string',
  'integromat_id?': 'string',
  'logo?': LogoSchema,
  'media?': type(MediaSchema).array(),
  'meta_tag_description?': 'string',
  'meta_tag_keywords?': 'string',
  'meta_tag_title?': 'string',
  'microsoft_flow_id?': 'string',
  name: 'string',
  'native_integration?': 'boolean',
  'native_integration_link?': 'string',
  'partner?': PartnerSchema,
  'piesync_id?': 'string',
  'pricing?': 'string',
  'products?': type(ProductSchema).array(),
  'published?': 'boolean',
  'published_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'screenshots?': type(ScreenshotSchema).array(),
  'segment_id?': 'string',
  slug: 'string',
  'sticky?': 'boolean',
  'tag_line?': 'string',
  'third_party_integration?': 'boolean',
  'third_party_integration_link?': 'string',
  'translations?': TranslationsSchema,
  'tray_io_id?': 'string',
  'unify_connector_id?': 'string',
  'upcoming?': 'boolean',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'zapier_id?': 'string',
  '+': 'reject',
})

export type Listing = typeof ListingSchema.infer

export const GetListingResponseSchema = type({
  data: ListingSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetListingResponse = typeof GetListingResponseSchema.infer

export const GetListingsResponseSchema = type({
  data: type(ListingSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetListingsResponse = typeof GetListingsResponseSchema.infer

export const GetProductResponseSchema = type({
  data: ProductSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetProductResponse = typeof GetProductResponseSchema.infer

export const GetProductsResponseSchema = type({
  data: type(ProductSchema).array(),
  'links?': LinksSchema,
  'meta?': MetaSchema,
  status: type('string').describe('HTTP Response Status'),
  status_code: type('number.integer').describe('HTTP Response Status Code'),
})

export type GetProductsResponse = typeof GetProductsResponseSchema.infer

export const CursorParamsSchema = type('string | null')
export const EcosystemIdParamsSchema = type('string')
export const ExternalIdParamsSchema = type('string')
export const IdParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 200')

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
  param: { '~standard': type({ ecosystem_id: 'string' })['~standard'] },
  response: { '~standard': GetEcosystemResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdCategoriesHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': GetCategoriesResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdCategoriesIdHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GetCategoryResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdCategoriesIdListingsHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': GetListingsResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdCollectionsHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': GetCollectionsResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdCollectionsIdHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GetCollectionResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdCollectionsIdListingsHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': GetListingsResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdListingsHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'external_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': GetListingsResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdListingsIdHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GetListingResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdProductsHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string' })['~standard'] },
  response: { '~standard': GetProductsResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdProductsIdHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  response: { '~standard': GetProductResponseSchema['~standard'] },
})

export const getEcosystemsEcosystemIdProductsIdListingsHandler = defineHandler({
  param: { '~standard': type({ ecosystem_id: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string | null',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
    })['~standard'],
  },
  response: { '~standard': GetListingsResponseSchema['~standard'] },
})
