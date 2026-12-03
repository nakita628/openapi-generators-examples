import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CTASettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    background_color: Schema.optionalKey(Schema.String),
    button_background_color: Schema.optionalKey(Schema.String),
    button_color: Schema.optionalKey(Schema.String),
    button_label: Schema.optionalKey(Schema.String),
    button_link: Schema.optionalKey(Schema.String),
    color: Schema.optionalKey(Schema.String),
    description: Schema.optionalKey(Schema.String),
    enabled: Schema.optionalKey(Schema.Boolean),
    title: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'background_color',
        'button_background_color',
        'button_color',
        'button_label',
        'button_link',
        'color',
        'description',
        'enabled',
        'title',
      ].includes(key),
    ),
  ),
)

export type CTASettings = Schema.Schema.Type<typeof CTASettingsSchema>

export const CardSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    background_color: Schema.optionalKey(Schema.String),
    border_color: Schema.optionalKey(Schema.String),
    border_radius: Schema.optionalKey(Schema.String),
    border_size: Schema.optionalKey(Schema.String),
    color: Schema.optionalKey(Schema.String),
    columns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    description_lines: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    icon_border_radius: Schema.optionalKey(Schema.String),
    icon_shadow_enabled: Schema.optionalKey(Schema.Boolean),
    icon_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    shadow_enabled: Schema.optionalKey(Schema.Boolean),
    show_action: Schema.optionalKey(Schema.Boolean),
    show_badges: Schema.optionalKey(Schema.Boolean),
    show_category: Schema.optionalKey(Schema.Boolean),
    show_description: Schema.optionalKey(Schema.Boolean),
    style: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'background_color',
        'border_color',
        'border_radius',
        'border_size',
        'color',
        'columns',
        'description_lines',
        'icon_border_radius',
        'icon_shadow_enabled',
        'icon_size',
        'shadow_enabled',
        'show_action',
        'show_badges',
        'show_category',
        'show_description',
        'style',
      ].includes(key),
    ),
  ),
)

export type CardSettings = Schema.Schema.Type<typeof CardSettingsSchema>

export const LogoSchema = Schema.StructWithRest(
  Schema.Struct({
    content_type: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    type: Schema.optionalKey(Schema.Literals(['LOGO', 'BANNER', 'SCREENSHOT'])),
    url: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['content_type', 'id', 'type', 'url'].includes(key)),
  ),
)

export type Logo = Schema.Schema.Type<typeof LogoSchema>

export const TranslationSchema = Schema.Struct({
  key: Schema.String,
  locale: Schema.String,
  value: Schema.optionalKey(Schema.String),
})

export type Translation = Schema.Schema.Type<typeof TranslationSchema>

export const TranslationsSchema = Schema.NullOr(Schema.Array(TranslationSchema))

export type Translations = Schema.Schema.Type<typeof TranslationsSchema>

export const CategorySchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(Schema.String),
    listing_description_text_template: Schema.optionalKey(Schema.String),
    listing_features_text_template: Schema.optionalKey(Schema.String),
    listing_pricing_text_template: Schema.optionalKey(Schema.String),
    logo: Schema.optionalKey(LogoSchema),
    name: Schema.String,
    slug: Schema.String,
    translations: Schema.optionalKey(TranslationsSchema),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'count',
        'created_at',
        'description',
        'id',
        'listing_description_text_template',
        'listing_features_text_template',
        'listing_pricing_text_template',
        'logo',
        'name',
        'slug',
        'translations',
        'updated_at',
      ].includes(key),
    ),
  ),
)

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const FileSchema = Schema.Struct({
  content_type: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['application/jpeg'] }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true })),
  type: Schema.optionalKey(Schema.Literals(['LOGO', 'BANNER', 'SCREENSHOT'])),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  url: Schema.String,
})

export type File = Schema.Schema.Type<typeof FileSchema>

export const CollectionSchema = Schema.StructWithRest(
  Schema.Struct({
    card_background_color: Schema.optionalKey(Schema.String),
    card_background_image: Schema.optionalKey(FileSchema),
    card_columns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    card_style: Schema.optionalKey(Schema.String),
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    description: Schema.optionalKey(Schema.String),
    hidden_from_homepage: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(Schema.String),
    logo: Schema.optionalKey(FileSchema),
    name: Schema.String,
    sequence: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    show_max_items_homepage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    slug: Schema.String,
    translations: Schema.optionalKey(TranslationsSchema),
    visible: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'card_background_color',
        'card_background_image',
        'card_columns',
        'card_style',
        'count',
        'description',
        'hidden_from_homepage',
        'id',
        'logo',
        'name',
        'sequence',
        'show_max_items_homepage',
        'slug',
        'translations',
        'visible',
      ].includes(key),
    ),
  ),
)

