import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const CTASettingsSchema = v.partial(
  v.strictObject({
    background_color: v.string(),
    button_background_color: v.string(),
    button_color: v.string(),
    button_label: v.string(),
    button_link: v.string(),
    color: v.string(),
    description: v.string(),
    enabled: v.boolean(),
    title: v.string(),
  }),
)

export type CTASettings = v.InferOutput<typeof CTASettingsSchema>

export const CardSettingsSchema = v.partial(
  v.strictObject({
    background_color: v.string(),
    border_color: v.string(),
    border_radius: v.string(),
    border_size: v.string(),
    color: v.string(),
    columns: v.pipe(v.number(), v.integer()),
    description_lines: v.pipe(v.number(), v.integer()),
    icon_border_radius: v.string(),
    icon_shadow_enabled: v.boolean(),
    icon_size: v.pipe(v.number(), v.integer()),
    shadow_enabled: v.boolean(),
    show_action: v.boolean(),
    show_badges: v.boolean(),
    show_category: v.boolean(),
    show_description: v.boolean(),
    style: v.string(),
  }),
)

export type CardSettings = v.InferOutput<typeof CardSettingsSchema>

export const LogoSchema = v.strictObject({
  content_type: v.optional(v.string()),
  id: v.optional(v.string()),
  type: v.optional(v.picklist(['LOGO', 'BANNER', 'SCREENSHOT'])),
  url: v.string(),
})

export type Logo = v.InferOutput<typeof LogoSchema>

export const TranslationSchema = v.object({
  key: v.string(),
  locale: v.string(),
  value: v.optional(v.string()),
})

export type Translation = v.InferOutput<typeof TranslationSchema>

export const TranslationsSchema = v.nullable(v.array(TranslationSchema))

export type Translations = v.InferOutput<typeof TranslationsSchema>

export const CategorySchema = v.strictObject({
  count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.string()),
  id: v.optional(v.string()),
  listing_description_text_template: v.optional(v.string()),
  listing_features_text_template: v.optional(v.string()),
  listing_pricing_text_template: v.optional(v.string()),
  logo: v.optional(LogoSchema),
  name: v.string(),
  slug: v.string(),
  translations: v.optional(TranslationsSchema),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const FileSchema = v.object({
  content_type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['application/jpeg'] }))),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  type: v.optional(v.picklist(['LOGO', 'BANNER', 'SCREENSHOT'])),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  url: v.string(),
})

export type File = v.InferOutput<typeof FileSchema>

export const CollectionSchema = v.strictObject({
  card_background_color: v.optional(v.string()),
  card_background_image: v.optional(FileSchema),
  card_columns: v.optional(v.pipe(v.number(), v.integer())),
  card_style: v.optional(v.string()),
  count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  description: v.optional(v.string()),
  hidden_from_homepage: v.optional(v.boolean()),
  id: v.optional(v.string()),
  logo: v.optional(FileSchema),
  name: v.string(),
  sequence: v.optional(v.pipe(v.number(), v.integer())),
  show_max_items_homepage: v.optional(v.pipe(v.number(), v.integer())),
  slug: v.string(),
  translations: v.optional(TranslationsSchema),
  visible: v.boolean(),
})

export type Collection = v.InferOutput<typeof CollectionSchema>

export const ContactSchema = v.object({
  email: v.optional(v.string()),
  first_name: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  last_name: v.optional(v.string()),
  linked_in: v.optional(v.string()),
  name: v.string(),
  role: v.optional(v.string()),
  twitter: v.optional(v.string()),
})

export type Contact = v.InferOutput<typeof ContactSchema>

export const CustomSettingsSchema = v.partial(
  v.strictObject({
    css: v.string(),
    css_link: v.string(),
    domain: v.string(),
    html_footer: v.string(),
    html_nav: v.string(),
    java_script_link: v.string(),
  }),
)

export type CustomSettings = v.InferOutput<typeof CustomSettingsSchema>

export const IntegrationSettingsSchema = v.partial(
  v.strictObject({
    albacross_id: v.string(),
    automate_enabled: v.boolean(),
    blendr_enabled: v.boolean(),
    combidesk_enabled: v.boolean(),
    crisp_id: v.string(),
    drift_id: v.string(),
    google_analytics_id: v.string(),
    google_tag_manager_id: v.string(),
    heap_id: v.string(),
    hubspot_portal_id: v.string(),
    integromat_enabled: v.boolean(),
    intercom_app_id: v.string(),
    iubenda_cookie_policy_id: v.string(),
    iubenda_site_id: v.string(),
    journy_io_domain: v.string(),
    journy_io_id: v.string(),
    livechat_id: v.string(),
    metomic_id: v.string(),
    microsoft_flow_enabled: v.boolean(),
    microsoft_flow_id: v.string(),
    onetrust_id: v.string(),
    piesync_enabled: v.boolean(),
    segment_enabled: v.boolean(),
    segment_id: v.string(),
    tray_io_enabled: v.boolean(),
    zapier_beta_link: v.string(),
    zapier_enabled: v.boolean(),
    zapier_id: v.string(),
  }),
)

