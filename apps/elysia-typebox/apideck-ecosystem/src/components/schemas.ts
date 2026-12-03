import { t } from 'elysia'

export const CTASettingsSchema = t.Object(
  {
    background_color: t.Optional(t.String()),
    button_background_color: t.Optional(t.String()),
    button_color: t.Optional(t.String()),
    button_label: t.Optional(t.String()),
    button_link: t.Optional(t.String()),
    color: t.Optional(t.String()),
    description: t.Optional(t.String()),
    enabled: t.Optional(t.Boolean()),
    title: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const CardSettingsSchema = t.Object(
  {
    background_color: t.Optional(t.String()),
    border_color: t.Optional(t.String()),
    border_radius: t.Optional(t.String()),
    border_size: t.Optional(t.String()),
    color: t.Optional(t.String()),
    columns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    description_lines: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    icon_border_radius: t.Optional(t.String()),
    icon_shadow_enabled: t.Optional(t.Boolean()),
    icon_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    shadow_enabled: t.Optional(t.Boolean()),
    show_action: t.Optional(t.Boolean()),
    show_badges: t.Optional(t.Boolean()),
    show_category: t.Optional(t.Boolean()),
    show_description: t.Optional(t.Boolean()),
    style: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const LogoSchema = t.Object(
  {
    content_type: t.Optional(t.String()),
    id: t.Optional(t.String()),
    type: t.Optional(t.UnionEnum(['LOGO', 'BANNER', 'SCREENSHOT'], { default: undefined })),
    url: t.String(),
  },
  { additionalProperties: false },
)

export const TranslationSchema = t.Object({
  key: t.String(),
  locale: t.String(),
  value: t.Optional(t.String()),
})

export const TranslationsSchema = t.Union([t.Array(TranslationSchema), t.Null()])

export const CategorySchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.Optional(t.String()),
    id: t.Optional(t.String()),
    listing_description_text_template: t.Optional(t.String()),
    listing_features_text_template: t.Optional(t.String()),
    listing_pricing_text_template: t.Optional(t.String()),
    logo: t.Optional(LogoSchema),
    name: t.String(),
    slug: t.String(),
    translations: t.Optional(TranslationsSchema),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  },
  { additionalProperties: false },
)

export const FileSchema = t.Object({
  content_type: t.Optional(t.String({ example: 'application/jpeg' })),
  created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
  type: t.Optional(t.UnionEnum(['LOGO', 'BANNER', 'SCREENSHOT'], { default: undefined })),
  updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
  url: t.String(),
})

export const CollectionSchema = t.Object(
  {
    card_background_color: t.Optional(t.String()),
    card_background_image: t.Optional(FileSchema),
    card_columns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    card_style: t.Optional(t.String()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    description: t.Optional(t.String()),
    hidden_from_homepage: t.Optional(t.Boolean()),
    id: t.Optional(t.String()),
    logo: t.Optional(FileSchema),
    name: t.String(),
    sequence: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    show_max_items_homepage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    slug: t.String(),
    translations: t.Optional(TranslationsSchema),
    visible: t.Boolean(),
  },
  { additionalProperties: false },
)

export const ContactSchema = t.Object({
  email: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
  last_name: t.Optional(t.String()),
  linked_in: t.Optional(t.String()),
  name: t.String(),
  role: t.Optional(t.String()),
  twitter: t.Optional(t.String()),
})

export const CustomSettingsSchema = t.Object(
  {
    css: t.Optional(t.String()),
    css_link: t.Optional(t.String()),
    domain: t.Optional(t.String()),
    html_footer: t.Optional(t.String()),
    html_nav: t.Optional(t.String()),
    java_script_link: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const IntegrationSettingsSchema = t.Object(
  {
    albacross_id: t.Optional(t.String()),
    automate_enabled: t.Optional(t.Boolean()),
    blendr_enabled: t.Optional(t.Boolean()),
    combidesk_enabled: t.Optional(t.Boolean()),
    crisp_id: t.Optional(t.String()),
    drift_id: t.Optional(t.String()),
    google_analytics_id: t.Optional(t.String()),
    google_tag_manager_id: t.Optional(t.String()),
    heap_id: t.Optional(t.String()),
    hubspot_portal_id: t.Optional(t.String()),
    integromat_enabled: t.Optional(t.Boolean()),
    intercom_app_id: t.Optional(t.String()),
    iubenda_cookie_policy_id: t.Optional(t.String()),
    iubenda_site_id: t.Optional(t.String()),
    journy_io_domain: t.Optional(t.String()),
    journy_io_id: t.Optional(t.String()),
    livechat_id: t.Optional(t.String()),
    metomic_id: t.Optional(t.String()),
    microsoft_flow_enabled: t.Optional(t.Boolean()),
    microsoft_flow_id: t.Optional(t.String()),
    onetrust_id: t.Optional(t.String()),
    piesync_enabled: t.Optional(t.Boolean()),
    segment_enabled: t.Optional(t.Boolean()),
    segment_id: t.Optional(t.String()),
    tray_io_enabled: t.Optional(t.Boolean()),
    zapier_beta_link: t.Optional(t.String()),
    zapier_enabled: t.Optional(t.Boolean()),
    zapier_id: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const LeadFormSettingsSchema = t.Object(
  {
    capture_form_enabled: t.Optional(t.Boolean()),
    first_name_field_enabled: t.Optional(t.Boolean()),
    first_name_field_required: t.Optional(t.Boolean()),
    integration_enabled: t.Optional(t.Boolean()),
    last_name_field_enabled: t.Optional(t.Boolean()),
    last_name_field_required: t.Optional(t.Boolean()),
    telephone_field_enabled: t.Optional(t.Boolean()),
    telephone_field_required: t.Optional(t.Boolean()),
    work_email_validation: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const ListingSettingsSchema = t.Object(
  {
    description_text_template: t.Optional(t.String()),
    description_title: t.Optional(t.String()),
    features_text_template: t.Optional(t.String()),
    features_title: t.Optional(t.String()),
    install_button_label: t.Optional(t.String()),
    name_postfix: t.Optional(t.String()),
    naming: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
    native_integration_link: t.Optional(t.String()),
    pricing_disabled: t.Optional(t.Boolean()),
    pricing_text_template: t.Optional(t.String()),
    pricing_title: t.Optional(t.String()),
    sidebar_position: t.Optional(
      t.UnionEnum(['TOP', 'LEFT', 'RIGHT', 'HIDDEN'], { default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const MastheadSettingsSchema = t.Object(
  {
    background: t.Optional(t.String()),
    background_color: t.Optional(t.String()),
    color: t.Optional(t.String()),
    columns: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    description: t.Optional(t.String()),
    title: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const MetaTagSettingsSchema = t.Object(
  {
    description: t.Optional(t.String()),
    description_category_page: t.Optional(t.String()),
    description_collection_page: t.Optional(t.String()),
    description_listing_page: t.Optional(t.String()),
    keywords: t.Optional(t.String()),
    title: t.Optional(t.String()),
    title_postfix: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const EcosystemSchema = t.Object(
  {
    about: t.Optional(t.String()),
    alternatives_background_color: t.Optional(t.String()),
    alternatives_color: t.Optional(t.String()),
    attribution: t.Optional(t.Boolean()),
    body_background_color: t.Optional(t.String()),
    body_button_background_color: t.Optional(t.String()),
    body_button_color: t.Optional(t.String()),
    body_color: t.Optional(t.String()),
    body_link_color: t.Optional(t.String()),
    card_settings: t.Optional(CardSettingsSchema),
    categories_count_badge: t.Optional(t.Boolean()),
    categories_show_max_items: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    collections_count_badge: t.Optional(t.Boolean()),
    collections_title: t.Optional(t.String()),
    create_link: t.Optional(t.String()),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    cta_settings: t.Optional(CTASettingsSchema),
    custom_domain: t.Optional(t.String()),
    custom_settings: t.Optional(CustomSettingsSchema),
    detail_pages_enabled: t.Optional(t.Boolean()),
    footer_background_color: t.Optional(t.String()),
    footer_color: t.Optional(t.String()),
    google_site_verification_id: t.Optional(t.String()),
    hide_install_buttons: t.Optional(t.Boolean()),
    home_page_collection_category_cards: t.Optional(t.Boolean()),
    home_page_show_all_listings: t.Optional(t.Boolean()),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    installation_request_flow_enabled: t.Optional(t.Boolean()),
    integration_settings: t.Optional(IntegrationSettingsSchema),
    is_published: t.Boolean(),
    lead_form_settings: t.Optional(LeadFormSettingsSchema),
    listing_settings: t.Optional(ListingSettingsSchema),
    masthead_settings: t.Optional(MastheadSettingsSchema),
    menu_position: t.Optional(
      t.UnionEnum(['TOP', 'LEFT', 'RIGHT', 'HIDDEN'], { default: undefined }),
    ),
    menu_style: t.Optional(t.UnionEnum(['LIST', 'PILL', 'FILTER'], { default: undefined })),
    meta_tag_settings: t.Optional(MetaTagSettingsSchema),
    name: t.String(),
    navigation_background_color: t.Optional(t.String()),
    navigation_color: t.Optional(t.String()),
    navigation_logo_post_fix: t.Optional(t.String()),
    navigation_mobile_menu_type: t.Optional(t.UnionEnum(['ICON', 'TEXT'], { default: undefined })),
    navigation_sticky: t.Optional(t.Boolean()),
    primary_color: t.Optional(t.String()),
    privacy_link: t.Optional(t.String()),
    request_link: t.Optional(t.String()),
    shadow_page_description: t.Optional(t.String()),
    shadow_pages_enabled: t.Optional(t.Boolean()),
    show_attribution_badge: t.Optional(t.Boolean()),
    show_requested_listings: t.Optional(t.Boolean()),
    slug: t.String(),
    terms_link: t.Optional(t.String()),
    total_published_listings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    unify_application_id: t.Optional(t.String()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    utm_campaign: t.Optional(t.String()),
    website: t.Optional(t.String()),
    zaps_menu_title: t.Optional(t.String()),
    zaps_page_enabled: t.Optional(t.Boolean()),
  },
  { additionalProperties: false },
)

export const LinksSchema = t.Object(
  {
    current: t.String({
      example: 'https://api.apideck.com/ecosystem/123abc/listings',
      description: 'Link to navigate to the current page through the API',
    }),
    next: t.Optional(
      t.String({
        example: 'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjM',
        description: 'Link to navigate to the previous page through the API',
      }),
    ),
    previous: t.Optional(
      t.String({
        example:
          'https://api.apideck.com/ecosystem/123abc/listings?cursor=em9oby1jcm06OnBhZ2U6OjE%3D',
        description: 'Link to navigate to the previous page through the API',
      }),
    ),
  },
  { description: 'Links to navigate to previous or next pages through the API' },
)

export const MetaSchema = t.Object(
  {
    cursors: t.Optional(
      t.Object(
        {
          current: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjI=',
                description: 'Cursor to navigate to the current page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          next: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjM=',
                description: 'Cursor to navigate to the next page of results through the API',
              }),
              t.Null(),
            ]),
          ),
          previous: t.Optional(
            t.Union([
              t.String({
                example: 'em9oby1jcm06OnBhZ2U6OjE=',
                description: 'Cursor to navigate to the previous page of results through the API',
              }),
              t.Null(),
            ]),
          ),
        },
        { description: 'Cursors to navigate to previous or next pages through the API' },
      ),
    ),
    items_on_page: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 50,
        description: 'Number of items returned in the data property of the response',
      }),
    ),
  },
  { description: 'Response metadata' },
)

export const GetCategoriesResponseSchema = t.Object({
  data: t.Array(CategorySchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCategoryResponseSchema = t.Object({
  data: CategorySchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCollectionResponseSchema = t.Object({
  data: CollectionSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetCollectionsResponseSchema = t.Object({
  data: t.Array(CollectionSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetEcosystemResponseSchema = t.Object({
  data: EcosystemSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const MediaSchema = t.Object(
  {
    caption: t.Optional(t.String({ example: 'Media' })),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    sequence: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    translations: t.Optional(TranslationsSchema),
    type: t.Optional(t.UnionEnum(['SCREENSHOT', 'VIDEO'], { default: undefined })),
    url: t.String(),
  },
  { additionalProperties: false },
)

export const PartnerSchema = t.Object(
  {
    company: t.String(),
    contacts: t.Optional(t.Array(ContactSchema)),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    icon: t.Optional(FileSchema),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    listed: t.Optional(t.String()),
    twitter: t.Optional(t.String()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    website: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const ProductSchema = t.Object(
  {
    count: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    description: t.Optional(t.String()),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    logo: t.Optional(FileSchema),
    name: t.String(),
    sequence: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    slug: t.String(),
    translations: t.Optional(TranslationsSchema),
    visible: t.Boolean(),
  },
  { additionalProperties: false },
)

export const ScreenshotSchema = t.Object(
  {
    caption: t.Optional(t.String({ example: 'Screenshot' })),
    file: t.Optional(FileSchema),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    translations: t.Optional(TranslationsSchema),
  },
  { additionalProperties: false },
)

export const ListingSchema = t.Object(
  {
    automate_id: t.Optional(t.String()),
    blendr_id: t.Optional(t.String()),
    card_background_color: t.Optional(t.String()),
    card_background_image: t.Optional(FileSchema),
    categories: t.Optional(t.Array(CategorySchema)),
    cloud_service_id: t.Optional(t.String()),
    collections: t.Optional(t.Array(CollectionSchema)),
    combidesk_id: t.Optional(t.String()),
    created_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    description: t.Optional(t.String()),
    detail_page_disabled: t.Optional(t.Boolean()),
    external_id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    features: t.Optional(t.String()),
    id: t.ReadonlyOptional(t.String({ example: '12345', readOnly: true })),
    integromat_id: t.Optional(t.String()),
    logo: t.Optional(LogoSchema),
    media: t.Optional(t.Array(MediaSchema)),
    meta_tag_description: t.Optional(t.String()),
    meta_tag_keywords: t.Optional(t.String()),
    meta_tag_title: t.Optional(t.String()),
    microsoft_flow_id: t.Optional(t.String()),
    name: t.String(),
    native_integration: t.Optional(t.Boolean()),
    native_integration_link: t.Optional(t.String()),
    partner: t.Optional(PartnerSchema),
    piesync_id: t.Optional(t.String()),
    pricing: t.Optional(t.String()),
    products: t.Optional(t.Array(ProductSchema)),
    published: t.Optional(t.Boolean()),
    published_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    screenshots: t.Optional(t.Array(ScreenshotSchema)),
    segment_id: t.Optional(t.String()),
    slug: t.String(),
    sticky: t.Optional(t.Boolean()),
    tag_line: t.Optional(t.String()),
    third_party_integration: t.Optional(t.Boolean()),
    third_party_integration_link: t.Optional(t.String()),
    translations: t.Optional(TranslationsSchema),
    tray_io_id: t.Optional(t.String()),
    unify_connector_id: t.Optional(t.String()),
    upcoming: t.Optional(t.Boolean()),
    updated_at: t.ReadonlyOptional(t.Date({ readOnly: true })),
    zapier_id: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const GetListingResponseSchema = t.Object({
  data: ListingSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetListingsResponseSchema = t.Object({
  data: t.Array(ListingSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetProductResponseSchema = t.Object({
  data: ProductSchema,
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})

export const GetProductsResponseSchema = t.Object({
  data: t.Array(ProductSchema),
  links: t.Optional(LinksSchema),
  meta: t.Optional(MetaSchema),
  status: t.String({ example: 'OK', description: 'HTTP Response Status' }),
  status_code: t.Integer({
    maximum: 9007199254740991,
    example: 200,
    description: 'HTTP Response Status Code',
  }),
})
