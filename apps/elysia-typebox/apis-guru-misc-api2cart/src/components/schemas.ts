import { t } from 'elysia'

export const A2CDateTimeSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  format: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const AccountCartAddSchema = t.Object({
  '3dcart_access_token': t.Optional(t.String({ description: '3DCart Token' })),
  '3dcart_private_key': t.Optional(t.String({ description: '3DCart Private Key' })),
  '3dcartapi_api_key': t.Optional(t.String({ description: '3DCart API Key' })),
  amazon_access_key_id: t.Optional(t.String({ description: 'Amazon Secret Key Id' })),
  amazon_access_token: t.Optional(
    t.String({
      description:
        'MWS Auth Token. Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  amazon_marketplaces_ids: t.Optional(
    t.String({ description: 'Amazon Marketplace IDs comma separated string' }),
  ),
  amazon_secret_key: t.Optional(t.String({ description: 'Amazon Secret Key' })),
  amazon_seller_id: t.Optional(t.String({ description: 'Amazon Seller ID (Merchant token)' })),
  amazon_sp_api_environment: t.Optional(
    t.String({ description: 'Amazon SP API environment', default: 'production' }),
  ),
  amazon_sp_aws_region: t.UnionEnum(['eu-west-1', 'us-east-1', 'us-west-2'], {
    description: 'Amazon AWS Region',
    default: undefined,
  }),
  amazon_sp_aws_role_arn: t.String({ description: 'Amazon AWS Role ARN' }),
  amazon_sp_aws_user_key_id: t.String({ description: 'Amazon AWS user access key ID' }),
  amazon_sp_aws_user_secret: t.String({ description: 'Amazon AWS user secret access key' }),
  amazon_sp_client_id: t.String({ description: 'Amazon SP API app client id' }),
  amazon_sp_client_secret: t.String({ description: 'Amazon SP API app client secret' }),
  amazon_sp_refresh_token: t.String({ description: 'Amazon SP API OAuth refresh token' }),
  aspdotnetstorefront_api_pass: t.Optional(
    t.String({ description: 'AspDotNetStorefront API Password' }),
  ),
  aspdotnetstorefront_api_user: t.Optional(
    t.String({ description: "It's a AspDotNetStorefront account for which API is available" }),
  ),
  bigcommerceapi_access_token: t.Optional(
    t.String({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  bigcommerceapi_admin_account: t.Optional(
    t.String({ description: "It's a BigCommerce account for which API is enabled" }),
  ),
  bigcommerceapi_api_key: t.Optional(t.String({ description: 'Bigcommerce API Key' })),
  bigcommerceapi_api_path: t.Optional(t.String({ description: 'BigCommerce API URL' })),
  bigcommerceapi_client_id: t.Optional(
    t.String({ description: 'Client ID of the requesting app' }),
  ),
  bigcommerceapi_context: t.Optional(
    t.String({ description: 'API Path section unique to the store' }),
  ),
  bridge_url: t.Optional(
    t.String({
      description:
        'This parameter allows to set up store with custom bridge url (also you must use store_root parameter if a bridge folder is not in the root folder of the store)',
    }),
  ),
  cart_id: t.UnionEnum(
    [
      '3DCart',
      '3DCartApi',
      'AceShop',
      'AmazonSP',
      'Amazon',
      'AspDotNetStorefront',
      'BigcommerceApi',
      'Creloaded',
      'CommerceHQ',
      'Cscart',
      'Cubecart',
      'Demandware',
      'EBay',
      'Ecwid',
      'Etsy',
      'EtsyAPIv3',
      'Gambio',
      'Interspire',
      'JooCart',
      'Magento1212',
      'Magento2Api',
      'MijoShop',
      'Neto',
      'Opencart14',
      'LightSpeed',
      'Oscmax2',
      'Oscommerce22ms2',
      'Oxid',
      'Pinnacle',
      'Prestashop',
      'PrestashopApi',
      'SSPremium',
      'Shopify',
      'Squarespace',
      'Shopware',
      'ShopwareApi',
      'Tomatocart',
      'Ubercart',
      'Virtuemart',
      'Volusion',
      'WPecommerce',
      'Walmart',
      'WebAsyst',
      'Woocommerce',
      'WoocommerceApi',
      'Wix',
      'Xcart',
      'Xtcommerce',
      'XtcommerceVeyton',
      'Zencart137',
      'Hybris',
      'MercadoLibre',
      'Zid',
    ],
    {
      description: 'Store’s identifier which you can get from cart_list method',
      default: undefined,
    },
  ),
  commercehq_api_key: t.Optional(t.String({ description: 'CommerceHQ api key' })),
  commercehq_api_password: t.Optional(t.String({ description: 'CommerceHQ api password' })),
  db_tables_prefix: t.Optional(t.String({ description: 'DB tables prefix' })),
  demandware_api_password: t.Optional(t.String({ description: 'Demandware api password' })),
  demandware_client_id: t.Optional(t.String({ description: 'Demandware client id' })),
  demandware_user_name: t.Optional(t.String({ description: 'Demandware user name' })),
  demandware_user_password: t.Optional(t.String({ description: 'Demandware user password' })),
  ebay_access_token: t.Optional(t.String({ description: 'Used to authenticate API requests.' })),
  ebay_client_id: t.Optional(t.String({ description: 'Application ID (AppID).' })),
  ebay_client_secret: t.Optional(t.String({ description: 'Shared Secret from eBay application' })),
  ebay_environment: t.Optional(
    t.String({ description: 'eBay environment', default: 'production' }),
  ),
  ebay_refresh_token: t.Optional(t.String({ description: 'Used to renew the access token.' })),
  ebay_runame: t.Optional(
    t.String({ description: 'The RuName value that eBay assigns to your application.' }),
  ),
  ebay_site_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'eBay global ID', default: 0 }),
  ),
  ecwid_acess_token: t.Optional(
    t.String({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  ecwid_store_id: t.Optional(t.String({ description: 'Store Id' })),
  etsy_access_token: t.Optional(
    t.String({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  etsy_client_id: t.String({ description: 'Etsy Client Id' }),
  etsy_keystring: t.Optional(t.String({ description: 'Etsy keystring' })),
  etsy_refresh_token: t.String({ description: 'Etsy Refresh token' }),
  etsy_shared_secret: t.Optional(t.String({ description: 'Etsy shared secret' })),
  etsy_token_secret: t.Optional(
    t.String({
      description: 'Secret token authorizing the app to access resources on behalf of a user',
    }),
  ),
  ftp_host: t.Optional(t.String({ description: 'FTP connection host' })),
  ftp_password: t.Optional(t.String({ description: 'FTP Password' })),
  ftp_port: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'FTP Port' })),
  ftp_store_dir: t.Optional(t.String({ description: 'FTP Store dir' })),
  ftp_user: t.Optional(t.String({ description: 'FTP User' })),
  hybris_client_id: t.Optional(t.String({ description: 'Omni Commerce Connector Client ID' })),
  hybris_client_secret: t.Optional(
    t.String({ description: 'Omni Commerce Connector Client Secret' }),
  ),
  hybris_password: t.Optional(t.String({ description: 'User password' })),
  hybris_username: t.Optional(t.String({ description: 'User Name' })),
  hybris_websites: t.Optional(
    t.Array(
      t.Object({
        storeIds: t.Array(t.String(), { minItems: 1 }),
        uid: t.String(),
        url: t.String(),
      }),
      { minItems: 1, description: 'Websites to stores mapping data' },
    ),
  ),
  lightspeed_api_key: t.Optional(t.String({ description: 'LightSpeed api key' })),
  lightspeed_api_secret: t.Optional(t.String({ description: 'LightSpeed api secret' })),
  magento_access_token: t.Optional(t.String({ description: 'Magento Access Token' })),
  magento_consumer_key: t.Optional(t.String({ description: 'Magento Consumer Key' })),
  magento_consumer_secret: t.Optional(t.String({ description: 'Magento Consumer Secret' })),
  magento_token_secret: t.Optional(t.String({ description: 'Magento Token Secret' })),
  mercado_libre_app_id: t.Optional(t.String({ description: 'Mercado Libre App ID' })),
  mercado_libre_app_secret_key: t.Optional(
    t.String({ description: 'Mercado Libre App Secret Key' }),
  ),
  mercado_libre_refresh_token: t.Optional(t.String({ description: 'Mercado Libre Refresh Token' })),
  neto_api_key: t.Optional(t.String({ description: 'Neto API Key' })),
  neto_api_username: t.Optional(t.String({ description: 'Neto User Name' })),
  prestashop_webservice_key: t.Optional(t.String({ description: 'Prestashop webservice key' })),
  shopify_access_token: t.Optional(
    t.String({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  shopify_api_key: t.Optional(t.String({ description: 'Shopify API Key' })),
  shopify_api_password: t.Optional(t.String({ description: 'Shopify API Password' })),
  shopify_shared_secret: t.Optional(t.String({ description: 'Shared secret' })),
  shopware_access_key: t.Optional(t.String({ description: 'Shopware access key' })),
  shopware_api_key: t.Optional(t.String({ description: 'Shopware api key' })),
  shopware_api_secret: t.Optional(t.String({ description: 'Shopware client secret access key' })),
  squarespace_api_key: t.Optional(t.String({ description: 'Squarespace API Key' })),
  store_key: t.Optional(
    t.String({ description: 'Set this parameter if bridge is already uploaded to store' }),
  ),
  store_root: t.Optional(
    t.String({
      description: 'Absolute path to the store root directory (used with "bridge_url" parameter)',
    }),
  ),
  store_url: t.String({
    description: 'A web address of a store that you would like to connect to API2Cart',
  }),
  validate_version: t.Optional(
    t.Boolean({ description: 'Specify if api2cart should validate cart version', default: false }),
  ),
  verify: t.Optional(
    t.Boolean({ description: "Enables or disables cart's verification", default: true }),
  ),
  volusion_login: t.Optional(
    t.String({ description: "It's a Volusion account for which API is enabled" }),
  ),
  volusion_password: t.Optional(t.String({ description: 'Volusion API Password' })),
  walmart_channel_type: t.Optional(
    t.String({ description: 'Walmart WM_CONSUMER.CHANNEL.TYPE header' }),
  ),
  walmart_client_id: t.Optional(t.String({ description: 'Walmart client ID' })),
  walmart_client_secret: t.Optional(t.String({ description: 'Walmart client secret' })),
  walmart_environment: t.Optional(
    t.String({ description: 'Walmart environment', default: 'production' }),
  ),
  wc_consumer_key: t.Optional(t.String({ description: 'Woocommerce consumer key' })),
  wc_consumer_secret: t.Optional(t.String({ description: 'Woocommerce consumer secret' })),
  wix_app_id: t.Optional(t.String({ description: 'Wix App ID' })),
  wix_app_secret_key: t.Optional(t.String({ description: 'Wix App Secret Key' })),
  wix_refresh_token: t.Optional(t.String({ description: 'Wix refresh token' })),
  zid_access_token: t.Optional(t.String({ description: 'Zid Access Token' })),
  zid_authorization: t.Optional(t.String({ description: 'Zid Authorization' })),
  zid_client_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Zid Client ID' })),
  zid_client_secret: t.Optional(t.String({ description: 'Zid Client Secret' })),
  zid_refresh_token: t.Optional(t.String({ description: 'Zid refresh token' })),
})

export const BaseCustomerSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  email: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  phone: t.Optional(t.String()),
})

export const BasketItemOptionSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  used_in_combination: t.Optional(t.Boolean()),
  value: t.Optional(t.String()),
  value_id: t.Optional(t.String()),
})

export const BasketItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  options: t.Optional(t.Array(BasketItemOptionSchema)),
  parent_id: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  product_id: t.Optional(t.String()),
  quantity: t.Optional(t.Number()),
  sku: t.Optional(t.String()),
  tax: t.Optional(t.Number()),
  variant_id: t.Optional(t.String()),
  weight: t.Optional(t.Number()),
  weight_unit: t.Optional(t.String()),
})

export const CurrencySchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  custom_fields: t.Optional(t.Object({})),
  default: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  iso3: t.Optional(t.String()),
  name: t.Optional(t.String()),
  rate: t.Optional(t.Number()),
  symbol_left: t.Optional(t.String()),
  symbol_right: t.Optional(t.String()),
})