export type IntegrationSettings = v.InferOutput<typeof IntegrationSettingsSchema>

export const LeadFormSettingsSchema = v.partial(
  v.strictObject({
    capture_form_enabled: v.boolean(),
    first_name_field_enabled: v.boolean(),
    first_name_field_required: v.boolean(),
    integration_enabled: v.boolean(),
    last_name_field_enabled: v.boolean(),
    last_name_field_required: v.boolean(),
    telephone_field_enabled: v.boolean(),
    telephone_field_required: v.boolean(),
    work_email_validation: v.boolean(),
  }),
)

export type LeadFormSettings = v.InferOutput<typeof LeadFormSettingsSchema>

export const ListingSettingsSchema = v.partial(
  v.strictObject({
    description_text_template: v.string(),
    description_title: v.string(),
    features_text_template: v.string(),
    features_title: v.string(),
    install_button_label: v.string(),
    name_postfix: v.string(),
    naming: v.picklist([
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
    ]),
    native_integration_link: v.string(),
    pricing_disabled: v.boolean(),
    pricing_text_template: v.string(),
    pricing_title: v.string(),
    sidebar_position: v.picklist(['TOP', 'LEFT', 'RIGHT', 'HIDDEN']),
  }),
)

export type ListingSettings = v.InferOutput<typeof ListingSettingsSchema>

export const MastheadSettingsSchema = v.partial(
  v.strictObject({
    background: v.string(),
    background_color: v.string(),
    color: v.string(),
    columns: v.pipe(v.number(), v.integer()),
    description: v.string(),
    title: v.string(),
  }),
)

export type MastheadSettings = v.InferOutput<typeof MastheadSettingsSchema>

export const MetaTagSettingsSchema = v.partial(
  v.strictObject({
    description: v.string(),
    description_category_page: v.string(),
    description_collection_page: v.string(),
    description_listing_page: v.string(),
    keywords: v.string(),
    title: v.string(),
    title_postfix: v.string(),
  }),
)

export type MetaTagSettings = v.InferOutput<typeof MetaTagSettingsSchema>

export const EcosystemSchema = v.strictObject({
  about: v.optional(v.string()),
  alternatives_background_color: v.optional(v.string()),
  alternatives_color: v.optional(v.string()),
  attribution: v.optional(v.boolean()),
  body_background_color: v.optional(v.string()),
  body_button_background_color: v.optional(v.string()),
  body_button_color: v.optional(v.string()),
  body_color: v.optional(v.string()),
  body_link_color: v.optional(v.string()),
  card_settings: v.optional(CardSettingsSchema),
  categories_count_badge: v.optional(v.boolean()),
  categories_show_max_items: v.optional(v.pipe(v.number(), v.integer())),
  collections_count_badge: v.optional(v.boolean()),
  collections_title: v.optional(v.string()),
  create_link: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  cta_settings: v.optional(CTASettingsSchema),
  custom_domain: v.optional(v.string()),
  custom_settings: v.optional(CustomSettingsSchema),
  detail_pages_enabled: v.optional(v.boolean()),
  footer_background_color: v.optional(v.string()),
  footer_color: v.optional(v.string()),
  google_site_verification_id: v.optional(v.string()),
  hide_install_buttons: v.optional(v.boolean()),
  home_page_collection_category_cards: v.optional(v.boolean()),
  home_page_show_all_listings: v.optional(v.boolean()),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  installation_request_flow_enabled: v.optional(v.boolean()),
  integration_settings: v.optional(IntegrationSettingsSchema),
  is_published: v.boolean(),
  lead_form_settings: v.optional(LeadFormSettingsSchema),
  listing_settings: v.optional(ListingSettingsSchema),
  masthead_settings: v.optional(MastheadSettingsSchema),
  menu_position: v.optional(v.picklist(['TOP', 'LEFT', 'RIGHT', 'HIDDEN'])),
  menu_style: v.optional(v.picklist(['LIST', 'PILL', 'FILTER'])),
  meta_tag_settings: v.optional(MetaTagSettingsSchema),
  name: v.string(),
  navigation_background_color: v.optional(v.string()),
  navigation_color: v.optional(v.string()),
  navigation_logo_post_fix: v.optional(v.string()),
  navigation_mobile_menu_type: v.optional(v.picklist(['ICON', 'TEXT'])),
  navigation_sticky: v.optional(v.boolean()),
  primary_color: v.optional(v.string()),
  privacy_link: v.optional(v.string()),
  request_link: v.optional(v.string()),
  shadow_page_description: v.optional(v.string()),
  shadow_pages_enabled: v.optional(v.boolean()),
  show_attribution_badge: v.optional(v.boolean()),
  show_requested_listings: v.optional(v.boolean()),
  slug: v.string(),
  terms_link: v.optional(v.string()),
  total_published_listings: v.optional(v.pipe(v.number(), v.integer())),
  unify_application_id: v.optional(v.string()),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  utm_campaign: v.optional(v.string()),
  website: v.optional(v.string()),
  zaps_menu_title: v.optional(v.string()),
  zaps_page_enabled: v.optional(v.boolean()),
})