export type Collection = Schema.Schema.Type<typeof CollectionSchema>

export const ContactSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true })),
  last_name: Schema.optionalKey(Schema.String),
  linked_in: Schema.optionalKey(Schema.String),
  name: Schema.String,
  role: Schema.optionalKey(Schema.String),
  twitter: Schema.optionalKey(Schema.String),
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const CustomSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    css: Schema.optionalKey(Schema.String),
    css_link: Schema.optionalKey(Schema.String),
    domain: Schema.optionalKey(Schema.String),
    html_footer: Schema.optionalKey(Schema.String),
    html_nav: Schema.optionalKey(Schema.String),
    java_script_link: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['css', 'css_link', 'domain', 'html_footer', 'html_nav', 'java_script_link'].includes(key),
    ),
  ),
)

export type CustomSettings = Schema.Schema.Type<typeof CustomSettingsSchema>

export const IntegrationSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    albacross_id: Schema.optionalKey(Schema.String),
    automate_enabled: Schema.optionalKey(Schema.Boolean),
    blendr_enabled: Schema.optionalKey(Schema.Boolean),
    combidesk_enabled: Schema.optionalKey(Schema.Boolean),
    crisp_id: Schema.optionalKey(Schema.String),
    drift_id: Schema.optionalKey(Schema.String),
    google_analytics_id: Schema.optionalKey(Schema.String),
    google_tag_manager_id: Schema.optionalKey(Schema.String),
    heap_id: Schema.optionalKey(Schema.String),
    hubspot_portal_id: Schema.optionalKey(Schema.String),
    integromat_enabled: Schema.optionalKey(Schema.Boolean),
    intercom_app_id: Schema.optionalKey(Schema.String),
    iubenda_cookie_policy_id: Schema.optionalKey(Schema.String),
    iubenda_site_id: Schema.optionalKey(Schema.String),
    journy_io_domain: Schema.optionalKey(Schema.String),
    journy_io_id: Schema.optionalKey(Schema.String),
    livechat_id: Schema.optionalKey(Schema.String),
    metomic_id: Schema.optionalKey(Schema.String),
    microsoft_flow_enabled: Schema.optionalKey(Schema.Boolean),
    microsoft_flow_id: Schema.optionalKey(Schema.String),
    onetrust_id: Schema.optionalKey(Schema.String),
    piesync_enabled: Schema.optionalKey(Schema.Boolean),
    segment_enabled: Schema.optionalKey(Schema.Boolean),
    segment_id: Schema.optionalKey(Schema.String),
    tray_io_enabled: Schema.optionalKey(Schema.Boolean),
    zapier_beta_link: Schema.optionalKey(Schema.String),
    zapier_enabled: Schema.optionalKey(Schema.Boolean),
    zapier_id: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'albacross_id',
        'automate_enabled',
        'blendr_enabled',
        'combidesk_enabled',
        'crisp_id',
        'drift_id',
        'google_analytics_id',
        'google_tag_manager_id',
        'heap_id',
        'hubspot_portal_id',
        'integromat_enabled',
        'intercom_app_id',
        'iubenda_cookie_policy_id',
        'iubenda_site_id',
        'journy_io_domain',
        'journy_io_id',
        'livechat_id',
        'metomic_id',
        'microsoft_flow_enabled',
        'microsoft_flow_id',
        'onetrust_id',
        'piesync_enabled',
        'segment_enabled',
        'segment_id',
        'tray_io_enabled',
        'zapier_beta_link',
        'zapier_enabled',
        'zapier_id',
      ].includes(key),
    ),
  ),
)

export type IntegrationSettings = Schema.Schema.Type<typeof IntegrationSettingsSchema>

export const LeadFormSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    capture_form_enabled: Schema.optionalKey(Schema.Boolean),
    first_name_field_enabled: Schema.optionalKey(Schema.Boolean),
    first_name_field_required: Schema.optionalKey(Schema.Boolean),
    integration_enabled: Schema.optionalKey(Schema.Boolean),
    last_name_field_enabled: Schema.optionalKey(Schema.Boolean),
    last_name_field_required: Schema.optionalKey(Schema.Boolean),
    telephone_field_enabled: Schema.optionalKey(Schema.Boolean),
    telephone_field_required: Schema.optionalKey(Schema.Boolean),
    work_email_validation: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'capture_form_enabled',
        'first_name_field_enabled',
        'first_name_field_required',
        'integration_enabled',
        'last_name_field_enabled',
        'last_name_field_required',
        'telephone_field_enabled',
        'telephone_field_required',
        'work_email_validation',
      ].includes(key),
    ),
  ),
)