export const BasketSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  basket_products: t.Optional(t.Array(BasketItemSchema)),
  basket_url: t.Optional(t.String()),
  created_at: t.Optional(A2CDateTimeSchema),
  currency: t.Optional(CurrencySchema),
  custom_fields: t.Optional(t.Object({})),
  customer: t.Optional(BaseCustomerSchema),
  id: t.Optional(t.String()),
  modified_at: t.Optional(A2CDateTimeSchema),
})

export const BasketLiveShippingServiceSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  callback: t.Optional(t.String()),
  callback_err_cnt: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  custom_fields: t.Optional(t.Object({})),
  enabled_on_store: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const ImageSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  alt: t.Optional(t.String()),
  avail: t.Optional(t.Boolean()),
  create_at: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  file_name: t.Optional(t.String()),
  http_path: t.Optional(t.String()),
  id: t.Optional(t.String()),
  'mime-type': t.Optional(t.String()),
  modified_at: t.Optional(A2CDateTimeSchema),
  size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
})

export const BrandSchema = t.Object({
  active: t.Optional(t.Boolean()),
  additional_fields: t.Optional(t.Object({})),
  created_time: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  full_description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  images: t.Optional(t.Array(ImageSchema)),
  meta_description: t.Optional(t.String()),
  meta_keywords: t.Optional(t.String()),
  meta_title: t.Optional(t.String()),
  modified_time: t.Optional(t.String()),
  name: t.Optional(t.String()),
  short_description: t.Optional(t.String()),
  stores_ids: t.Optional(t.Array(t.String())),
  url: t.Optional(t.String()),
})

export const OrderShippingMethodSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
})

export const CarrierSchema = t.Object({
  active: t.Optional(t.Boolean()),
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  shipping_methods: t.Optional(t.Array(OrderShippingMethodSchema)),
})

export const CartShippingZoneSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  country: t.Optional(t.String()),
  country_iso2_codes: t.Optional(t.Array(t.String())),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const CartChannelSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  is_enabled: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  platform: t.Optional(t.String()),
})

export const LanguageSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  iso_code: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const InfoSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  city: t.Optional(t.String()),
  country: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  email: t.Optional(t.String()),
  owner: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  state: t.Optional(t.String()),
  state_code: t.Optional(t.String()),
  street_address: t.Optional(t.String()),
  street_address_line_2: t.Optional(t.String()),
  zip_code: t.Optional(t.String()),
})

export const CartStoreInfoSchema = t.Object({
  active: t.Optional(t.Boolean()),
  additional_fields: t.Optional(t.Object({})),
  carrier_info: t.Optional(t.Array(CarrierSchema)),
  channels: t.Optional(t.Array(CartChannelSchema)),
  country: t.Optional(t.String()),
  currency: t.Optional(CurrencySchema),
  custom_fields: t.Optional(t.Object({})),
  default_warehouse_id: t.Optional(t.String()),
  dimension_unit: t.Optional(t.String()),
  language: t.Optional(t.String()),
  multi_store_url: t.Optional(t.String()),
  name: t.Optional(t.String()),
  prices_include_tax: t.Optional(t.Boolean()),
  root_category_id: t.Optional(t.String()),
  store_currencies: t.Optional(t.Array(CurrencySchema)),
  store_id: t.Optional(t.String()),
  store_languages: t.Optional(t.Array(LanguageSchema)),
  store_owner_info: t.Optional(InfoSchema),
  timezone: t.Optional(t.String()),
  weight_unit: t.Optional(t.String()),
})

export const CountrySchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code2: t.Optional(t.String()),
  code3: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
})

export const StateSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
})

export const CustomerAddressSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  address1: t.Optional(t.String()),
  address2: t.Optional(t.String()),
  city: t.Optional(t.String()),
  company: t.Optional(t.String()),
  country: t.Optional(CountrySchema),
  custom_fields: t.Optional(t.Object({})),
  default: t.Optional(t.Boolean()),
  fax: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  id: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  phone: t.Optional(t.String()),
  postcode: t.Optional(t.String()),
  region: t.Optional(t.String()),
  state: t.Optional(StateSchema),
  type: t.Optional(t.String()),
  website: t.Optional(t.String()),
})

export const CartWarehouseSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  address: t.Optional(CustomerAddressSchema),
  avail: t.Optional(t.Boolean()),
  carriers_ids: t.Optional(t.Array(t.String())),
  custom_fields: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  stores_ids: t.Optional(t.Array(t.String())),
})

export const CartSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  db_prefix: t.Optional(t.String()),
  name: t.Optional(t.String()),
  shipping_zones: t.Optional(t.Array(CartShippingZoneSchema)),
  stores_info: t.Optional(t.Array(CartStoreInfoSchema)),
  url: t.Optional(t.String()),
  version: t.Optional(t.String()),
  warehouses: t.Optional(t.Array(CartWarehouseSchema)),
})

export const CartConfigUpdateSchema = t.Object({
  custom_fields: t.Optional(
    t.Object({}, { description: 'This parameter sets the list of params to the shopping cart.' }),
  ),
  db_tables_prefix: t.Optional(
    t.String({
      description:
        'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
    }),
  ),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
})

export const CartCouponAddSchema = t.Object({
  action_amount: t.Number({ description: 'Defines the discount amount value.' }),
  action_apply_to: t.UnionEnum(['order_total', 'item_price', 'shipping'], {
    description: 'Defines where discount should be applied',
    default: undefined,
  }),
  action_condition_entity: t.Optional(
    t.String({ description: 'Defines entity for action condition.' }),
  ),
  action_condition_key: t.Optional(
    t.String({ description: 'Defines entity attribute code for action condition.' }),
  ),
  action_condition_operator: t.Optional(t.String({ description: 'Defines condition operator.' })),
  action_condition_value: t.Optional(
    t.String({
      description: 'Defines condition attribute value/s. Can be comma separated string.',
    }),
  ),
  action_scope: t.UnionEnum(['order', 'matching_items'], {
    description:
      'Specify how discount should be applied. If scope=matching_items, then discount will be applied to each of the items that match action conditions. Scope order means that discount will be applied once.',
    default: undefined,
  }),
  action_type: t.UnionEnum(['percent', 'fixed'], {
    description: 'Coupon discount type',
    default: undefined,
  }),
  code: t.String({ description: 'Coupon code' }),
  codes: t.Optional(t.Array(t.String(), { description: 'Entity codes' })),
  date_end: t.Optional(t.String({ description: 'Defines when discount code will be expired.' })),
  date_start: t.Optional(
    t.String({ description: 'Defines when discount code will be available.', default: 'now' }),
  ),
  name: t.Optional(t.String({ description: 'Coupon name' })),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  usage_limit: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Usage limit for coupon.' }),
  ),
  usage_limit_per_customer: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Usage limit per customer.' }),
  ),
})

export const CartMetaDataSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  key: t.Optional(t.String()),
  namespace: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const CouponConditionSchema = t.Recursive((Self) =>
  t.Object({
    additional_fields: t.Optional(t.Object({})),
    custom_fields: t.Optional(t.Object({})),
    entity: t.Optional(t.String()),
    id: t.Optional(t.String()),
    key: t.Optional(t.String()),
    logic_operator: t.Optional(t.String()),
    match_items: t.Optional(t.String()),
    operator: t.Optional(t.String()),
    'sub-conditions': t.Optional(t.Array(Self)),
    value: t.Optional(t.String()),
  }),
)

export const CatalogPriceRuleActionSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  apply_to: t.Optional(t.String()),
  conditions: t.Optional(t.Array(CouponConditionSchema)),
  currency_code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  include_tax: t.Optional(t.Boolean()),
  quantity: t.Optional(t.Number()),
  scope: t.Optional(t.String()),
  type: t.Optional(t.String()),
  value: t.Optional(t.Number()),
})

export const CatalogPriceRuleSchema = t.Object({
  actions: t.Optional(t.Array(CatalogPriceRuleActionSchema)),
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  conditions: t.Optional(t.Array(CouponConditionSchema)),
  created_time: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  date_end: t.Optional(A2CDateTimeSchema),
  date_start: t.Optional(A2CDateTimeSchema),
  description: t.Optional(t.String()),
  gid: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  short_description: t.Optional(t.String()),
  type: t.Optional(t.String()),
  usage_count: t.Optional(t.Number()),
  uses_per_order_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CategorySchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  created_at: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  images: t.Optional(t.Array(ImageSchema)),
  keywords: t.Optional(t.String()),
  meta_description: t.Optional(t.String()),
  meta_title: t.Optional(t.String()),
  modified_at: t.Optional(A2CDateTimeSchema),
  name: t.Optional(t.String()),
  parent_id: t.Optional(t.String()),
  path: t.Optional(t.String()),
  seo_url: t.Optional(t.String()),
  short_description: t.Optional(t.String()),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  stores_ids: t.Optional(t.Array(t.String())),
})