export type Ecosystem = v.InferOutput<typeof EcosystemSchema>

export const LinksSchema = v.pipe(
  v.object({
    current: v.pipe(
      v.string(),
      v.description('Link to navigate to the current page through the API'),
      v.metadata({ examples: ['https://api.apideck.com/ecosystem/123abc/listings'] }),
    ),
    next: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: [
            'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjM',
          ],
        }),
      ),
    ),
    previous: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to navigate to the previous page through the API'),
        v.metadata({
          examples: [
            'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
          ],
        }),
      ),
    ),
  }),
  v.description('Links to navigate to previous or next pages through the API'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      cursors: v.pipe(
        v.partial(
          v.object({
            current: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the current page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjI='] }),
            ),
            next: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the next page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjM='] }),
            ),
            previous: v.pipe(
              v.nullable(v.string()),
              v.description('Cursor to navigate to the previous page of results through the API'),
              v.metadata({ examples: ['em9oby1jcm06OnBhZ2U6OjE='] }),
            ),
          }),
        ),
        v.description('Cursors to navigate to previous or next pages through the API'),
      ),
      items_on_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items returned in the data property of the response'),
        v.metadata({ examples: [50] }),
      ),
    }),
  ),
  v.description('Response metadata'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const GetCategoriesResponseSchema = v.object({
  data: v.array(CategorySchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCategoriesResponse = v.InferOutput<typeof GetCategoriesResponseSchema>

export const GetCategoryResponseSchema = v.object({
  data: CategorySchema,
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCategoryResponse = v.InferOutput<typeof GetCategoryResponseSchema>

export const GetCollectionResponseSchema = v.object({
  data: CollectionSchema,
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionResponse = v.InferOutput<typeof GetCollectionResponseSchema>

export const GetCollectionsResponseSchema = v.object({
  data: v.array(CollectionSchema),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetCollectionsResponse = v.InferOutput<typeof GetCollectionsResponseSchema>

export const GetEcosystemResponseSchema = v.object({
  data: EcosystemSchema,
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetEcosystemResponse = v.InferOutput<typeof GetEcosystemResponseSchema>

export const MediaSchema = v.strictObject({
  caption: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Media'] }))),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  sequence: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  translations: v.optional(TranslationsSchema),
  type: v.optional(v.picklist(['SCREENSHOT', 'VIDEO'])),
  url: v.string(),
})

export type Media = v.InferOutput<typeof MediaSchema>

export const PartnerSchema = v.strictObject({
  company: v.string(),
  contacts: v.optional(v.array(ContactSchema)),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  icon: v.optional(FileSchema),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  listed: v.optional(v.string()),
  twitter: v.optional(v.string()),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  website: v.optional(v.string()),
})

export type Partner = v.InferOutput<typeof PartnerSchema>

export const ProductSchema = v.strictObject({
  count: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  description: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  logo: v.optional(FileSchema),
  name: v.string(),
  sequence: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] }))),
  slug: v.string(),
  translations: v.optional(TranslationsSchema),
  visible: v.boolean(),
})

export type Product = v.InferOutput<typeof ProductSchema>

export const ScreenshotSchema = v.partial(
  v.strictObject({
    caption: v.pipe(v.string(), v.metadata({ examples: ['Screenshot'] })),
    file: FileSchema,
    id: v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true })),
    translations: TranslationsSchema,
  }),
)

export type Screenshot = v.InferOutput<typeof ScreenshotSchema>

export const ListingSchema = v.strictObject({
  automate_id: v.optional(v.string()),
  blendr_id: v.optional(v.string()),
  card_background_color: v.optional(v.string()),
  card_background_image: v.optional(FileSchema),
  categories: v.optional(v.array(CategorySchema)),
  cloud_service_id: v.optional(v.string()),
  collections: v.optional(v.array(CollectionSchema)),
  combidesk_id: v.optional(v.string()),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  description: v.optional(v.string()),
  detail_page_disabled: v.optional(v.boolean()),
  external_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  features: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
  integromat_id: v.optional(v.string()),
  logo: v.optional(LogoSchema),
  media: v.optional(v.array(MediaSchema)),
  meta_tag_description: v.optional(v.string()),
  meta_tag_keywords: v.optional(v.string()),
  meta_tag_title: v.optional(v.string()),
  microsoft_flow_id: v.optional(v.string()),
  name: v.string(),
  native_integration: v.optional(v.boolean()),
  native_integration_link: v.optional(v.string()),
  partner: v.optional(PartnerSchema),
  piesync_id: v.optional(v.string()),
  pricing: v.optional(v.string()),
  products: v.optional(v.array(ProductSchema)),
  published: v.optional(v.boolean()),
  published_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  screenshots: v.optional(v.array(ScreenshotSchema)),
  segment_id: v.optional(v.string()),
  slug: v.string(),
  sticky: v.optional(v.boolean()),
  tag_line: v.optional(v.string()),
  third_party_integration: v.optional(v.boolean()),
  third_party_integration_link: v.optional(v.string()),
  translations: v.optional(TranslationsSchema),
  tray_io_id: v.optional(v.string()),
  unify_connector_id: v.optional(v.string()),
  upcoming: v.optional(v.boolean()),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ readOnly: true }),
    ),
  ),
  zapier_id: v.optional(v.string()),
})