export type LeadFormSettings = Schema.Schema.Type<typeof LeadFormSettingsSchema>

export const ListingSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    description_text_template: Schema.optionalKey(Schema.String),
    description_title: Schema.optionalKey(Schema.String),
    features_text_template: Schema.optionalKey(Schema.String),
    features_title: Schema.optionalKey(Schema.String),
    install_button_label: Schema.optionalKey(Schema.String),
    name_postfix: Schema.optionalKey(Schema.String),
    naming: Schema.optionalKey(
      Schema.Literals([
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
    ),
    native_integration_link: Schema.optionalKey(Schema.String),
    pricing_disabled: Schema.optionalKey(Schema.Boolean),
    pricing_text_template: Schema.optionalKey(Schema.String),
    pricing_title: Schema.optionalKey(Schema.String),
    sidebar_position: Schema.optionalKey(Schema.Literals(['TOP', 'LEFT', 'RIGHT', 'HIDDEN'])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'description_text_template',
        'description_title',
        'features_text_template',
        'features_title',
        'install_button_label',
        'name_postfix',
        'naming',
        'native_integration_link',
        'pricing_disabled',
        'pricing_text_template',
        'pricing_title',
        'sidebar_position',
      ].includes(key),
    ),
  ),
)

export type ListingSettings = Schema.Schema.Type<typeof ListingSettingsSchema>

export const MastheadSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    background: Schema.optionalKey(Schema.String),
    background_color: Schema.optionalKey(Schema.String),
    color: Schema.optionalKey(Schema.String),
    columns: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    description: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['background', 'background_color', 'color', 'columns', 'description', 'title'].includes(key),
    ),
  ),
)

export type MastheadSettings = Schema.Schema.Type<typeof MastheadSettingsSchema>

export const MetaTagSettingsSchema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.optionalKey(Schema.String),
    description_category_page: Schema.optionalKey(Schema.String),
    description_collection_page: Schema.optionalKey(Schema.String),
    description_listing_page: Schema.optionalKey(Schema.String),
    keywords: Schema.optionalKey(Schema.String),
    title: Schema.optionalKey(Schema.String),
    title_postfix: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'description',
        'description_category_page',
        'description_collection_page',
        'description_listing_page',
        'keywords',
        'title',
        'title_postfix',
      ].includes(key),
    ),
  ),
)

export type MetaTagSettings = Schema.Schema.Type<typeof MetaTagSettingsSchema>