export const ProductAdvancedPriceSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  custom_fields: t.Optional(t.Object({})),
  expire_time: t.Optional(A2CDateTimeSchema),
  group_id: t.Optional(t.String()),
  id: t.Optional(t.String()),
  quantity_from: t.Optional(t.Number()),
  start_time: t.Optional(A2CDateTimeSchema),
  value: t.Optional(t.Number()),
})

export const ProductChildItemCombinationSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  option_id: t.Optional(t.String()),
  option_value_id: t.Optional(t.String()),
})

export const ProductInventorySchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  in_stock: t.Optional(t.Boolean()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quantity: t.Optional(t.Number()),
  warehouse_id: t.Optional(t.String()),
})

export const ChildSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  advanced_price: t.Optional(t.Array(ProductAdvancedPriceSchema)),
  allow_backorders: t.Optional(t.Boolean()),
  avail_for_sale: t.Optional(t.Boolean()),
  combination: t.Optional(t.Array(ProductChildItemCombinationSchema)),
  cost_price: t.Optional(t.Number()),
  created_time: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  default_price: t.Optional(t.Number()),
  default_qty_in_pack: t.Optional(t.Number()),
  dimensions_unit: t.Optional(t.String()),
  ean: t.Optional(t.String()),
  full_description: t.Optional(t.String()),
  gtin: t.Optional(t.String()),
  height: t.Optional(t.Number()),
  id: t.Optional(t.String()),
  images: t.Optional(t.Array(ImageSchema)),
  in_stock: t.Optional(t.Boolean()),
  inventory: t.Optional(t.Array(ProductInventorySchema)),
  inventory_level: t.Optional(t.Number()),
  is_qty_in_pack_fixed: t.Optional(t.Boolean()),
  isbn: t.Optional(t.String()),
  length: t.Optional(t.Number()),
  list_price: t.Optional(t.Number()),
  manage_stock: t.Optional(t.Boolean()),
  meta_description: t.Optional(t.String()),
  meta_keywords: t.Optional(t.String()),
  meta_title: t.Optional(t.String()),
  min_quantity: t.Optional(t.Number()),
  modified_time: t.Optional(A2CDateTimeSchema),
  mpn: t.Optional(t.String()),
  name: t.Optional(t.String()),
  parent_id: t.Optional(t.String()),
  short_description: t.Optional(t.String()),
  sku: t.Optional(t.String()),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tax_class_id: t.Optional(t.String()),
  upc: t.Optional(t.String()),
  weight: t.Optional(t.Number()),
  weight_unit: t.Optional(t.String()),
  wholesale_price: t.Optional(t.Number()),
  width: t.Optional(t.Number()),
})

export const CouponActionSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  amount: t.Optional(t.Number()),
  apply_to: t.Optional(t.String()),
  conditions: t.Optional(t.Array(CouponConditionSchema)),
  currency_code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  discount_quantity_step: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  discounted_quantity: t.Optional(t.Number()),
  include_tax: t.Optional(t.Boolean()),
  logic_operator: t.Optional(t.String()),
  scope: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const CouponCodeSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  used_times: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CouponHistorySchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  amount: t.Optional(t.Number()),
  custom_fields: t.Optional(t.Object({})),
  order_id: t.Optional(t.String()),
})

export const CouponSchema = t.Object({
  actions: t.Optional(t.Array(CouponActionSchema)),
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  code: t.Optional(t.String()),
  codes: t.Optional(t.Array(CouponCodeSchema)),
  conditions: t.Optional(t.Array(CouponConditionSchema)),
  custom_fields: t.Optional(t.Object({})),
  date_end: t.Optional(A2CDateTimeSchema),
  date_start: t.Optional(A2CDateTimeSchema),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  logic_operator: t.Optional(t.String()),
  name: t.Optional(t.String()),
  priority: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  usage_history: t.Optional(t.Array(CouponHistorySchema)),
  usage_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  usage_limit_per_customer: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  used_times: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CustomerGroupSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
})

export const CustomerSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  address_book: t.Optional(t.Array(CustomerAddressSchema)),
  birth_day: t.Optional(A2CDateTimeSchema),
  company: t.Optional(t.String()),
  created_time: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  email: t.Optional(t.String()),
  fax: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  gender: t.Optional(t.String()),
  group: t.Optional(t.Array(CustomerGroupSchema)),
  id: t.Optional(t.String()),
  ip_address: t.Optional(t.String()),
  last_login: t.Optional(A2CDateTimeSchema),
  last_name: t.Optional(t.String()),
  last_order_id: t.Optional(t.String()),
  login: t.Optional(t.String()),
  modified_time: t.Optional(A2CDateTimeSchema),
  news_letter_subscription: t.Optional(t.Boolean()),
  orders_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  phone: t.Optional(t.String()),
  status: t.Optional(t.String()),
  stores_ids: t.Optional(t.Array(t.String())),
  website: t.Optional(t.String()),
})

export const CustomerAddSchema = t.Object({
  address: t.Optional(
    t.Array(
      t.Object({
        address_book_address1: t.Optional(
          t.String({ description: "Specifies customer's first address in the address book" }),
        ),
        address_book_address2: t.Optional(
          t.String({ description: "Specifies customer's second address in the address book" }),
        ),
        address_book_city: t.Optional(
          t.String({ description: "Specifies customer's city in the address book" }),
        ),
        address_book_company: t.Optional(
          t.String({ description: "Specifies customer's company name in the address book" }),
        ),
        address_book_country: t.Optional(t.String({ description: 'ISO code or name of country' })),
        address_book_default: t.Optional(
          t.Boolean({ description: 'Defines whether the address is used by default' }),
        ),
        address_book_fax: t.Optional(
          t.String({ description: "Specifies customer's fax in the address book" }),
        ),
        address_book_first_name: t.Optional(
          t.String({ description: "Specifies customer's first name in the address book" }),
        ),
        address_book_gender: t.Optional(t.String({ description: "Specifies customer's gender" })),
        address_book_last_name: t.Optional(
          t.String({ description: "Specifies customer's last name in the address book" }),
        ),
        address_book_phone: t.Optional(
          t.String({ description: "Specifies customer's phone number in the address book" }),
        ),
        address_book_postcode: t.Optional(
          t.String({ description: "Specifies customer's postcode" }),
        ),
        address_book_region: t.Optional(t.String({ description: "Specifies customer's region" })),
        address_book_state: t.Optional(t.String({ description: 'ISO code or name of state.' })),
        address_book_type: t.Optional(
          t.String({ description: "Specifies customer's address type" }),
        ),
        address_book_website: t.Optional(
          t.String({ description: "Specifies customer's website in the address book" }),
        ),
      }),
    ),
  ),
  birth_day: t.Optional(t.String({ description: "Defines customer's birthday" })),
  company: t.Optional(t.String({ description: "Defines customer's company" })),
  created_time: t.Optional(t.String({ description: "Entity's date creation" })),
  email: t.String({ description: "Defines customer's email" }),
  fax: t.Optional(t.String({ description: "Defines customer's fax" })),
  first_name: t.String({ description: "Defines customer's first name" }),
  gender: t.Optional(t.String({ description: "Defines customer's gender" })),
  group: t.Optional(t.String({ description: 'Defines the group where the customer' })),
  last_login: t.Optional(t.String({ description: "Defines customer's last login time" })),
  last_name: t.String({ description: "Defines customer's last name" }),
  login: t.Optional(t.String({ description: "Specifies customer's login name" })),
  modified_time: t.Optional(t.String({ description: "Entity's date modification" })),
  news_letter_subscription: t.Optional(
    t.Boolean({
      description: 'Defines whether the newsletter subscription is available for the user',
      default: false,
    }),
  ),
  password: t.Optional(t.String({ description: "Defines customer's unique password" })),
  phone: t.Optional(t.String({ description: "Defines customer's phone number" })),
  status: t.Optional(t.String({ description: "Defines customer's status", default: 'enabled' })),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  website: t.Optional(t.String({ description: 'Link to customer website' })),
})

export const CustomerAttributeValueSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const CustomerAttributeSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  attribute_id: t.Optional(t.String()),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
  type: t.Optional(t.String()),
  values: t.Optional(t.Array(CustomerAttributeValueSchema)),
})

export const GiftCardSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  amount: t.Optional(t.Number()),
  avail_to: t.Optional(t.String()),
  code: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  currency_code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  free_product_ids: t.Optional(t.String()),
  id: t.Optional(t.String()),
  initial_amount: t.Optional(t.Number()),
  issuer_email: t.Optional(t.String()),
  issuer_name: t.Optional(t.String()),
  message: t.Optional(t.String()),
  name: t.Optional(t.String()),
  recipient_email: t.Optional(t.String()),
  recipient_name: t.Optional(t.String()),
  status: t.Optional(t.String()),
  type: t.Optional(t.String()),
  usage_history: t.Optional(t.Array(CouponHistorySchema)),
})

export const PaginationSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  next: t.Optional(t.String()),
  previous: t.Optional(t.String()),
})

export const StoreAttributeSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  default_values: t.Optional(t.Array(t.String())),
  id: t.Optional(t.String()),
  lang_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  required: t.Optional(t.Boolean()),
  store_id: t.Optional(t.String()),
  system: t.Optional(t.Boolean()),
  type: t.Optional(t.String()),
  values: t.Optional(t.Array(t.String())),
  visible: t.Optional(t.Boolean()),
})

export const ResponseAttributeListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  attribute: t.Optional(t.Array(StoreAttributeSchema)),
  attributes_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  custom_fields: t.Optional(t.Object({})),
})

export const ModelResponseAttributeListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseAttributeListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCartCatalogPriceRulesListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  catalog_price_rules: t.Optional(t.Array(CatalogPriceRuleSchema)),
  catalog_price_rules_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  custom_fields: t.Optional(t.Object({})),
})

export const ModelResponseCartCatalogPriceRulesListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCartCatalogPriceRulesListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCartCouponListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  coupon: t.Optional(t.Array(CouponSchema)),
  coupon_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  custom_fields: t.Optional(t.Object({})),
})

export const ModelResponseCartCouponListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCartCouponListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCartGiftcardListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  gift_card: t.Optional(t.Array(GiftCardSchema)),
})

export const ModelResponseCartGiftCardListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCartGiftcardListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCartMetaDataListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  items: t.Optional(t.Array(CartMetaDataSchema)),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseCartMetaDataListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCartMetaDataListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ScriptSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  created_time: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  event: t.Optional(t.String()),
  html: t.Optional(t.String()),
  id: t.Optional(t.String()),
  load_method: t.Optional(t.String()),
  modified_time: t.Optional(A2CDateTimeSchema),
  name: t.Optional(t.String()),
  scope: t.Optional(t.String()),
  src: t.Optional(t.String()),
})

export const ResponseCartScriptListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  scripts: t.Optional(t.Array(ScriptSchema)),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseCartScriptListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCartScriptListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCategoryListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  categories_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  category: t.Optional(t.Array(CategorySchema)),
  custom_fields: t.Optional(t.Object({})),
})

export const ModelResponseCategoryListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCategoryListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCustomerAttributeListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  items: t.Optional(t.Array(CustomerAttributeSchema)),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseCustomerAttributeListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCustomerAttributeListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCustomerGroupListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  group: t.Optional(t.Array(CustomerGroupSchema)),
  group_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseCustomerGroupListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCustomerGroupListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseCustomerListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  customer: t.Optional(t.Array(CustomerSchema)),
  customers_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseCustomerListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseCustomerListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const OrderItemOptionSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
  option_id: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  product_option_value_id: t.Optional(t.String()),
  type: t.Optional(t.String()),
  value: t.Optional(t.String()),
  weight: t.Optional(t.Number()),
})

export const OrderItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  barcode: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  discount_amount: t.Optional(t.Number()),
  model: t.Optional(t.String()),
  name: t.Optional(t.String()),
  options: t.Optional(t.Array(OrderItemOptionSchema)),
  order_product_id: t.Optional(t.String()),
  parent_order_product_id: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  price_inc_tax: t.Optional(t.Number()),
  product_id: t.Optional(t.String()),
  quantity: t.Optional(t.Number()),
  tax_percent: t.Optional(t.Number()),
  tax_value: t.Optional(t.Number()),
  tax_value_after_discount: t.Optional(t.Number()),
  total_price: t.Optional(t.Number()),
  variant_id: t.Optional(t.String()),
  weight: t.Optional(t.Number()),
  weight_unit: t.Optional(t.String()),
})

export const OrderTotalsSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  discount: t.Optional(t.Number()),
  shipping: t.Optional(t.Number()),
  subtotal: t.Optional(t.Number()),
  tax: t.Optional(t.Number()),
  total: t.Optional(t.Number()),
})

export const OrderAbandonedSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  basket_id: t.Optional(t.String()),
  basket_url: t.Optional(t.String()),
  created_at: t.Optional(A2CDateTimeSchema),
  currency: t.Optional(CurrencySchema),
  custom_fields: t.Optional(t.Object({})),
  customer: t.Optional(BaseCustomerSchema),
  id: t.Optional(t.String()),
  modified_at: t.Optional(A2CDateTimeSchema),
  order_products: t.Optional(t.Array(OrderItemSchema)),
  totals: t.Optional(OrderTotalsSchema),
})

export const ResponseOrderAbandonedListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  order: t.Optional(t.Array(OrderAbandonedSchema)),
})

export const ModelResponseOrderAbandonedListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseOrderAbandonedListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const OrderTotalsNewDiscountSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  type: t.Optional(t.String()),
  value: t.Optional(t.Number()),
})

export const OrderPaymentMethodSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
})

export const OrderStatusRefundItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  order_product_id: t.Optional(t.String()),
  product_id: t.Optional(t.String()),
  qty: t.Optional(t.Number()),
  refund: t.Optional(t.Number()),
  variant_id: t.Optional(t.String()),
})

export const OrderRefundSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  comment: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  fee: t.Optional(t.Number()),
  id: t.Optional(t.String()),
  items: t.Optional(t.Array(OrderStatusRefundItemSchema)),
  modified_time: t.Optional(A2CDateTimeSchema),
  shipping: t.Optional(t.Number()),
  tax: t.Optional(t.Number()),
  total: t.Optional(t.Number()),
})

export const OrderStatusHistoryItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  comment: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  modified_time: t.Optional(A2CDateTimeSchema),
  name: t.Optional(t.String()),
  notify: t.Optional(t.Boolean()),
})

export const OrderStatusRefundSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  comment: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  fee: t.Optional(t.Number()),
  refunded_items: t.Optional(t.Array(OrderStatusRefundItemSchema)),
  shipping: t.Optional(t.Number()),
  tax: t.Optional(t.Number()),
  time: t.Optional(A2CDateTimeSchema),
  total_refunded: t.Optional(t.Number()),
})

export const OrderStatusSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  history: t.Optional(t.Array(OrderStatusHistoryItemSchema)),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  refund_info: t.Optional(OrderStatusRefundSchema),
})

export const OrderTotalSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  shipping_ex_tax: t.Optional(t.Number()),
  subtotal_ex_tax: t.Optional(t.Number()),
  total: t.Optional(t.Number()),
  total_discount: t.Optional(t.Number()),
  total_paid: t.Optional(t.Number()),
  total_tax: t.Optional(t.Number()),
  wrapping_ex_tax: t.Optional(t.Number()),
})

export const OrderSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  basket_id: t.Optional(t.String()),
  billing_address: t.Optional(CustomerAddressSchema),
  bundles: t.Optional(t.Array(OrderItemSchema)),
  channel_id: t.Optional(t.String()),
  comment: t.Optional(t.String()),
  create_at: t.Optional(A2CDateTimeSchema),
  currency: t.Optional(CurrencySchema),
  custom_fields: t.Optional(t.Object({})),
  customer: t.Optional(BaseCustomerSchema),
  discounts: t.Optional(t.Array(OrderTotalsNewDiscountSchema)),
  finished_time: t.Optional(A2CDateTimeSchema),
  gift_message: t.Optional(t.String()),
  id: t.Optional(t.String()),
  modified_at: t.Optional(A2CDateTimeSchema),
  order_details_url: t.Optional(t.String()),
  order_id: t.Optional(t.String()),
  order_products: t.Optional(t.Array(OrderItemSchema)),
  payment_method: t.Optional(OrderPaymentMethodSchema),
  refunds: t.Optional(t.Array(OrderRefundSchema)),
  shipping_address: t.Optional(CustomerAddressSchema),
  shipping_method: t.Optional(OrderShippingMethodSchema),
  shipping_methods: t.Optional(t.Array(OrderShippingMethodSchema)),
  status: t.Optional(OrderStatusSchema),
  store_id: t.Optional(t.String()),
  total: t.Optional(OrderTotalSchema),
  totals: t.Optional(OrderTotalsSchema),
  warehouses_ids: t.Optional(t.Array(t.String())),
})

export const ResponseOrderListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  order: t.Optional(t.Array(OrderSchema)),
  orders_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseOrderListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseOrderListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const OrderPreestimateShippingSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  carrier_code: t.Optional(t.String()),
  carrier_name: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  delivery_time: t.Optional(t.String()),
  description: t.Optional(t.String()),
  method_code: t.Optional(t.String()),
  method_name: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  price_inc_tax: t.Optional(t.Number()),
})

export const ResponseOrderPreestimateShippingListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  preestimate_shippings: t.Optional(t.Array(OrderPreestimateShippingSchema)),
  preestimate_shippings_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseOrderPreestimateShippingListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseOrderPreestimateShippingListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ShipmentItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  model: t.Optional(t.String()),
  name: t.Optional(t.String()),
  order_product_id: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  product_id: t.Optional(t.String()),
  quantity: t.Optional(t.Number()),
  variant_id: t.Optional(t.String()),
})

export const ShipmentTrackingNumberSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  carrier_id: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  tracking_number: t.Optional(t.String()),
})

export const ShipmentSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  created_at: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  is_shipped: t.Optional(t.Boolean()),
  items: t.Optional(t.Array(ShipmentItemSchema)),
  modified_time: t.Optional(A2CDateTimeSchema),
  order_id: t.Optional(t.String()),
  shipment_provider: t.Optional(t.String()),
  tracking_numbers: t.Optional(t.Array(ShipmentTrackingNumberSchema)),
  warehouse_id: t.Optional(t.String()),
})

export const ResponseOrderShipmentListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  shipment: t.Optional(t.Array(ShipmentSchema)),
  shipment_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseOrderShipmentListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseOrderShipmentListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const OrderTransactionSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  amount: t.Optional(t.Number()),
  avs_message: t.Optional(t.String()),
  avs_postal_resp_code: t.Optional(t.String()),
  avs_street_resp_code: t.Optional(t.String()),
  card_bin: t.Optional(t.String()),
  card_brand: t.Optional(t.String()),
  card_last_four: t.Optional(t.String()),
  created_time: t.Optional(A2CDateTimeSchema),
  currency: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  cvv_code: t.Optional(t.String()),
  cvv_message: t.Optional(t.String()),
  description: t.Optional(t.String()),
  gateway: t.Optional(t.String()),
  id: t.Optional(t.String()),
  is_test_mode: t.Optional(t.Boolean()),
  order_id: t.Optional(t.String()),
  parent_id: t.Optional(t.String()),
  reference_number: t.Optional(t.String()),
  settlement_amount: t.Optional(t.Number()),
  settlement_created_time: t.Optional(A2CDateTimeSchema),
  settlement_currency: t.Optional(t.String()),
  status: t.Optional(t.String()),
  transaction_id: t.Optional(t.String()),
})

export const ResponseOrderTransactionListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  transactions: t.Optional(t.Array(OrderTransactionSchema)),
  transactions_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseOrderTransactionListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseOrderTransactionListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ProductAttributeSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  attribute_group_id: t.Optional(t.String()),
  attribute_id: t.Optional(t.String()),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  lang_id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  product_id: t.Optional(t.String()),
  required: t.Optional(t.Boolean()),
  store_id: t.Optional(t.String()),
  type: t.Optional(t.String()),
  value: t.Optional(t.String()),
  variant_id: t.Optional(t.String()),
  visible: t.Optional(t.Boolean()),
})

export const ResponseProductAttributeListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  attribute: t.Optional(t.Array(ProductAttributeSchema)),
  custom_fields: t.Optional(t.Object({})),
})

export const ModelResponseProductAttributeListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseProductAttributeListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ResponseProductChildItemListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  children: t.Optional(t.Array(ChildSchema)),
  custom_fields: t.Optional(t.Object({})),
  total_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseProductChildItemListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseProductChildItemListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const ProductGroupItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  child_item_id: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  default_qty_in_pack: t.Optional(t.String()),
  is_qty_in_pack_fixed: t.Optional(t.Boolean()),
  product_id: t.Optional(t.String()),
})