export type Listing = v.InferOutput<typeof ListingSchema>

export const GetListingResponseSchema = v.object({
  data: ListingSchema,
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetListingResponse = v.InferOutput<typeof GetListingResponseSchema>

export const GetListingsResponseSchema = v.object({
  data: v.array(ListingSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetListingsResponse = v.InferOutput<typeof GetListingsResponseSchema>

export const GetProductResponseSchema = v.object({
  data: ProductSchema,
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetProductResponse = v.InferOutput<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = v.object({
  data: v.array(ProductSchema),
  links: v.optional(LinksSchema),
  meta: v.optional(MetaSchema),
  status: v.pipe(
    v.string(),
    v.description('HTTP Response Status'),
    v.metadata({ examples: ['OK'] }),
  ),
  status_code: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP Response Status Code'),
    v.metadata({ examples: [200] }),
  ),
})

export type GetProductsResponse = v.InferOutput<typeof GetProductsResponseSchema>

export const CursorParamsSchema = v.nullable(v.string())
export const EcosystemIdParamsSchema = v.string()
export const ExternalIdParamsSchema = v.string()
export const IdParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(200),
    ),
    '50',
  ),
  v.metadata({ default: 50 }),
)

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
  param: v.object({ ecosystem_id: v.string() }),
  response: GetEcosystemResponseSchema,
})

export const getEcosystemsEcosystemIdCategoriesHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string() }),
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: GetCategoriesResponseSchema,
})

export const getEcosystemsEcosystemIdCategoriesIdHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  response: GetCategoryResponseSchema,
})

export const getEcosystemsEcosystemIdCategoriesIdListingsHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: GetListingsResponseSchema,
})

export const getEcosystemsEcosystemIdCollectionsHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string() }),
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: GetCollectionsResponseSchema,
})

export const getEcosystemsEcosystemIdCollectionsIdHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  response: GetCollectionResponseSchema,
})

export const getEcosystemsEcosystemIdCollectionsIdListingsHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: GetListingsResponseSchema,
})

export const getEcosystemsEcosystemIdListingsHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string() }),
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    external_id: v.optional(v.string()),
  }),
  response: GetListingsResponseSchema,
})

export const getEcosystemsEcosystemIdListingsIdHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  response: GetListingResponseSchema,
})

export const getEcosystemsEcosystemIdProductsHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string() }),
  response: GetProductsResponseSchema,
})

export const getEcosystemsEcosystemIdProductsIdHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  response: GetProductResponseSchema,
})

export const getEcosystemsEcosystemIdProductsIdListingsHandler = defineHandler({
  param: v.object({ ecosystem_id: v.string(), id: v.string() }),
  query: v.object({
    cursor: v.optional(v.nullable(v.string())),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(200),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
  response: GetListingsResponseSchema,
})