export const EcosystemSchema = Schema.StructWithRest(
  Schema.Struct({
    about: Schema.optionalKey(Schema.String),
    alternatives_background_color: Schema.optionalKey(Schema.String),
    alternatives_color: Schema.optionalKey(Schema.String),
    attribution: Schema.optionalKey(Schema.Boolean),
    body_background_color: Schema.optionalKey(Schema.String),
    body_button_background_color: Schema.optionalKey(Schema.String),
    body_button_color: Schema.optionalKey(Schema.String),
    body_color: Schema.optionalKey(Schema.String),
    body_link_color: Schema.optionalKey(Schema.String),
    card_settings: Schema.optionalKey(CardSettingsSchema),
    categories_count_badge: Schema.optionalKey(Schema.Boolean),
    categories_show_max_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    collections_count_badge: Schema.optionalKey(Schema.Boolean),
    collections_title: Schema.optionalKey(Schema.String),
    create_link: Schema.optionalKey(Schema.String),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    cta_settings: Schema.optionalKey(CTASettingsSchema),
    custom_domain: Schema.optionalKey(Schema.String),
    custom_settings: Schema.optionalKey(CustomSettingsSchema),
    detail_pages_enabled: Schema.optionalKey(Schema.Boolean),
    footer_background_color: Schema.optionalKey(Schema.String),
    footer_color: Schema.optionalKey(Schema.String),
    google_site_verification_id: Schema.optionalKey(Schema.String),
    hide_install_buttons: Schema.optionalKey(Schema.Boolean),
    home_page_collection_category_cards: Schema.optionalKey(Schema.Boolean),
    home_page_show_all_listings: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    installation_request_flow_enabled: Schema.optionalKey(Schema.Boolean),
    integration_settings: Schema.optionalKey(IntegrationSettingsSchema),
    is_published: Schema.Boolean,
    lead_form_settings: Schema.optionalKey(LeadFormSettingsSchema),
    listing_settings: Schema.optionalKey(ListingSettingsSchema),
    masthead_settings: Schema.optionalKey(MastheadSettingsSchema),
    menu_position: Schema.optionalKey(Schema.Literals(['TOP', 'LEFT', 'RIGHT', 'HIDDEN'])),
    menu_style: Schema.optionalKey(Schema.Literals(['LIST', 'PILL', 'FILTER'])),
    meta_tag_settings: Schema.optionalKey(MetaTagSettingsSchema),
    name: Schema.String,
    navigation_background_color: Schema.optionalKey(Schema.String),
    navigation_color: Schema.optionalKey(Schema.String),
    navigation_logo_post_fix: Schema.optionalKey(Schema.String),
    navigation_mobile_menu_type: Schema.optionalKey(Schema.Literals(['ICON', 'TEXT'])),
    navigation_sticky: Schema.optionalKey(Schema.Boolean),
    primary_color: Schema.optionalKey(Schema.String),
    privacy_link: Schema.optionalKey(Schema.String),
    request_link: Schema.optionalKey(Schema.String),
    shadow_page_description: Schema.optionalKey(Schema.String),
    shadow_pages_enabled: Schema.optionalKey(Schema.Boolean),
    show_attribution_badge: Schema.optionalKey(Schema.Boolean),
    show_requested_listings: Schema.optionalKey(Schema.Boolean),
    slug: Schema.String,
    terms_link: Schema.optionalKey(Schema.String),
    total_published_listings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    unify_application_id: Schema.optionalKey(Schema.String),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    utm_campaign: Schema.optionalKey(Schema.String),
    website: Schema.optionalKey(Schema.String),
    zaps_menu_title: Schema.optionalKey(Schema.String),
    zaps_page_enabled: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'about',
        'alternatives_background_color',
        'alternatives_color',
        'attribution',
        'body_background_color',
        'body_button_background_color',
        'body_button_color',
        'body_color',
        'body_link_color',
        'card_settings',
        'categories_count_badge',
        'categories_show_max_items',
        'collections_count_badge',
        'collections_title',
        'create_link',
        'created_at',
        'cta_settings',
        'custom_domain',
        'custom_settings',
        'detail_pages_enabled',
        'footer_background_color',
        'footer_color',
        'google_site_verification_id',
        'hide_install_buttons',
        'home_page_collection_category_cards',
        'home_page_show_all_listings',
        'id',
        'installation_request_flow_enabled',
        'integration_settings',
        'is_published',
        'lead_form_settings',
        'listing_settings',
        'masthead_settings',
        'menu_position',
        'menu_style',
        'meta_tag_settings',
        'name',
        'navigation_background_color',
        'navigation_color',
        'navigation_logo_post_fix',
        'navigation_mobile_menu_type',
        'navigation_sticky',
        'primary_color',
        'privacy_link',
        'request_link',
        'shadow_page_description',
        'shadow_pages_enabled',
        'show_attribution_badge',
        'show_requested_listings',
        'slug',
        'terms_link',
        'total_published_listings',
        'unify_application_id',
        'updated_at',
        'utm_campaign',
        'website',
        'zaps_menu_title',
        'zaps_page_enabled',
      ].includes(key),
    ),
  ),
)

export type Ecosystem = Schema.Schema.Type<typeof EcosystemSchema>

export const LinksSchema = Schema.Struct({
  current: Schema.String.annotate({
    description: 'Link to navigate to the current page through the API',
    jsonSchemaExamples: ['https://api.apideck.com/ecosystem/123abc/listings'],
  }),
  next: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjM',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to navigate to the previous page through the API',
      jsonSchemaExamples: [
        'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
      ],
    }),
  ),
}).annotate({ description: 'Links to navigate to previous or next pages through the API' })

export type Links = Schema.Schema.Type<typeof LinksSchema>