export const ProductGroupPriceSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  expire_time: t.Optional(t.String()),
  group_id: t.Optional(t.String()),
  id: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  quantity: t.Optional(t.Number()),
  start_time: t.Optional(t.String()),
  store_id: t.Optional(t.String()),
})

export const ProductOptionItemSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  price: t.Optional(t.String()),
  product_option_item_id: t.Optional(t.String()),
  quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sku: t.Optional(t.String()),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type_price: t.Optional(t.String()),
  weight: t.Optional(t.String()),
})

export const ProductOptionSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  available: t.Optional(t.Boolean()),
  custom_fields: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  option_items: t.Optional(t.Array(ProductOptionItemSchema)),
  product_option_id: t.Optional(t.String()),
  required: t.Optional(t.Boolean()),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  type: t.Optional(t.String()),
  used_in_combination: t.Optional(t.Boolean()),
})

export const SpecialPriceSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  created_at: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  expired_at: t.Optional(A2CDateTimeSchema),
  modified_at: t.Optional(A2CDateTimeSchema),
  value: t.Optional(t.Number()),
})

export const ProductTierPriceSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  price: t.Optional(t.Number()),
  qty: t.Optional(t.Number()),
})

export const ProductSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  advanced_price: t.Optional(t.Array(ProductAdvancedPriceSchema)),
  avail_sale: t.Optional(t.Boolean()),
  avail_view: t.Optional(t.Boolean()),
  backorders: t.Optional(t.String()),
  categories_ids: t.Optional(t.Array(t.String())),
  cost_price: t.Optional(t.Number()),
  create_at: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  description: t.Optional(t.String()),
  dimensions_unit: t.Optional(t.String()),
  group_items: t.Optional(t.Array(ProductGroupItemSchema)),
  group_price: t.Optional(t.Array(ProductGroupPriceSchema)),
  height: t.Optional(t.Number()),
  id: t.Optional(t.String()),
  images: t.Optional(t.Array(ImageSchema)),
  inventory: t.Optional(t.Array(ProductInventorySchema)),
  is_downloadable: t.Optional(t.Boolean()),
  is_stock_managed: t.Optional(t.Boolean()),
  is_virtual: t.Optional(t.Boolean()),
  length: t.Optional(t.Number()),
  manage_stock: t.Optional(t.String()),
  meta_description: t.Optional(t.String()),
  meta_keywords: t.Optional(t.String()),
  meta_title: t.Optional(t.String()),
  modified_at: t.Optional(A2CDateTimeSchema),
  name: t.Optional(t.String()),
  price: t.Optional(t.Number()),
  product_options: t.Optional(t.Array(ProductOptionSchema)),
  quantity: t.Optional(t.Number()),
  related_products_ids: t.Optional(t.Array(t.String())),
  seo_url: t.Optional(t.String()),
  short_description: t.Optional(t.String()),
  sort_order: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  special_price: t.Optional(SpecialPriceSchema),
  stores_ids: t.Optional(t.Array(t.String())),
  tax_class_id: t.Optional(t.String()),
  tier_price: t.Optional(t.Array(ProductTierPriceSchema)),
  type: t.Optional(t.String()),
  u_brand: t.Optional(t.String()),
  u_brand_id: t.Optional(t.String()),
  u_model: t.Optional(t.String()),
  u_mpn: t.Optional(t.String()),
  u_sku: t.Optional(t.String()),
  u_upc: t.Optional(t.String()),
  url: t.Optional(t.String()),
  weight: t.Optional(t.Number()),
  weight_unit: t.Optional(t.String()),
  width: t.Optional(t.Number()),
})

export const ResponseProductListResultSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  product: t.Optional(t.Array(ProductSchema)),
  products_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ModelResponseProductListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  pagination: t.Optional(PaginationSchema),
  result: t.Optional(ResponseProductListResultSchema),
  return_code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  return_message: t.Optional(t.String()),
})

export const OrderAddSchema = t.Object({
  admin_comment: t.Optional(t.String({ description: "Specifies admin's order comment" })),
  admin_private_comment: t.Optional(
    t.String({ description: "Specifies private admin's order comment" }),
  ),
  bill_address_1: t.String({ description: 'Specifies first billing address' }),
  bill_address_2: t.Optional(t.String({ description: 'Specifies second billing address' })),
  bill_city: t.String({ description: 'Specifies billing city' }),
  bill_company: t.Optional(t.String({ description: 'Specifies billing company' })),
  bill_country: t.String({ description: 'Specifies billing country code' }),
  bill_fax: t.Optional(t.String({ description: 'Specifies billing fax' })),
  bill_first_name: t.String({ description: 'Specifies billing first name' }),
  bill_last_name: t.String({ description: 'Specifies billing last name' }),
  bill_phone: t.Optional(t.String({ description: 'Specifies billing phone' })),
  bill_postcode: t.String({ description: 'Specifies billing postcode' }),
  bill_state: t.String({ description: 'Specifies billing state code' }),
  channel_id: t.Optional(t.String({ description: 'Channel ID' })),
  clear_cache: t.Optional(t.Boolean({ description: 'Is cache clear required', default: true })),
  comment: t.Optional(t.String({ description: 'Specifies order comment' })),
  coupon_discount: t.Optional(t.Number({ description: "Specifies order's coupon discount" })),
  coupons: t.Optional(
    t.Array(t.String(), { minItems: 1, description: 'Coupons that will be applied to order' }),
  ),
  create_invoice: t.Optional(
    t.Boolean({
      description: 'Defines whether the invoice is created automatically along with the order',
      default: false,
    }),
  ),
  currency: t.Optional(t.String({ description: 'Currency code of order' })),
  customer_birthday: t.Optional(t.String({ description: 'Specifies customer’s birthday' })),
  customer_email: t.String({
    description: 'Defines the customer specified by email for whom order has to be created',
  }),
  customer_fax: t.Optional(t.String({ description: 'Specifies customer’s fax' })),
  customer_first_name: t.Optional(t.String({ description: "Specifies customer's first name" })),
  customer_last_name: t.Optional(t.String({ description: 'Specifies customer’s last name' })),
  customer_phone: t.Optional(t.String({ description: 'Specifies customer’s phone' })),
  date: t.Optional(
    t.String({ description: 'Specifies an order creation date in format Y-m-d H:i:s' }),
  ),
  date_finished: t.Optional(t.String({ description: "Specifies order's  finished date" })),
  date_modified: t.Optional(t.String({ description: "Specifies order's  modification date" })),
  discount: t.Optional(t.Number({ description: "Specifies order's discount" })),
  external_source: t.Optional(
    t.String({ description: 'Identifying the system used to generate the order' }),
  ),
  financial_status: t.Optional(t.String({ description: 'Create order with financial status' })),
  fulfillment_status: t.Optional(t.String({ description: 'Create order with fulfillment status' })),
  gift_certificate_discount: t.Optional(
    t.Number({ description: 'Discounts for order with gift certificates' }),
  ),
  id: t.Optional(t.String({ description: "Defines order's id" })),
  inventory_behaviour: t.Optional(
    t.String({
      description:
        'The behaviour to use when updating inventory.<hr><div style="font-style:normal">Values description:<div style="margin-left: 2%; padding-top: 2%"><div style="font-size:85%"><b>bypass</b> = Do not claim inventory </br></br><b>decrement_ignoring_policy</b> = Ignore the product\'s </br> inventory policy and claim amounts</br></br><b>decrement_obeying_policy</b> =  Obey the product\'s </br> inventory policy.</br></br></div></div></div>',
      default: 'bypass',
    }),
  ),
  note_attributes: t.Optional(
    t.Array(t.Object({ name: t.Optional(t.String()), value: t.Optional(t.String()) }), {
      description: 'Defines note attributes',
    }),
  ),
  order_id: t.Optional(
    t.String({ description: 'Defines the order id if it is supported by the cart' }),
  ),
  order_item: t.Array(
    t.Object({
      order_item_allow_refund_items_separately: t.Optional(
        t.Boolean({
          description:
            'Indicates whether subitems of the grouped/bundle product can be refunded separately',
        }),
      ),
      order_item_allow_ship_items_separately: t.Optional(
        t.Boolean({
          description:
            'Indicates whether subitems of the grouped/bundle product can be shipped separately',
        }),
      ),
      order_item_id: t.String({ description: 'Defines orders specified by order item id' }),
      order_item_model: t.Optional(
        t.String({ description: 'Defines orders specified by order item model' }),
      ),
      order_item_name: t.String({ description: 'Defines orders specified by order item name' }),
      order_item_option: t.Optional(
        t.Array(
          t.Object({
            order_item_option_name: t.Optional(
              t.String({
                description:
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
              }),
            ),
            order_item_option_price: t.Optional(
              t.Number({
                description:
                  'Ordered product option price Where x is order item ID, y - order item option ID',
              }),
            ),
            order_item_option_value: t.Optional(
              t.String({
                description:
                  'Ordered product option value Where x is order item ID, y - order item option ID',
              }),
            ),
          }),
        ),
      ),
      order_item_parent: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Index of the parent grouped/bundle product',
        }),
      ),
      order_item_parent_option_name: t.Optional(
        t.String({ description: 'Option name of the parent grouped/bundle product' }),
      ),
      order_item_price: t.Number({ description: 'Defines orders specified by order item price' }),
      order_item_price_includes_tax: t.Optional(
        t.Boolean({ description: 'Defines if item price includes tax', default: false }),
      ),
      order_item_property: t.Optional(
        t.Array(
          t.Object({
            order_item_property_name: t.Optional(
              t.String({
                description:
                  'Ordered product property name. Where x is order item ID, y is order item property ID',
              }),
            ),
            order_item_property_value: t.Optional(
              t.String({
                description:
                  'Ordered product property value. Where x is order item ID, y - order item property ID',
              }),
            ),
          }),
        ),
      ),
      order_item_quantity: t.Integer({
        maximum: 9007199254740991,
        description: 'Defines orders specified by order item quantity',
      }),
      order_item_tax: t.Optional(
        t.Number({ description: 'Percentage of tax for product order', default: 0 }),
      ),
      order_item_variant_id: t.Optional(
        t.String({ description: 'Ordered product variant. Where x is order item ID' }),
      ),
      order_item_weight: t.Optional(
        t.Number({ description: 'Defines orders specified by order item weight' }),
      ),
    }),
  ),
  order_payment_method: t.Optional(
    t.String({
      description:
        "Defines order payment method.<br/>Setting order_payment_method on Shopify will also change financial_status field value to 'paid'",
    }),
  ),
  order_shipping_method: t.Optional(t.String({ description: 'Defines order shipping method' })),
  order_status: t.String({ description: 'Defines order status.' }),
  prices_inc_tax: t.Optional(
    t.Boolean({
      description: 'Indicates whether prices and subtotal includes tax.',
      default: false,
    }),
  ),
  send_admin_notifications: t.Optional(
    t.Boolean({ description: 'Notify admin when new order was created.', default: false }),
  ),
  send_notifications: t.Optional(
    t.Boolean({
      description: 'Send notifications to customer after order was created',
      default: false,
    }),
  ),
  shipp_address_1: t.Optional(t.String({ description: 'Specifies first shipping address' })),
  shipp_address_2: t.Optional(
    t.String({ description: 'Specifies second address line of a shipping street address' }),
  ),
  shipp_city: t.Optional(t.String({ description: 'Specifies shipping city' })),
  shipp_company: t.Optional(t.String({ description: 'Specifies shipping company' })),
  shipp_country: t.Optional(t.String({ description: 'Specifies shipping country code' })),
  shipp_fax: t.Optional(t.String({ description: 'Specifies shipping fax' })),
  shipp_first_name: t.Optional(t.String({ description: 'Specifies shipping first name' })),
  shipp_last_name: t.Optional(t.String({ description: 'Specifies shipping last name' })),
  shipp_phone: t.Optional(t.String({ description: 'Specifies shipping phone' })),
  shipp_postcode: t.Optional(t.String({ description: 'Specifies shipping postcode' })),
  shipp_state: t.Optional(t.String({ description: 'Specifies shipping state code' })),
  shipping_price: t.Optional(
    t.Number({ description: "Specifies order's shipping price", default: 0 }),
  ),
  shipping_tax: t.Optional(t.Number({ description: "Specifies order's shipping price tax" })),
  store_id: t.Optional(
    t.String({ description: 'Defines store id where the order should be assigned' }),
  ),
  subtotal_price: t.Optional(
    t.Number({
      description:
        'Total price of all ordered products multiplied by their number, excluding tax, shipping price and discounts',
    }),
  ),
  tags: t.Optional(t.String({ description: 'Order tags' })),
  tax_price: t.Optional(t.Number({ description: 'The value of tax cost for order', default: 0 })),
  total_paid: t.Optional(t.Number({ description: 'Defines total paid amount for the order' })),
  total_price: t.Optional(t.Number({ description: "Defines order's total price" })),
  total_weight: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Defines the sum of all line item weights in grams for the order',
    }),
  ),
  transaction_id: t.Optional(t.String({ description: 'Payment transaction id' })),
})

export const OrderPreestimateShippingListSchema = t.Object({
  customer_email: t.Optional(
    t.String({ description: 'Retrieves orders specified by customer email' }),
  ),
  customer_id: t.Optional(t.String({ description: 'Retrieves orders specified by customer id' })),
  exclude: t.Optional(
    t.String({
      description:
        'Set this parameter in order to choose which entity fields you want to ignore. Works only if parameter `params` equal force_all',
    }),
  ),
  order_item: t.Array(
    t.Object({
      order_item_id: t.String({ description: 'Defines orders specified by order item id' }),
      order_item_model: t.Optional(
        t.String({ description: 'Defines orders specified by order item model' }),
      ),
      order_item_option: t.Optional(
        t.Array(
          t.Object({
            order_item_option_id: t.Optional(
              t.String({
                description:
                  'Product Option ID. Where x is order item ID, y is order item option ID',
              }),
            ),
            order_item_option_name: t.Optional(
              t.String({
                description:
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
              }),
            ),
            order_item_option_used_in_combinations: t.Optional(
              t.Boolean({
                description:
                  'Product option used in combinations flag, where x is order item ID, y - order item option ID',
              }),
            ),
            order_item_option_value: t.Optional(
              t.String({
                description:
                  'Ordered product option value Where x is order item ID, y - order item option ID',
              }),
            ),
            order_item_option_value_id: t.Optional(
              t.String({
                description:
                  'Product option value ID, where x is order item ID, y - order item option ID',
              }),
            ),
          }),
        ),
      ),
      order_item_quantity: t.Integer({
        maximum: 9007199254740991,
        description: 'Defines orders specified by order item quantity',
      }),
      order_item_variant_id: t.Optional(
        t.String({ description: 'Ordered product variant. Where x is order item ID' }),
      ),
      order_item_weight: t.Optional(
        t.Number({ description: 'Defines orders specified by order item weight' }),
      ),
    }),
  ),
  params: t.Optional(
    t.String({
      description: 'Set this parameter in order to choose which entity fields you want to retrieve',
      default: 'force_all',
    }),
  ),
  shipp_address_1: t.Optional(t.String({ description: 'Specifies first shipping address' })),
  shipp_city: t.Optional(t.String({ description: 'Specifies shipping city' })),
  shipp_country: t.String({ description: 'Specifies shipping country code' }),
  shipp_postcode: t.Optional(t.String({ description: 'Specifies shipping postcode' })),
  shipp_state: t.Optional(t.String({ description: 'Specifies shipping state code' })),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  warehouse_id: t.Optional(
    t.String({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
})

export const OrderRefundAddSchema = t.Object({
  date: t.Optional(
    t.String({ description: 'Specifies an order creation date in format Y-m-d H:i:s' }),
  ),
  fee_price: t.Optional(t.Number({ description: "Specifies refund's fee price" })),
  is_online: t.Optional(
    t.Boolean({ description: 'Indicates whether refund type is online', default: false }),
  ),
  item_restock: t.Optional(
    t.Boolean({
      description: 'Boolean, whether or not to add the line items back to the store inventory.',
      default: false,
    }),
  ),
  items: t.Optional(
    t.Array(
      t.Object({
        order_product_id: t.Optional(t.String()),
        price: t.Optional(t.Number()),
        quantity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      { description: 'Defines items in the order that will be refunded' },
    ),
  ),
  message: t.Optional(
    t.String({ description: 'Refund reason, or some else message which assigned to refund.' }),
  ),
  order_id: t.Optional(
    t.String({ description: 'Defines the order for which the refund will be created.' }),
  ),
  send_notifications: t.Optional(
    t.Boolean({
      description: 'Send notifications to customer after refund was created',
      default: false,
    }),
  ),
  shipping_price: t.Optional(t.Number({ description: 'Defines refund shipping amount.' })),
  total_price: t.Optional(t.Number({ description: 'Defines order refund amount.' })),
})

export const OrderShipmentAddSchema = t.Object({
  adjust_stock: t.Optional(
    t.Boolean({ description: 'This parameter is used for adjust stock.', default: false }),
  ),
  enable_cache: t.Optional(
    t.Boolean({
      description:
        "If the value is 'true' and order exist in our cache, we will use order.info from cache to prepare shipment items.",
      default: false,
    }),
  ),
  is_shipped: t.Optional(t.Boolean({ description: "Defines shipment's status", default: true })),
  items: t.Optional(
    t.Array(
      t.Object({ order_product_id: t.Optional(t.String()), quantity: t.Optional(t.Number()) }),
      { description: 'Defines items in the order that will be shipped' },
    ),
  ),
  order_id: t.Optional(
    t.String({ description: 'Defines the order for which the shipment will be created' }),
  ),
  send_notifications: t.Optional(
    t.Boolean({
      description: 'Send notifications to customer after shipment was created',
      default: false,
    }),
  ),
  shipment_provider: t.Optional(
    t.String({ description: 'Defines company name that provide tracking of shipment' }),
  ),
  shipping_method: t.Optional(t.String({ description: 'Define shipping method' })),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  tracking_link: t.Optional(t.String({ description: 'Defines custom tracking link' })),
  tracking_numbers: t.Optional(
    t.Array(
      t.Object({ carrier_id: t.Optional(t.String()), tracking_number: t.Optional(t.String()) }),
      {
        description:
          'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
      },
    ),
  ),
  warehouse_id: t.Optional(
    t.String({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
})

export const OrderShipmentTrackingAddSchema = t.Object({
  carrier_id: t.Optional(t.String({ description: 'Defines tracking carrier id' })),
  order_id: t.Optional(t.String({ description: 'Defines the order id' })),
  send_notifications: t.Optional(
    t.Boolean({
      description: 'Send notifications to customer after tracking was created',
      default: false,
    }),
  ),
  shipment_id: t.String({ description: 'Shipment id indicates the number of delivery' }),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  tracking_link: t.Optional(t.String({ description: 'Defines custom tracking link' })),
  tracking_number: t.String({ description: 'Defines tracking number' }),
  tracking_provider: t.Optional(
    t.String({ description: 'Defines name of the company which provides shipment tracking' }),
  ),
})

export const OrderShipmentUpdateSchema = t.Object({
  is_shipped: t.Optional(t.Boolean({ description: "Defines shipment's status", default: true })),
  order_id: t.Optional(t.String({ description: 'Defines the order that will be updated' })),
  replace: t.Optional(t.Boolean({ description: 'Allows rewrite tracking numbers', default: true })),
  shipment_id: t.String({ description: 'Shipment id indicates the number of delivery' }),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  tracking_link: t.Optional(t.String({ description: 'Defines custom tracking link' })),
  tracking_numbers: t.Optional(
    t.Array(
      t.Object({ carrier_id: t.Optional(t.String()), tracking_number: t.Optional(t.String()) }),
      {
        description:
          'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
      },
    ),
  ),
})

export const PluginSchema = t.Object({
  active: t.Optional(t.Boolean()),
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  name: t.Optional(t.String()),
})

export const PluginListSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  all_plugins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  custom_fields: t.Optional(t.Object({})),
  plugins: t.Optional(t.Array(PluginSchema)),
})

export const ProductAddSchema = t.Object({
  attribute_name: t.Optional(
    t.String({ description: 'Defines product’s attribute name separated with a comma in Magento' }),
  ),
  attribute_set_name: t.Optional(
    t.String({
      description: 'Defines product’s attribute set name in Magento',
      default: 'Default',
    }),
  ),
  avail_from: t.Optional(
    t.String({
      description:
        'Allows to schedule a time in the future that the item becomes available. The value should be greater than the current date and time.',
    }),
  ),
  available_for_sale: t.Optional(
    t.Boolean({
      description: 'Specifies the set of visible/invisible products for sale',
      default: true,
    }),
  ),
  available_for_view: t.Optional(
    t.Boolean({
      description: 'Specifies the set of visible/invisible products for users',
      default: true,
    }),
  ),
  backorder_status: t.Optional(t.String({ description: 'Set backorder status' })),
  barcode: t.Optional(
    t.String({
      description: 'A barcode is a unique code composed of numbers used as a product identifier.',
    }),
  ),
  best_offer: t.Optional(
    t.Array(t.String(), {
      description:
        'The price at which Best Offers are automatically accepted.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">best_offer[<b>minimum_offer_price</b>] = decimal</br>best_offer[<b>auto_accept_price</b>] = decimal</br></code></div></div>',
    }),
  ),
  brand_name: t.Optional(t.String({ description: 'Retrieves brands specified by brand name' })),
  categories_ids: t.Optional(
    t.String({
      description: 'Defines product add that is specified by comma-separated categories id',
    }),
  ),
  category_id: t.Optional(
    t.String({ description: 'Defines product add that is specified by category id' }),
  ),
  clear_cache: t.Optional(t.Boolean({ description: 'Is cache clear required', default: true })),
  condition: t.Optional(
    t.String({ description: 'The human-readable label for the condition (e.g., "New").' }),
  ),
  cost_price: t.Optional(t.Number({ description: "Defines new product's cost price" })),
  country_of_origin: t.Optional(
    t.String({ description: 'The country where the inventory item was made' }),
  ),
  created_at: t.Optional(t.String({ description: 'Defines the date of entity creation' })),
  description: t.String({ description: "Defines product's description that has to be added" }),
  downloadable: t.Optional(
    t.Boolean({ description: 'Defines whether the product is downloadable', default: false }),
  ),
  ean: t.Optional(
    t.String({
      description:
        'European Article Number. An EAN is a unique 8 or 13-digit identifier that many industries (such as book publishers) use to identify products.',
    }),
  ),
  files: t.Optional(
    t.Array(t.Object({ name: t.String(), url: t.String() }), { description: 'File Url' }),
  ),
  group_prices: t.Optional(
    t.Array(t.Object({ group_id: t.Optional(t.String()), price: t.Optional(t.Number()) }), {
      description: "Defines product's group prices",
    }),
  ),
  gtin: t.Optional(
    t.String({
      description: 'Global Trade Item Number. An GTIN is an identifier for trade items.',
    }),
  ),
  harmonized_system_code: t.Optional(
    t.String({
      description:
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
    }),
  ),
  height: t.Optional(t.Number({ description: "Defines product's height" })),
  image_name: t.Optional(t.String({ description: "Defines image's name" })),
  image_url: t.Optional(t.String({ description: 'Image Url' })),
  isbn: t.Optional(
    t.String({
      description: 'International Standard Book Number. An ISBN is a unique identifier for books.',
    }),
  ),
  lang_id: t.Optional(t.String({ description: 'Language id' })),
  length: t.Optional(t.Number({ description: "Defines product's length" })),
  listing_duration: t.Optional(
    t.String({
      description:
        'Describes the number of days the seller wants the listing to be active. Look at cart.info method response for allowed values.',
    }),
  ),
  listing_type: t.Optional(
    t.String({
      description: 'Indicates the selling format of the marketplace listing.',
      default: 'FixedPrice',
    }),
  ),
  manage_stock: t.Optional(t.Boolean({ description: 'Defines inventory tracking for product' })),
  manufacturer: t.Optional(t.String({ description: "Defines product's manufacturer" })),
  marketplace_item_properties: t.Optional(
    t.String({
      description: 'String containing the JSON representation of the supplied data',
      default: false,
    }),
  ),
  meta_description: t.Optional(
    t.String({ description: 'Defines unique meta description of a entity' }),
  ),
  meta_keywords: t.Optional(
    t.String({ description: 'Defines unique meta keywords for each entity' }),
  ),
  meta_title: t.Optional(t.String({ description: 'Defines unique meta title for each entity' })),
  model: t.String({ description: "Defines product's model that has to be added" }),
  mpn: t.Optional(
    t.String({
      description:
        'Manufacturer Part Number. A MPN is an identifier of a particular part design or material used.',
    }),
  ),
  name: t.String({ description: "Defines product's name that has to be added" }),
  old_price: t.Optional(t.Number({ description: "Defines product's old price" })),
  ordered_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Defines how many times the product was ordered',
      default: 0,
    }),
  ),
  package_details: t.Optional(
    t.Array(t.String(), {
      description:
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">package_details[<b>measure_unit</b>] = string</br> Allowed measure_unit values: [English or Metric] </br> Default: Metric</br>package_details[<b>weigh_unit</b>] = string</br> Allowed weigh_unit values: [kg, g, lbs, oz]</br>package_details[<b>package_depth</b>] = decimal</br>package_details[<b>package_length</b>] = decimal</br>package_details[<b>package_width</b>] = decimal</br>package_details[<b>weight_major</b>] = decimal</br>package_details[<b>weight_minor</b>] = decimal</br>package_details[<b>shipping_package</b>] = string</br> See cart.info method, param `eBay_shipping_package_details`</code></div></div>',
    }),
  ),
  payment_methods: t.Optional(
    t.Array(t.String(), {
      description:
        'Identifies the payment method (such as PayPal) that the seller will accept when the buyer pays for the item. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">payment_methods[0] = string</br>payment_methods[1] = string</br></code></div></div>',
    }),
  ),
  paypal_email: t.Optional(
    t.String({
      description:
        'Valid PayPal email address for the PayPal account that the seller will use if they offer PayPal as a payment method for the listing.',
    }),
  ),
  price: t.Number({ description: "Defines product's price that has to be added" }),
  product_class: t.Optional(t.String({ description: 'A categorization for the product' })),
  quantity: t.Optional(
    t.Number({ description: "Defines product's quantity that has to be added", default: 0 }),
  ),
  return_accepted: t.Optional(
    t.Boolean({ description: 'Indicates whether the seller allows the buyer to return the item.' }),
  ),
  sales_tax: t.Optional(
    t.Array(t.String(), {
      description:
        'Percent of an item\'s price to be charged as the sales tax for the order. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">sales_tax[<b>tax_percent</b>] = decimal (##.###)</br>sales_tax[<b>tax_state</b>] = string</br>sales_tax[<b>shipping_inc_in_tax</b>] = bool</br></code></div></div>',
    }),
  ),
  search_keywords: t.Optional(t.String({ description: 'Defines unique search keywords' })),
  seller_profiles: t.Optional(
    t.Object(
      {
        payment_profile_id: t.Optional(t.String()),
        return_profile_id: t.Optional(t.String()),
        shipping_profile_id: t.Optional(t.String()),
      },
      {
        description:
          'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">seller_profiles[<b>shipping_profile_id</b>] = integer</br>seller_profiles[<b>payment_profile_id</b>] = integer</br>seller_profiles[<b>return_profile_id</b>] = integer</br></code></div></div>',
      },
    ),
  ),
  seo_url: t.Optional(t.String({ description: 'Defines unique URL for SEO' })),
  shipping_details: t.Optional(
    t.Array(
      t.Object({
        shipping_cost: t.Optional(t.Number()),
        shipping_service: t.Optional(t.String()),
        shipping_type: t.Optional(t.String()),
      }),
      {
        description:
          'The shipping details, including flat and calculated shipping costs and shipping insurance costs. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">shipping_details[0][<b>shipping_type</b>] = string </br>shipping_details[0][<b>shipping_service</b>] = string</br>shipping_details[0][<b>shipping_cost</b>] = decimal</br>shipping_details[1][<b>shipping_type</b>] = string </br>shipping_details[1][<b>shipping_service</b>] = string</br>shipping_details[1][<b>shipping_cost</b>] = decimal</br></code></div></div>',
      },
    ),
  ),
  shipping_template_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The numeric ID of the shipping template associated with the products in Etsy.',
      default: 0,
    }),
  ),
  short_description: t.Optional(t.String({ description: 'Defines short description' })),
  sku: t.Optional(t.String({ description: "Defines product's sku that has to be added" })),
  special_price: t.Optional(
    t.Number({ description: "Defines product's model that has to be added" }),
  ),
  specifics: t.Optional(
    t.Array(t.String(), {
      description:
        'An array of Item Specific Name/Value pairs used by the seller to provide descriptive details of an item in a structured manner.\n        <hr>\n        <div style="font-style:normal">Param structure:\n          <div style="margin-left: 2%;">\n            <code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">\n              specifics[int][<b>name</b>] = string</br>\n              specifics[int][<b>value</b>] = string</br>\n            </code>\n          </div>\n        </div>',
    }),
  ),
  sprice_create: t.Optional(
    t.String({ description: 'Defines the date of special price creation' }),
  ),
  sprice_expire: t.Optional(
    t.String({ description: 'Defines the term of special price offer duration' }),
  ),
  sprice_modified: t.Optional(
    t.String({ description: 'Defines the date of special price modification' }),
  ),
  status: t.Optional(t.String({ description: "Defines product's status" })),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  stores_ids: t.Optional(
    t.String({
      description: "Assign product to the stores that is specified by comma-separated stores' id",
      default: 0,
    }),
  ),
  tags: t.Optional(t.String({ description: 'Product tags' })),
  tax_class_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Defines tax classes where entity has to be added',
    }),
  ),
  taxable: t.Optional(
    t.Boolean({ description: 'Specifies whether a tax is charged', default: true }),
  ),
  tier_prices: t.Optional(
    t.Array(t.Object({ price: t.Optional(t.Number()), quantity: t.Optional(t.Number()) }), {
      description: "Defines product's tier prices",
    }),
  ),
  type: t.Optional(t.String({ description: "Defines product's type", default: 'simple' })),
  upc: t.Optional(
    t.String({
      description:
        'Universal Product Code. A UPC (UPC-A) is a commonly used identifer for many different products.',
    }),
  ),
  url: t.Optional(t.String({ description: "Defines unique product's URL" })),
  viewed_count: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "Specifies the number of product's reviews",
      default: 0,
    }),
  ),
  visible: t.Optional(t.String({ description: 'Set visibility status' })),
  warehouse_id: t.Optional(
    t.String({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
  weight: t.Optional(t.Number({ description: 'Weight', default: 0 })),
  weight_unit: t.Optional(t.String({ description: 'Weight Unit' })),
  wholesale_price: t.Optional(t.Number({ description: "Defines product's sale price" })),
  width: t.Optional(t.Number({ description: "Defines product's width" })),
})

export const ProductImageAddSchema = t.Object({
  content: t.Optional(t.String({ description: 'Content(body) encoded in base64 of image file' })),
  image_name: t.String({ description: "Defines image's name" }),
  label: t.Optional(
    t.String({ description: 'Defines alternative text that has to be attached to the picture' }),
  ),
  lang_id: t.Optional(t.String({ description: 'Add product image on specified language id' })),
  mime: t.Optional(
    t.String({
      description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
    }),
  ),
  position: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Defines image’s position in the list',
      default: 0,
    }),
  ),
  product_id: t.Optional(
    t.String({ description: 'Defines product id where the image should be added' }),
  ),
  product_variant_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: "Defines product's variants specified by variant id",
    }),
  ),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  type: t.UnionEnum(['small', 'base', 'additional', 'thumbnail'], {
    description: "Defines image's types that are specified by comma-separated list",
    default: undefined,
  }),
  url: t.Optional(t.String({ description: 'Defines URL of the image that has to be added' })),
  variant_ids: t.Optional(t.String({ description: "Defines product's variants ids" })),
})