export const MetaSchema = Schema.Struct({
  cursors: Schema.optionalKey(
    Schema.Struct({
      current: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the current page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjI='],
        }),
      ),
      next: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the next page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjM='],
        }),
      ),
      previous: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to navigate to the previous page of results through the API',
          jsonSchemaExamples: ['em9oby1jcm06OnBhZ2U6OjE='],
        }),
      ),
    }).annotate({ description: 'Cursors to navigate to previous or next pages through the API' }),
  ),
  items_on_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of items returned in the data property of the response',
      jsonSchemaExamples: [50],
    }),
  ),
}).annotate({ description: 'Response metadata' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const GetCategoriesResponseSchema = Schema.Struct({
  data: Schema.Array(CategorySchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCategoriesResponse = Schema.Schema.Type<typeof GetCategoriesResponseSchema>

export const GetCategoryResponseSchema = Schema.Struct({
  data: CategorySchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCategoryResponse = Schema.Schema.Type<typeof GetCategoryResponseSchema>

export const GetCollectionResponseSchema = Schema.Struct({
  data: CollectionSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionResponse = Schema.Schema.Type<typeof GetCollectionResponseSchema>

export const GetCollectionsResponseSchema = Schema.Struct({
  data: Schema.Array(CollectionSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetCollectionsResponse = Schema.Schema.Type<typeof GetCollectionsResponseSchema>

export const GetEcosystemResponseSchema = Schema.Struct({
  data: EcosystemSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetEcosystemResponse = Schema.Schema.Type<typeof GetEcosystemResponseSchema>

export const MediaSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Media'] })),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    sequence: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    translations: Schema.optionalKey(TranslationsSchema),
    type: Schema.optionalKey(Schema.Literals(['SCREENSHOT', 'VIDEO'])),
    url: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['caption', 'id', 'sequence', 'translations', 'type', 'url'].includes(key),
    ),
  ),
)

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const PartnerSchema = Schema.StructWithRest(
  Schema.Struct({
    company: Schema.String,
    contacts: Schema.optionalKey(Schema.Array(ContactSchema)),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    icon: Schema.optionalKey(FileSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    listed: Schema.optionalKey(Schema.String),
    twitter: Schema.optionalKey(Schema.String),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    website: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'company',
        'contacts',
        'created_at',
        'icon',
        'id',
        'listed',
        'twitter',
        'updated_at',
        'website',
      ].includes(key),
    ),
  ),
)

export type Partner = Schema.Schema.Type<typeof PartnerSchema>

export const ProductSchema = Schema.StructWithRest(
  Schema.Struct({
    count: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    description: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    logo: Schema.optionalKey(FileSchema),
    name: Schema.String,
    sequence: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    slug: Schema.String,
    translations: Schema.optionalKey(TranslationsSchema),
    visible: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'count',
        'description',
        'id',
        'logo',
        'name',
        'sequence',
        'slug',
        'translations',
        'visible',
      ].includes(key),
    ),
  ),
)

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ScreenshotSchema = Schema.StructWithRest(
  Schema.Struct({
    caption: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Screenshot'] })),
    file: Schema.optionalKey(FileSchema),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    translations: Schema.optionalKey(TranslationsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['caption', 'file', 'id', 'translations'].includes(key)),
  ),
)

export type Screenshot = Schema.Schema.Type<typeof ScreenshotSchema>

export const ListingSchema = Schema.StructWithRest(
  Schema.Struct({
    automate_id: Schema.optionalKey(Schema.String),
    blendr_id: Schema.optionalKey(Schema.String),
    card_background_color: Schema.optionalKey(Schema.String),
    card_background_image: Schema.optionalKey(FileSchema),
    categories: Schema.optionalKey(Schema.Array(CategorySchema)),
    cloud_service_id: Schema.optionalKey(Schema.String),
    collections: Schema.optionalKey(Schema.Array(CollectionSchema)),
    combidesk_id: Schema.optionalKey(Schema.String),
    created_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    description: Schema.optionalKey(Schema.String),
    detail_page_disabled: Schema.optionalKey(Schema.Boolean),
    external_id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    features: Schema.optionalKey(Schema.String),
    id: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['12345'], readOnly: true }),
    ),
    integromat_id: Schema.optionalKey(Schema.String),
    logo: Schema.optionalKey(LogoSchema),
    media: Schema.optionalKey(Schema.Array(MediaSchema)),
    meta_tag_description: Schema.optionalKey(Schema.String),
    meta_tag_keywords: Schema.optionalKey(Schema.String),
    meta_tag_title: Schema.optionalKey(Schema.String),
    microsoft_flow_id: Schema.optionalKey(Schema.String),
    name: Schema.String,
    native_integration: Schema.optionalKey(Schema.Boolean),
    native_integration_link: Schema.optionalKey(Schema.String),
    partner: Schema.optionalKey(PartnerSchema),
    piesync_id: Schema.optionalKey(Schema.String),
    pricing: Schema.optionalKey(Schema.String),
    products: Schema.optionalKey(Schema.Array(ProductSchema)),
    published: Schema.optionalKey(Schema.Boolean),
    published_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    screenshots: Schema.optionalKey(Schema.Array(ScreenshotSchema)),
    segment_id: Schema.optionalKey(Schema.String),
    slug: Schema.String,
    sticky: Schema.optionalKey(Schema.Boolean),
    tag_line: Schema.optionalKey(Schema.String),
    third_party_integration: Schema.optionalKey(Schema.Boolean),
    third_party_integration_link: Schema.optionalKey(Schema.String),
    translations: Schema.optionalKey(TranslationsSchema),
    tray_io_id: Schema.optionalKey(Schema.String),
    unify_connector_id: Schema.optionalKey(Schema.String),
    upcoming: Schema.optionalKey(Schema.Boolean),
    updated_at: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    zapier_id: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'automate_id',
        'blendr_id',
        'card_background_color',
        'card_background_image',
        'categories',
        'cloud_service_id',
        'collections',
        'combidesk_id',
        'created_at',
        'description',
        'detail_page_disabled',
        'external_id',
        'features',
        'id',
        'integromat_id',
        'logo',
        'media',
        'meta_tag_description',
        'meta_tag_keywords',
        'meta_tag_title',
        'microsoft_flow_id',
        'name',
        'native_integration',
        'native_integration_link',
        'partner',
        'piesync_id',
        'pricing',
        'products',
        'published',
        'published_at',
        'screenshots',
        'segment_id',
        'slug',
        'sticky',
        'tag_line',
        'third_party_integration',
        'third_party_integration_link',
        'translations',
        'tray_io_id',
        'unify_connector_id',
        'upcoming',
        'updated_at',
        'zapier_id',
      ].includes(key),
    ),
  ),
)

export type Listing = Schema.Schema.Type<typeof ListingSchema>

export const GetListingResponseSchema = Schema.Struct({
  data: ListingSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetListingResponse = Schema.Schema.Type<typeof GetListingResponseSchema>

export const GetListingsResponseSchema = Schema.Struct({
  data: Schema.Array(ListingSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetListingsResponse = Schema.Schema.Type<typeof GetListingsResponseSchema>

export const GetProductResponseSchema = Schema.Struct({
  data: ProductSchema,
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetProductResponse = Schema.Schema.Type<typeof GetProductResponseSchema>

export const GetProductsResponseSchema = Schema.Struct({
  data: Schema.Array(ProductSchema),
  links: Schema.optionalKey(LinksSchema),
  meta: Schema.optionalKey(MetaSchema),
  status: Schema.String.annotate({
    description: 'HTTP Response Status',
    jsonSchemaExamples: ['OK'],
  }),
  status_code: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP Response Status Code',
    jsonSchemaExamples: [200],
  }),
})

export type GetProductsResponse = Schema.Schema.Type<typeof GetProductsResponseSchema>

export const CursorParamsSchema = Schema.NullOr(Schema.String)
export const EcosystemIdParamsSchema = Schema.String
export const ExternalIdParamsSchema = Schema.String
export const IdParamsSchema = Schema.String
export const LimitParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
  .pipe(Schema.withDecodingDefaultType(Effect.succeed(50)))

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetEcosystemResponseSchema),
})

export const getEcosystemsEcosystemIdCategoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCategoriesResponseSchema),
})

export const getEcosystemsEcosystemIdCategoriesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetCategoryResponseSchema),
})

export const getEcosystemsEcosystemIdCategoriesIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetListingsResponseSchema),
})

export const getEcosystemsEcosystemIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionsResponseSchema),
})

export const getEcosystemsEcosystemIdCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetCollectionResponseSchema),
})

export const getEcosystemsEcosystemIdCollectionsIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetListingsResponseSchema),
})

export const getEcosystemsEcosystemIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      external_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetListingsResponseSchema),
})

export const getEcosystemsEcosystemIdListingsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetListingResponseSchema),
})

export const getEcosystemsEcosystemIdProductsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ ecosystem_id: Schema.String })),
  response: Schema.toStandardSchemaV1(GetProductsResponseSchema),
})

export const getEcosystemsEcosystemIdProductsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(GetProductResponseSchema),
})

export const getEcosystemsEcosystemIdProductsIdListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ ecosystem_id: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(200))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetListingsResponseSchema),
})