export const ProductPriceAddSchema = t.Object({
  group_prices: t.Optional(
    t.Array(t.Object({ group_id: t.Optional(t.String()), price: t.Optional(t.Number()) }), {
      description: "Defines product's group prices",
    }),
  ),
  product_id: t.Optional(
    t.String({ description: 'Defines the product to which the price has to be added' }),
  ),
})

export const ProductPriceUpdateSchema = t.Object({
  group_prices: t.Optional(
    t.Array(
      t.Object({
        group_id: t.Optional(t.String()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        price: t.Optional(t.Number()),
      }),
      { description: "Defines product's group prices" },
    ),
  ),
  product_id: t.Optional(
    t.String({ description: 'Defines the product where the price has to be updated' }),
  ),
})

export const ProductTaxAddSchema = t.Object({
  name: t.String({ description: 'Defines tax class name where tax has to be added' }),
  product_id: t.Optional(t.String({ description: 'Defines products specified by product id' })),
  tax_rates: t.Array(
    t.Object({
      name: t.Optional(t.String()),
      type: t.Optional(t.String()),
      value: t.Optional(t.Number()),
    }),
    { description: 'Defines tax rates of specified tax classes' },
  ),
})

export const ProductVariantAddSchema = t.Object({
  attributes: t.Optional(
    t.Array(
      t.Object({
        attribute_name: t.Optional(t.String()),
        attribute_price: t.Optional(t.Number()),
        attribute_value: t.Optional(t.String()),
      }),
      { description: "Defines variant's attributes list" },
    ),
  ),
  available_for_sale: t.Optional(
    t.Boolean({
      description: "Specifies the set of visible/invisible product's variants for sale",
      default: true,
    }),
  ),
  available_for_view: t.Optional(
    t.Boolean({
      description: "Specifies the set of visible/invisible product's variants for users",
      default: true,
    }),
  ),
  barcode: t.Optional(
    t.String({
      description: 'A barcode is a unique code composed of numbers used as a product identifier.',
    }),
  ),
  clear_cache: t.Optional(t.Boolean({ description: 'Is cache clear required', default: true })),
  cost_price: t.Optional(t.Number({ description: "Defines new product's cost price" })),
  country_of_origin: t.Optional(
    t.String({ description: 'The country where the inventory item was made' }),
  ),
  created_at: t.Optional(t.String({ description: 'Defines the date of entity creation' })),
  description: t.Optional(t.String({ description: "Specifies variant's description" })),
  harmonized_system_code: t.Optional(
    t.String({
      description:
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
    }),
  ),
  height: t.Optional(t.Number({ description: "Defines product's height" })),
  lang_id: t.Optional(t.String({ description: 'Language id' })),
  length: t.Optional(t.Number({ description: "Defines product's length" })),
  manage_stock: t.Optional(
    t.Boolean({ description: 'Defines inventory tracking for product variant' }),
  ),
  manufacturer: t.Optional(
    t.String({ description: "Specifies the product variant's manufacturer" }),
  ),
  meta_description: t.Optional(
    t.String({ description: 'Defines unique meta description of a entity' }),
  ),
  meta_keywords: t.Optional(
    t.String({ description: 'Defines unique meta keywords for each entity' }),
  ),
  meta_title: t.Optional(t.String({ description: 'Defines unique meta title for each entity' })),
  model: t.String({ description: "Specifies variant's model that has to be added" }),
  name: t.Optional(t.String({ description: "Defines variant's name that has to be added" })),
  price: t.Optional(t.Number({ description: "Defines new product's variant price" })),
  product_id: t.Optional(
    t.String({ description: "Defines product's id where the variant has to be added" }),
  ),
  quantity: t.Optional(
    t.Number({
      description: "Defines product variant's quantity that has to be added",
      default: 0,
    }),
  ),
  short_description: t.Optional(t.String({ description: 'Defines short description' })),
  sku: t.Optional(t.String({ description: "Defines variant's sku that has to be added" })),
  special_price: t.Optional(
    t.Number({ description: "Specifies variant's model that has to be added" }),
  ),
  sprice_create: t.Optional(
    t.String({ description: 'Defines the date of special price creation' }),
  ),
  sprice_expire: t.Optional(
    t.String({ description: 'Defines the term of special price offer duration' }),
  ),
  sprice_modified: t.Optional(
    t.String({ description: 'Defines the date of special price modification' }),
  ),
  store_id: t.Optional(t.String({ description: 'Add variants specified by store id' })),
  tax_class_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Defines tax classes where entity has to be added',
    }),
  ),
  taxable: t.Optional(
    t.Boolean({ description: 'Specifies whether a tax is charged', default: true }),
  ),
  url: t.Optional(t.String({ description: "Defines unique product variant's URL" })),
  warehouse_id: t.Optional(
    t.String({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
  weight: t.Optional(t.Number({ description: 'Weight', default: 0 })),
  weight_unit: t.Optional(t.String({ description: 'Weight Unit' })),
  width: t.Optional(t.Number({ description: "Defines product's width" })),
})

export const ProductVariantImageAddSchema = t.Object({
  content: t.Optional(t.String({ description: 'Content(body) encoded in base64 of image file' })),
  image_name: t.String({ description: "Defines image's name" }),
  label: t.Optional(
    t.String({ description: 'Defines alternative text that has to be attached to the picture' }),
  ),
  mime: t.Optional(
    t.String({
      description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
    }),
  ),
  option_id: t.Optional(
    t.String({
      description: 'Defines option id of the product variant for which the image will be added',
    }),
  ),
  position: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Defines image’s position in the list',
      default: 0,
    }),
  ),
  product_id: t.Optional(
    t.String({ description: 'Defines product id where the variant image has to be added' }),
  ),
  product_variant_id: t.Integer({
    maximum: 9007199254740991,
    description: "Defines product's variants specified by variant id",
  }),
  store_id: t.Optional(t.String({ description: 'Store Id' })),
  type: t.UnionEnum(['small', 'base', 'additional', 'thumbnail'], {
    description: "Defines image's types that are specified by comma-separated list",
    default: 'base',
  }),
  url: t.Optional(t.String({ description: 'Defines URL of the image that has to be added' })),
})

export const ProductVariantPriceAddSchema = t.Object({
  group_prices: t.Optional(
    t.Array(t.Object({ group_id: t.Optional(t.String()), price: t.Optional(t.Number()) }), {
      description: "Defines variants's group prices",
    }),
  ),
  id: t.Optional(
    t.String({ description: 'Defines the variant to which the price has to be added' }),
  ),
})

export const ProductVariantPriceUpdateSchema = t.Object({
  group_prices: t.Optional(
    t.Array(
      t.Object({
        group_id: t.Optional(t.String()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        price: t.Optional(t.Number()),
      }),
      { description: "Defines variants's group prices" },
    ),
  ),
  id: t.Optional(
    t.String({ description: 'Defines the variant where the price has to be updated' }),
  ),
})

export const ProductReviewRatingSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ProductReviewSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  created_time: t.Optional(A2CDateTimeSchema),
  custom_fields: t.Optional(t.Object({})),
  customer_id: t.Optional(t.String()),
  email: t.Optional(t.String()),
  id: t.Optional(t.String()),
  message: t.Optional(t.String()),
  nick_name: t.Optional(t.String()),
  product_id: t.Optional(t.String()),
  rating: t.Optional(t.Number()),
  ratings: t.Optional(t.Array(ProductReviewRatingSchema)),
  status: t.Optional(t.String()),
  summary: t.Optional(t.String()),
})

export const StoreAttributeGroupSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  assigned_attribute_ids: t.Optional(t.Array(t.String())),
  attribute_set_id: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const SubscriberSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  created_time: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  customer_id: t.Optional(t.String()),
  email: t.Optional(t.String()),
  first_name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  last_name: t.Optional(t.String()),
  modified_time: t.Optional(t.String()),
  subscribed: t.Optional(t.Boolean()),
})

export const TaxClassZipCodesRangeSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  from: t.Optional(t.String()),
  to: t.Optional(t.String()),
})

export const TaxClassZipCodesSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  custom_fields: t.Optional(t.Object({})),
  fields: t.Optional(t.Array(TaxClassZipCodesRangeSchema)),
  is_range: t.Optional(t.Boolean()),
  range: t.Optional(t.Array(t.String())),
})

export const TaxClassStatesSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  tax: t.Optional(t.Number()),
  tax_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  zip_codes: t.Optional(t.Array(TaxClassZipCodesSchema)),
})

export const TaxClassCountriesSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  code: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  states: t.Optional(t.Array(TaxClassStatesSchema)),
  tax: t.Optional(t.Number()),
  tax_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const TaxClassRateSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  address: t.Optional(t.Array(t.String())),
  cities: t.Optional(t.Array(t.String())),
  countries: t.Optional(t.Array(TaxClassCountriesSchema)),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  tax: t.Optional(t.Number()),
  tax_based_on: t.Optional(t.String()),
  tax_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  zip_codes: t.Optional(t.Array(TaxClassZipCodesSchema)),
})

export const TaxClassSchema = t.Object({
  additional_fields: t.Optional(t.Object({})),
  avail: t.Optional(t.Boolean()),
  custom_fields: t.Optional(t.Object({})),
  id: t.Optional(t.String()),
  name: t.Optional(t.String()),
  tax: t.Optional(t.Number()),
  tax_rates: t.Optional(t.Array(TaxClassRateSchema)),
  tax_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const WebhookSchema = t.Object({
  action: t.Optional(t.String()),
  active: t.Optional(t.Boolean()),
  additional_fields: t.Optional(t.Object({})),
  callback: t.Optional(t.String()),
  created_at: t.Optional(t.String()),
  custom_fields: t.Optional(t.Object({})),
  entity: t.Optional(t.String()),
  fields: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  label: t.Optional(t.String()),
  store_id: t.Optional(t.String()),
  updated_at: t.Optional(t.String()),
})
