import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const A2CDateTimeSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  format: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type A2CDateTime = Schema.Schema.Type<typeof A2CDateTimeSchema>

export const AccountCartAddSchema = Schema.Struct({
  '3dcart_access_token': Schema.optionalKey(
    Schema.String.annotate({ description: '3DCart Token' }),
  ),
  '3dcart_private_key': Schema.optionalKey(
    Schema.String.annotate({ description: '3DCart Private Key' }),
  ),
  '3dcartapi_api_key': Schema.optionalKey(
    Schema.String.annotate({ description: '3DCart API Key' }),
  ),
  amazon_access_key_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amazon Secret Key Id' }),
  ),
  amazon_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'MWS Auth Token. Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  amazon_marketplaces_ids: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amazon Marketplace IDs comma separated string' }),
  ),
  amazon_secret_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amazon Secret Key' }),
  ),
  amazon_seller_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Amazon Seller ID (Merchant token)' }),
  ),
  amazon_sp_api_environment: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('production')),
  ).annotate({ description: 'Amazon SP API environment' }),
  amazon_sp_aws_region: Schema.Literals(['eu-west-1', 'us-east-1', 'us-west-2']).annotate({
    description: 'Amazon AWS Region',
  }),
  amazon_sp_aws_role_arn: Schema.String.annotate({ description: 'Amazon AWS Role ARN' }),
  amazon_sp_aws_user_key_id: Schema.String.annotate({
    description: 'Amazon AWS user access key ID',
  }),
  amazon_sp_aws_user_secret: Schema.String.annotate({
    description: 'Amazon AWS user secret access key',
  }),
  amazon_sp_client_id: Schema.String.annotate({ description: 'Amazon SP API app client id' }),
  amazon_sp_client_secret: Schema.String.annotate({
    description: 'Amazon SP API app client secret',
  }),
  amazon_sp_refresh_token: Schema.String.annotate({
    description: 'Amazon SP API OAuth refresh token',
  }),
  aspdotnetstorefront_api_pass: Schema.optionalKey(
    Schema.String.annotate({ description: 'AspDotNetStorefront API Password' }),
  ),
  aspdotnetstorefront_api_user: Schema.optionalKey(
    Schema.String.annotate({
      description: "It's a AspDotNetStorefront account for which API is available",
    }),
  ),
  bigcommerceapi_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  bigcommerceapi_admin_account: Schema.optionalKey(
    Schema.String.annotate({ description: "It's a BigCommerce account for which API is enabled" }),
  ),
  bigcommerceapi_api_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Bigcommerce API Key' }),
  ),
  bigcommerceapi_api_path: Schema.optionalKey(
    Schema.String.annotate({ description: 'BigCommerce API URL' }),
  ),
  bigcommerceapi_client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Client ID of the requesting app' }),
  ),
  bigcommerceapi_context: Schema.optionalKey(
    Schema.String.annotate({ description: 'API Path section unique to the store' }),
  ),
  bridge_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This parameter allows to set up store with custom bridge url (also you must use store_root parameter if a bridge folder is not in the root folder of the store)',
    }),
  ),
  cart_id: Schema.Literals([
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
  ]).annotate({ description: 'Store’s identifier which you can get from cart_list method' }),
  commercehq_api_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'CommerceHQ api key' }),
  ),
  commercehq_api_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'CommerceHQ api password' }),
  ),
  db_tables_prefix: Schema.optionalKey(Schema.String.annotate({ description: 'DB tables prefix' })),
  demandware_api_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Demandware api password' }),
  ),
  demandware_client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Demandware client id' }),
  ),
  demandware_user_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Demandware user name' }),
  ),
  demandware_user_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Demandware user password' }),
  ),
  ebay_access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to authenticate API requests.' }),
  ),
  ebay_client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Application ID (AppID).' }),
  ),
  ebay_client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shared Secret from eBay application' }),
  ),
  ebay_environment: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('production')),
  ).annotate({ description: 'eBay environment' }),
  ebay_refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Used to renew the access token.' }),
  ),
  ebay_runame: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The RuName value that eBay assigns to your application.',
    }),
  ),
  ebay_site_id: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'eBay global ID' }),
  ecwid_acess_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  ecwid_store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  etsy_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  etsy_client_id: Schema.String.annotate({ description: 'Etsy Client Id' }),
  etsy_keystring: Schema.optionalKey(Schema.String.annotate({ description: 'Etsy keystring' })),
  etsy_refresh_token: Schema.String.annotate({ description: 'Etsy Refresh token' }),
  etsy_shared_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Etsy shared secret' }),
  ),
  etsy_token_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Secret token authorizing the app to access resources on behalf of a user',
    }),
  ),
  ftp_host: Schema.optionalKey(Schema.String.annotate({ description: 'FTP connection host' })),
  ftp_password: Schema.optionalKey(Schema.String.annotate({ description: 'FTP Password' })),
  ftp_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'FTP Port' }),
  ),
  ftp_store_dir: Schema.optionalKey(Schema.String.annotate({ description: 'FTP Store dir' })),
  ftp_user: Schema.optionalKey(Schema.String.annotate({ description: 'FTP User' })),
  hybris_client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Omni Commerce Connector Client ID' }),
  ),
  hybris_client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Omni Commerce Connector Client Secret' }),
  ),
  hybris_password: Schema.optionalKey(Schema.String.annotate({ description: 'User password' })),
  hybris_username: Schema.optionalKey(Schema.String.annotate({ description: 'User Name' })),
  hybris_websites: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        storeIds: Schema.Array(Schema.String).check(Schema.isMinLength(1)),
        uid: Schema.String,
        url: Schema.String,
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Websites to stores mapping data' }),
  ),
  lightspeed_api_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'LightSpeed api key' }),
  ),
  lightspeed_api_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'LightSpeed api secret' }),
  ),
  magento_access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Magento Access Token' }),
  ),
  magento_consumer_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Magento Consumer Key' }),
  ),
  magento_consumer_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Magento Consumer Secret' }),
  ),
  magento_token_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Magento Token Secret' }),
  ),
  mercado_libre_app_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mercado Libre App ID' }),
  ),
  mercado_libre_app_secret_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mercado Libre App Secret Key' }),
  ),
  mercado_libre_refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Mercado Libre Refresh Token' }),
  ),
  neto_api_key: Schema.optionalKey(Schema.String.annotate({ description: 'Neto API Key' })),
  neto_api_username: Schema.optionalKey(Schema.String.annotate({ description: 'Neto User Name' })),
  prestashop_webservice_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Prestashop webservice key' }),
  ),
  shopify_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    }),
  ),
  shopify_api_key: Schema.optionalKey(Schema.String.annotate({ description: 'Shopify API Key' })),
  shopify_api_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shopify API Password' }),
  ),
  shopify_shared_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shared secret' }),
  ),
  shopware_access_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shopware access key' }),
  ),
  shopware_api_key: Schema.optionalKey(Schema.String.annotate({ description: 'Shopware api key' })),
  shopware_api_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Shopware client secret access key' }),
  ),
  squarespace_api_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Squarespace API Key' }),
  ),
  store_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set this parameter if bridge is already uploaded to store',
    }),
  ),
  store_root: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Absolute path to the store root directory (used with "bridge_url" parameter)',
    }),
  ),
  store_url: Schema.String.annotate({
    description: 'A web address of a store that you would like to connect to API2Cart',
  }),
  validate_version: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    { description: 'Specify if api2cart should validate cart version' },
  ),
  verify: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: "Enables or disables cart's verification",
  }),
  volusion_login: Schema.optionalKey(
    Schema.String.annotate({ description: "It's a Volusion account for which API is enabled" }),
  ),
  volusion_password: Schema.optionalKey(
    Schema.String.annotate({ description: 'Volusion API Password' }),
  ),
  walmart_channel_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Walmart WM_CONSUMER.CHANNEL.TYPE header' }),
  ),
  walmart_client_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Walmart client ID' }),
  ),
  walmart_client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Walmart client secret' }),
  ),
  walmart_environment: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('production')),
  ).annotate({ description: 'Walmart environment' }),
  wc_consumer_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Woocommerce consumer key' }),
  ),
  wc_consumer_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Woocommerce consumer secret' }),
  ),
  wix_app_id: Schema.optionalKey(Schema.String.annotate({ description: 'Wix App ID' })),
  wix_app_secret_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Wix App Secret Key' }),
  ),
  wix_refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Wix refresh token' }),
  ),
  zid_access_token: Schema.optionalKey(Schema.String.annotate({ description: 'Zid Access Token' })),
  zid_authorization: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zid Authorization' }),
  ),
  zid_client_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Zid Client ID' }),
  ),
  zid_client_secret: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zid Client Secret' }),
  ),
  zid_refresh_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'Zid refresh token' }),
  ),
})

export type AccountCartAdd = Schema.Schema.Type<typeof AccountCartAddSchema>

export const BaseCustomerSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
})

export type BaseCustomer = Schema.Schema.Type<typeof BaseCustomerSchema>

export const BasketItemOptionSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  used_in_combination: Schema.optionalKey(Schema.Boolean),
  value: Schema.optionalKey(Schema.String),
  value_id: Schema.optionalKey(Schema.String),
})

export type BasketItemOption = Schema.Schema.Type<typeof BasketItemOptionSchema>

export const BasketItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(BasketItemOptionSchema)),
  parent_id: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  product_id: Schema.optionalKey(Schema.String),
  quantity: Schema.optionalKey(Schema.Number),
  sku: Schema.optionalKey(Schema.String),
  tax: Schema.optionalKey(Schema.Number),
  variant_id: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
  weight_unit: Schema.optionalKey(Schema.String),
})

export type BasketItem = Schema.Schema.Type<typeof BasketItemSchema>

export const CurrencySchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  default: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  iso3: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  rate: Schema.optionalKey(Schema.Number),
  symbol_left: Schema.optionalKey(Schema.String),
  symbol_right: Schema.optionalKey(Schema.String),
})

export type Currency = Schema.Schema.Type<typeof CurrencySchema>

export const BasketSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  basket_products: Schema.optionalKey(Schema.Array(BasketItemSchema)),
  basket_url: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(A2CDateTimeSchema),
  currency: Schema.optionalKey(CurrencySchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  customer: Schema.optionalKey(BaseCustomerSchema),
  id: Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
})

export type Basket = Schema.Schema.Type<typeof BasketSchema>

export const BasketLiveShippingServiceSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  callback: Schema.optionalKey(Schema.String),
  callback_err_cnt: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  enabled_on_store: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type BasketLiveShippingService = Schema.Schema.Type<typeof BasketLiveShippingServiceSchema>

export const ImageSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  alt: Schema.optionalKey(Schema.String),
  avail: Schema.optionalKey(Schema.Boolean),
  create_at: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  file_name: Schema.optionalKey(Schema.String),
  http_path: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  'mime-type': Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
  size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const BrandSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  created_time: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  full_description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  images: Schema.optionalKey(Schema.Array(ImageSchema)),
  meta_description: Schema.optionalKey(Schema.String),
  meta_keywords: Schema.optionalKey(Schema.String),
  meta_title: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  short_description: Schema.optionalKey(Schema.String),
  stores_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  url: Schema.optionalKey(Schema.String),
})

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const OrderShippingMethodSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
})

export type OrderShippingMethod = Schema.Schema.Type<typeof OrderShippingMethodSchema>

export const CarrierSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  shipping_methods: Schema.optionalKey(Schema.Array(OrderShippingMethodSchema)),
})

export type Carrier = Schema.Schema.Type<typeof CarrierSchema>

export const CartShippingZoneSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  country_iso2_codes: Schema.optionalKey(Schema.Array(Schema.String)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type CartShippingZone = Schema.Schema.Type<typeof CartShippingZoneSchema>

export const CartChannelSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  is_enabled: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  platform: Schema.optionalKey(Schema.String),
})

export type CartChannel = Schema.Schema.Type<typeof CartChannelSchema>

export const LanguageSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  iso_code: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const InfoSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  city: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  email: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(Schema.String),
  state_code: Schema.optionalKey(Schema.String),
  street_address: Schema.optionalKey(Schema.String),
  street_address_line_2: Schema.optionalKey(Schema.String),
  zip_code: Schema.optionalKey(Schema.String),
})

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const CartStoreInfoSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  carrier_info: Schema.optionalKey(Schema.Array(CarrierSchema)),
  channels: Schema.optionalKey(Schema.Array(CartChannelSchema)),
  country: Schema.optionalKey(Schema.String),
  currency: Schema.optionalKey(CurrencySchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  default_warehouse_id: Schema.optionalKey(Schema.String),
  dimension_unit: Schema.optionalKey(Schema.String),
  language: Schema.optionalKey(Schema.String),
  multi_store_url: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  prices_include_tax: Schema.optionalKey(Schema.Boolean),
  root_category_id: Schema.optionalKey(Schema.String),
  store_currencies: Schema.optionalKey(Schema.Array(CurrencySchema)),
  store_id: Schema.optionalKey(Schema.String),
  store_languages: Schema.optionalKey(Schema.Array(LanguageSchema)),
  store_owner_info: Schema.optionalKey(InfoSchema),
  timezone: Schema.optionalKey(Schema.String),
  weight_unit: Schema.optionalKey(Schema.String),
})

export type CartStoreInfo = Schema.Schema.Type<typeof CartStoreInfoSchema>

export const CountrySchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code2: Schema.optionalKey(Schema.String),
  code3: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
})

export type Country = Schema.Schema.Type<typeof CountrySchema>

export const StateSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
})

export type State = Schema.Schema.Type<typeof StateSchema>

export const CustomerAddressSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  address1: Schema.optionalKey(Schema.String),
  address2: Schema.optionalKey(Schema.String),
  city: Schema.optionalKey(Schema.String),
  company: Schema.optionalKey(Schema.String),
  country: Schema.optionalKey(CountrySchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  default: Schema.optionalKey(Schema.Boolean),
  fax: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  phone: Schema.optionalKey(Schema.String),
  postcode: Schema.optionalKey(Schema.String),
  region: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(StateSchema),
  type: Schema.optionalKey(Schema.String),
  website: Schema.optionalKey(Schema.String),
})

export type CustomerAddress = Schema.Schema.Type<typeof CustomerAddressSchema>

export const CartWarehouseSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  address: Schema.optionalKey(CustomerAddressSchema),
  avail: Schema.optionalKey(Schema.Boolean),
  carriers_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  stores_ids: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type CartWarehouse = Schema.Schema.Type<typeof CartWarehouseSchema>

export const CartSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  db_prefix: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  shipping_zones: Schema.optionalKey(Schema.Array(CartShippingZoneSchema)),
  stores_info: Schema.optionalKey(Schema.Array(CartStoreInfoSchema)),
  url: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  warehouses: Schema.optionalKey(Schema.Array(CartWarehouseSchema)),
})

export type Cart = Schema.Schema.Type<typeof CartSchema>

export const CartConfigUpdateSchema = Schema.Struct({
  custom_fields: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'This parameter sets the list of params to the shopping cart.',
    }),
  ),
  db_tables_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
    }),
  ),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
})

export type CartConfigUpdate = Schema.Schema.Type<typeof CartConfigUpdateSchema>

export const CartCouponAddSchema = Schema.Struct({
  action_amount: Schema.Number.annotate({ description: 'Defines the discount amount value.' }),
  action_apply_to: Schema.Literals(['order_total', 'item_price', 'shipping']).annotate({
    description: 'Defines where discount should be applied',
  }),
  action_condition_entity: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines entity for action condition.' }),
  ),
  action_condition_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines entity attribute code for action condition.' }),
  ),
  action_condition_operator: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines condition operator.' }),
  ),
  action_condition_value: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines condition attribute value/s. Can be comma separated string.',
    }),
  ),
  action_scope: Schema.Literals(['order', 'matching_items']).annotate({
    description:
      'Specify how discount should be applied. If scope=matching_items, then discount will be applied to each of the items that match action conditions. Scope order means that discount will be applied once.',
  }),
  action_type: Schema.Literals(['percent', 'fixed']).annotate({
    description: 'Coupon discount type',
  }),
  code: Schema.String.annotate({ description: 'Coupon code' }),
  codes: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'Entity codes' })),
  date_end: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines when discount code will be expired.' }),
  ),
  date_start: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('now'))).annotate({
    description: 'Defines when discount code will be available.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Coupon name' })),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  usage_limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Usage limit for coupon.' }),
  ),
  usage_limit_per_customer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Usage limit per customer.' }),
  ),
})

export type CartCouponAdd = Schema.Schema.Type<typeof CartCouponAddSchema>

export const CartMetaDataSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  namespace: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type CartMetaData = Schema.Schema.Type<typeof CartMetaDataSchema>

type CouponConditionType = {
  additional_fields?: { [key: string]: unknown }
  custom_fields?: { [key: string]: unknown }
  entity?: string
  id?: string
  key?: string
  logic_operator?: string
  match_items?: string
  operator?: string
  'sub-conditions'?: readonly CouponConditionType[]
  value?: string
}

export const CouponConditionSchema: Schema.Codec<CouponConditionType, unknown> = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  entity: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  logic_operator: Schema.optionalKey(Schema.String),
  match_items: Schema.optionalKey(Schema.String),
  operator: Schema.optionalKey(Schema.String),
  'sub-conditions': Schema.optionalKey(Schema.Array(Schema.suspend(() => CouponConditionSchema))),
  value: Schema.optionalKey(Schema.String),
})

export type CouponCondition = Schema.Schema.Type<typeof CouponConditionSchema>

export const CatalogPriceRuleActionSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  apply_to: Schema.optionalKey(Schema.String),
  conditions: Schema.optionalKey(Schema.Array(CouponConditionSchema)),
  currency_code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  include_tax: Schema.optionalKey(Schema.Boolean),
  quantity: Schema.optionalKey(Schema.Number),
  scope: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Number),
})

export type CatalogPriceRuleAction = Schema.Schema.Type<typeof CatalogPriceRuleActionSchema>

export const CatalogPriceRuleSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(CatalogPriceRuleActionSchema)),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  conditions: Schema.optionalKey(Schema.Array(CouponConditionSchema)),
  created_time: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  date_end: Schema.optionalKey(A2CDateTimeSchema),
  date_start: Schema.optionalKey(A2CDateTimeSchema),
  description: Schema.optionalKey(Schema.String),
  gid: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  short_description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  usage_count: Schema.optionalKey(Schema.Number),
  uses_per_order_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CatalogPriceRule = Schema.Schema.Type<typeof CatalogPriceRuleSchema>

export const CategorySchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  images: Schema.optionalKey(Schema.Array(ImageSchema)),
  keywords: Schema.optionalKey(Schema.String),
  meta_description: Schema.optionalKey(Schema.String),
  meta_title: Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  parent_id: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  seo_url: Schema.optionalKey(Schema.String),
  short_description: Schema.optionalKey(Schema.String),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  stores_ids: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ProductAdvancedPriceSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  expire_time: Schema.optionalKey(A2CDateTimeSchema),
  group_id: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  quantity_from: Schema.optionalKey(Schema.Number),
  start_time: Schema.optionalKey(A2CDateTimeSchema),
  value: Schema.optionalKey(Schema.Number),
})

export type ProductAdvancedPrice = Schema.Schema.Type<typeof ProductAdvancedPriceSchema>

export const ProductChildItemCombinationSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  option_id: Schema.optionalKey(Schema.String),
  option_value_id: Schema.optionalKey(Schema.String),
})

export type ProductChildItemCombination = Schema.Schema.Type<
  typeof ProductChildItemCombinationSchema
>

export const ProductInventorySchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  in_stock: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quantity: Schema.optionalKey(Schema.Number),
  warehouse_id: Schema.optionalKey(Schema.String),
})

export type ProductInventory = Schema.Schema.Type<typeof ProductInventorySchema>

export const ChildSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  advanced_price: Schema.optionalKey(Schema.Array(ProductAdvancedPriceSchema)),
  allow_backorders: Schema.optionalKey(Schema.Boolean),
  avail_for_sale: Schema.optionalKey(Schema.Boolean),
  combination: Schema.optionalKey(Schema.Array(ProductChildItemCombinationSchema)),
  cost_price: Schema.optionalKey(Schema.Number),
  created_time: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  default_price: Schema.optionalKey(Schema.Number),
  default_qty_in_pack: Schema.optionalKey(Schema.Number),
  dimensions_unit: Schema.optionalKey(Schema.String),
  ean: Schema.optionalKey(Schema.String),
  full_description: Schema.optionalKey(Schema.String),
  gtin: Schema.optionalKey(Schema.String),
  height: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.String),
  images: Schema.optionalKey(Schema.Array(ImageSchema)),
  in_stock: Schema.optionalKey(Schema.Boolean),
  inventory: Schema.optionalKey(Schema.Array(ProductInventorySchema)),
  inventory_level: Schema.optionalKey(Schema.Number),
  is_qty_in_pack_fixed: Schema.optionalKey(Schema.Boolean),
  isbn: Schema.optionalKey(Schema.String),
  length: Schema.optionalKey(Schema.Number),
  list_price: Schema.optionalKey(Schema.Number),
  manage_stock: Schema.optionalKey(Schema.Boolean),
  meta_description: Schema.optionalKey(Schema.String),
  meta_keywords: Schema.optionalKey(Schema.String),
  meta_title: Schema.optionalKey(Schema.String),
  min_quantity: Schema.optionalKey(Schema.Number),
  modified_time: Schema.optionalKey(A2CDateTimeSchema),
  mpn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  parent_id: Schema.optionalKey(Schema.String),
  short_description: Schema.optionalKey(Schema.String),
  sku: Schema.optionalKey(Schema.String),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tax_class_id: Schema.optionalKey(Schema.String),
  upc: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
  weight_unit: Schema.optionalKey(Schema.String),
  wholesale_price: Schema.optionalKey(Schema.Number),
  width: Schema.optionalKey(Schema.Number),
})

export type Child = Schema.Schema.Type<typeof ChildSchema>

export const CouponActionSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  amount: Schema.optionalKey(Schema.Number),
  apply_to: Schema.optionalKey(Schema.String),
  conditions: Schema.optionalKey(Schema.Array(CouponConditionSchema)),
  currency_code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  discount_quantity_step: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  discounted_quantity: Schema.optionalKey(Schema.Number),
  include_tax: Schema.optionalKey(Schema.Boolean),
  logic_operator: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type CouponAction = Schema.Schema.Type<typeof CouponActionSchema>

export const CouponCodeSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  used_times: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type CouponCode = Schema.Schema.Type<typeof CouponCodeSchema>

export const CouponHistorySchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  amount: Schema.optionalKey(Schema.Number),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  order_id: Schema.optionalKey(Schema.String),
})

export type CouponHistory = Schema.Schema.Type<typeof CouponHistorySchema>

export const CouponSchema = Schema.Struct({
  actions: Schema.optionalKey(Schema.Array(CouponActionSchema)),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  code: Schema.optionalKey(Schema.String),
  codes: Schema.optionalKey(Schema.Array(CouponCodeSchema)),
  conditions: Schema.optionalKey(Schema.Array(CouponConditionSchema)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  date_end: Schema.optionalKey(A2CDateTimeSchema),
  date_start: Schema.optionalKey(A2CDateTimeSchema),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  logic_operator: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  usage_history: Schema.optionalKey(Schema.Array(CouponHistorySchema)),
  usage_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  usage_limit_per_customer: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  used_times: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type Coupon = Schema.Schema.Type<typeof CouponSchema>

export const CustomerGroupSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})

export type CustomerGroup = Schema.Schema.Type<typeof CustomerGroupSchema>

export const CustomerSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  address_book: Schema.optionalKey(Schema.Array(CustomerAddressSchema)),
  birth_day: Schema.optionalKey(A2CDateTimeSchema),
  company: Schema.optionalKey(Schema.String),
  created_time: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  email: Schema.optionalKey(Schema.String),
  fax: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  gender: Schema.optionalKey(Schema.String),
  group: Schema.optionalKey(Schema.Array(CustomerGroupSchema)),
  id: Schema.optionalKey(Schema.String),
  ip_address: Schema.optionalKey(Schema.String),
  last_login: Schema.optionalKey(A2CDateTimeSchema),
  last_name: Schema.optionalKey(Schema.String),
  last_order_id: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(A2CDateTimeSchema),
  news_letter_subscription: Schema.optionalKey(Schema.Boolean),
  orders_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  phone: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  stores_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  website: Schema.optionalKey(Schema.String),
})

export type Customer = Schema.Schema.Type<typeof CustomerSchema>

export const CustomerAddSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        address_book_address1: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's first address in the address book",
          }),
        ),
        address_book_address2: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's second address in the address book",
          }),
        ),
        address_book_city: Schema.optionalKey(
          Schema.String.annotate({ description: "Specifies customer's city in the address book" }),
        ),
        address_book_company: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's company name in the address book",
          }),
        ),
        address_book_country: Schema.optionalKey(
          Schema.String.annotate({ description: 'ISO code or name of country' }),
        ),
        address_book_default: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Defines whether the address is used by default',
          }),
        ),
        address_book_fax: Schema.optionalKey(
          Schema.String.annotate({ description: "Specifies customer's fax in the address book" }),
        ),
        address_book_first_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's first name in the address book",
          }),
        ),
        address_book_gender: Schema.optionalKey(
          Schema.String.annotate({ description: "Specifies customer's gender" }),
        ),
        address_book_last_name: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's last name in the address book",
          }),
        ),
        address_book_phone: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's phone number in the address book",
          }),
        ),
        address_book_postcode: Schema.optionalKey(
          Schema.String.annotate({ description: "Specifies customer's postcode" }),
        ),
        address_book_region: Schema.optionalKey(
          Schema.String.annotate({ description: "Specifies customer's region" }),
        ),
        address_book_state: Schema.optionalKey(
          Schema.String.annotate({ description: 'ISO code or name of state.' }),
        ),
        address_book_type: Schema.optionalKey(
          Schema.String.annotate({ description: "Specifies customer's address type" }),
        ),
        address_book_website: Schema.optionalKey(
          Schema.String.annotate({
            description: "Specifies customer's website in the address book",
          }),
        ),
      }),
    ),
  ),
  birth_day: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines customer's birthday" }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines customer's company" }),
  ),
  created_time: Schema.optionalKey(
    Schema.String.annotate({ description: "Entity's date creation" }),
  ),
  email: Schema.String.annotate({ description: "Defines customer's email" }),
  fax: Schema.optionalKey(Schema.String.annotate({ description: "Defines customer's fax" })),
  first_name: Schema.String.annotate({ description: "Defines customer's first name" }),
  gender: Schema.optionalKey(Schema.String.annotate({ description: "Defines customer's gender" })),
  group: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the group where the customer' }),
  ),
  last_login: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines customer's last login time" }),
  ),
  last_name: Schema.String.annotate({ description: "Defines customer's last name" }),
  login: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies customer's login name" }),
  ),
  modified_time: Schema.optionalKey(
    Schema.String.annotate({ description: "Entity's date modification" }),
  ),
  news_letter_subscription: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description: 'Defines whether the newsletter subscription is available for the user',
  }),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines customer's unique password" }),
  ),
  phone: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines customer's phone number" }),
  ),
  status: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('enabled'))).annotate({
    description: "Defines customer's status",
  }),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  website: Schema.optionalKey(Schema.String.annotate({ description: 'Link to customer website' })),
})

export type CustomerAdd = Schema.Schema.Type<typeof CustomerAddSchema>

export const CustomerAttributeValueSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type CustomerAttributeValue = Schema.Schema.Type<typeof CustomerAttributeValueSchema>

export const CustomerAttributeSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  attribute_id: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(CustomerAttributeValueSchema)),
})

export type CustomerAttribute = Schema.Schema.Type<typeof CustomerAttributeSchema>

export const GiftCardSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  amount: Schema.optionalKey(Schema.Number),
  avail_to: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  currency_code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  free_product_ids: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  initial_amount: Schema.optionalKey(Schema.Number),
  issuer_email: Schema.optionalKey(Schema.String),
  issuer_name: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  recipient_email: Schema.optionalKey(Schema.String),
  recipient_name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  usage_history: Schema.optionalKey(Schema.Array(CouponHistorySchema)),
})

export type GiftCard = Schema.Schema.Type<typeof GiftCardSchema>

export const PaginationSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  next: Schema.optionalKey(Schema.String),
  previous: Schema.optionalKey(Schema.String),
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const StoreAttributeSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  default_values: Schema.optionalKey(Schema.Array(Schema.String)),
  id: Schema.optionalKey(Schema.String),
  lang_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  required: Schema.optionalKey(Schema.Boolean),
  store_id: Schema.optionalKey(Schema.String),
  system: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
  visible: Schema.optionalKey(Schema.Boolean),
})

export type StoreAttribute = Schema.Schema.Type<typeof StoreAttributeSchema>

export const ResponseAttributeListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  attribute: Schema.optionalKey(Schema.Array(StoreAttributeSchema)),
  attributes_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
})

export type ResponseAttributeListResult = Schema.Schema.Type<
  typeof ResponseAttributeListResultSchema
>

export const ModelResponseAttributeListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseAttributeListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseAttributeList = Schema.Schema.Type<typeof ModelResponseAttributeListSchema>

export const ResponseCartCatalogPriceRulesListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  catalog_price_rules: Schema.optionalKey(Schema.Array(CatalogPriceRuleSchema)),
  catalog_price_rules_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
})

export type ResponseCartCatalogPriceRulesListResult = Schema.Schema.Type<
  typeof ResponseCartCatalogPriceRulesListResultSchema
>

export const ModelResponseCartCatalogPriceRulesListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCartCatalogPriceRulesListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCartCatalogPriceRulesList = Schema.Schema.Type<
  typeof ModelResponseCartCatalogPriceRulesListSchema
>

export const ResponseCartCouponListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  coupon: Schema.optionalKey(Schema.Array(CouponSchema)),
  coupon_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
})

export type ResponseCartCouponListResult = Schema.Schema.Type<
  typeof ResponseCartCouponListResultSchema
>

export const ModelResponseCartCouponListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCartCouponListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCartCouponList = Schema.Schema.Type<
  typeof ModelResponseCartCouponListSchema
>

export const ResponseCartGiftcardListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  gift_card: Schema.optionalKey(Schema.Array(GiftCardSchema)),
})

export type ResponseCartGiftcardListResult = Schema.Schema.Type<
  typeof ResponseCartGiftcardListResultSchema
>

export const ModelResponseCartGiftCardListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCartGiftcardListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCartGiftCardList = Schema.Schema.Type<
  typeof ModelResponseCartGiftCardListSchema
>

export const ResponseCartMetaDataListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  items: Schema.optionalKey(Schema.Array(CartMetaDataSchema)),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseCartMetaDataListResult = Schema.Schema.Type<
  typeof ResponseCartMetaDataListResultSchema
>

export const ModelResponseCartMetaDataListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCartMetaDataListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCartMetaDataList = Schema.Schema.Type<
  typeof ModelResponseCartMetaDataListSchema
>

export const ScriptSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  created_time: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(Schema.String),
  html: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  load_method: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(A2CDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
  src: Schema.optionalKey(Schema.String),
})

export type Script = Schema.Schema.Type<typeof ScriptSchema>

export const ResponseCartScriptListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  scripts: Schema.optionalKey(Schema.Array(ScriptSchema)),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseCartScriptListResult = Schema.Schema.Type<
  typeof ResponseCartScriptListResultSchema
>

export const ModelResponseCartScriptListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCartScriptListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCartScriptList = Schema.Schema.Type<
  typeof ModelResponseCartScriptListSchema
>

export const ResponseCategoryListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  categories_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  category: Schema.optionalKey(Schema.Array(CategorySchema)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
})

export type ResponseCategoryListResult = Schema.Schema.Type<typeof ResponseCategoryListResultSchema>

export const ModelResponseCategoryListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCategoryListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCategoryList = Schema.Schema.Type<typeof ModelResponseCategoryListSchema>

export const ResponseCustomerAttributeListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  items: Schema.optionalKey(Schema.Array(CustomerAttributeSchema)),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseCustomerAttributeListResult = Schema.Schema.Type<
  typeof ResponseCustomerAttributeListResultSchema
>

export const ModelResponseCustomerAttributeListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCustomerAttributeListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCustomerAttributeList = Schema.Schema.Type<
  typeof ModelResponseCustomerAttributeListSchema
>

export const ResponseCustomerGroupListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  group: Schema.optionalKey(Schema.Array(CustomerGroupSchema)),
  group_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseCustomerGroupListResult = Schema.Schema.Type<
  typeof ResponseCustomerGroupListResultSchema
>

export const ModelResponseCustomerGroupListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCustomerGroupListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCustomerGroupList = Schema.Schema.Type<
  typeof ModelResponseCustomerGroupListSchema
>

export const ResponseCustomerListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  customer: Schema.optionalKey(Schema.Array(CustomerSchema)),
  customers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseCustomerListResult = Schema.Schema.Type<typeof ResponseCustomerListResultSchema>

export const ModelResponseCustomerListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseCustomerListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseCustomerList = Schema.Schema.Type<typeof ModelResponseCustomerListSchema>

export const OrderItemOptionSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
  option_id: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  product_option_value_id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
})

export type OrderItemOption = Schema.Schema.Type<typeof OrderItemOptionSchema>

export const OrderItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  barcode: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  discount_amount: Schema.optionalKey(Schema.Number),
  model: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  options: Schema.optionalKey(Schema.Array(OrderItemOptionSchema)),
  order_product_id: Schema.optionalKey(Schema.String),
  parent_order_product_id: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  price_inc_tax: Schema.optionalKey(Schema.Number),
  product_id: Schema.optionalKey(Schema.String),
  quantity: Schema.optionalKey(Schema.Number),
  tax_percent: Schema.optionalKey(Schema.Number),
  tax_value: Schema.optionalKey(Schema.Number),
  tax_value_after_discount: Schema.optionalKey(Schema.Number),
  total_price: Schema.optionalKey(Schema.Number),
  variant_id: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
  weight_unit: Schema.optionalKey(Schema.String),
})

export type OrderItem = Schema.Schema.Type<typeof OrderItemSchema>

export const OrderTotalsSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  discount: Schema.optionalKey(Schema.Number),
  shipping: Schema.optionalKey(Schema.Number),
  subtotal: Schema.optionalKey(Schema.Number),
  tax: Schema.optionalKey(Schema.Number),
  total: Schema.optionalKey(Schema.Number),
})

export type OrderTotals = Schema.Schema.Type<typeof OrderTotalsSchema>

export const OrderAbandonedSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  basket_id: Schema.optionalKey(Schema.String),
  basket_url: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(A2CDateTimeSchema),
  currency: Schema.optionalKey(CurrencySchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  customer: Schema.optionalKey(BaseCustomerSchema),
  id: Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
  order_products: Schema.optionalKey(Schema.Array(OrderItemSchema)),
  totals: Schema.optionalKey(OrderTotalsSchema),
})

export type OrderAbandoned = Schema.Schema.Type<typeof OrderAbandonedSchema>

export const ResponseOrderAbandonedListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  order: Schema.optionalKey(Schema.Array(OrderAbandonedSchema)),
})

export type ResponseOrderAbandonedListResult = Schema.Schema.Type<
  typeof ResponseOrderAbandonedListResultSchema
>

export const ModelResponseOrderAbandonedListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseOrderAbandonedListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseOrderAbandonedList = Schema.Schema.Type<
  typeof ModelResponseOrderAbandonedListSchema
>

export const OrderTotalsNewDiscountSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Number),
})

export type OrderTotalsNewDiscount = Schema.Schema.Type<typeof OrderTotalsNewDiscountSchema>

export const OrderPaymentMethodSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
})

export type OrderPaymentMethod = Schema.Schema.Type<typeof OrderPaymentMethodSchema>

export const OrderStatusRefundItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  order_product_id: Schema.optionalKey(Schema.String),
  product_id: Schema.optionalKey(Schema.String),
  qty: Schema.optionalKey(Schema.Number),
  refund: Schema.optionalKey(Schema.Number),
  variant_id: Schema.optionalKey(Schema.String),
})

export type OrderStatusRefundItem = Schema.Schema.Type<typeof OrderStatusRefundItemSchema>

export const OrderRefundSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  comment: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  fee: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.String),
  items: Schema.optionalKey(Schema.Array(OrderStatusRefundItemSchema)),
  modified_time: Schema.optionalKey(A2CDateTimeSchema),
  shipping: Schema.optionalKey(Schema.Number),
  tax: Schema.optionalKey(Schema.Number),
  total: Schema.optionalKey(Schema.Number),
})

export type OrderRefund = Schema.Schema.Type<typeof OrderRefundSchema>

export const OrderStatusHistoryItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  comment: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(A2CDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  notify: Schema.optionalKey(Schema.Boolean),
})

export type OrderStatusHistoryItem = Schema.Schema.Type<typeof OrderStatusHistoryItemSchema>

export const OrderStatusRefundSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  comment: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  fee: Schema.optionalKey(Schema.Number),
  refunded_items: Schema.optionalKey(Schema.Array(OrderStatusRefundItemSchema)),
  shipping: Schema.optionalKey(Schema.Number),
  tax: Schema.optionalKey(Schema.Number),
  time: Schema.optionalKey(A2CDateTimeSchema),
  total_refunded: Schema.optionalKey(Schema.Number),
})

export type OrderStatusRefund = Schema.Schema.Type<typeof OrderStatusRefundSchema>

export const OrderStatusSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  history: Schema.optionalKey(Schema.Array(OrderStatusHistoryItemSchema)),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  refund_info: Schema.optionalKey(OrderStatusRefundSchema),
})

export type OrderStatus = Schema.Schema.Type<typeof OrderStatusSchema>

export const OrderTotalSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  shipping_ex_tax: Schema.optionalKey(Schema.Number),
  subtotal_ex_tax: Schema.optionalKey(Schema.Number),
  total: Schema.optionalKey(Schema.Number),
  total_discount: Schema.optionalKey(Schema.Number),
  total_paid: Schema.optionalKey(Schema.Number),
  total_tax: Schema.optionalKey(Schema.Number),
  wrapping_ex_tax: Schema.optionalKey(Schema.Number),
})

export type OrderTotal = Schema.Schema.Type<typeof OrderTotalSchema>

export const OrderSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  basket_id: Schema.optionalKey(Schema.String),
  billing_address: Schema.optionalKey(CustomerAddressSchema),
  bundles: Schema.optionalKey(Schema.Array(OrderItemSchema)),
  channel_id: Schema.optionalKey(Schema.String),
  comment: Schema.optionalKey(Schema.String),
  create_at: Schema.optionalKey(A2CDateTimeSchema),
  currency: Schema.optionalKey(CurrencySchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  customer: Schema.optionalKey(BaseCustomerSchema),
  discounts: Schema.optionalKey(Schema.Array(OrderTotalsNewDiscountSchema)),
  finished_time: Schema.optionalKey(A2CDateTimeSchema),
  gift_message: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
  order_details_url: Schema.optionalKey(Schema.String),
  order_id: Schema.optionalKey(Schema.String),
  order_products: Schema.optionalKey(Schema.Array(OrderItemSchema)),
  payment_method: Schema.optionalKey(OrderPaymentMethodSchema),
  refunds: Schema.optionalKey(Schema.Array(OrderRefundSchema)),
  shipping_address: Schema.optionalKey(CustomerAddressSchema),
  shipping_method: Schema.optionalKey(OrderShippingMethodSchema),
  shipping_methods: Schema.optionalKey(Schema.Array(OrderShippingMethodSchema)),
  status: Schema.optionalKey(OrderStatusSchema),
  store_id: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(OrderTotalSchema),
  totals: Schema.optionalKey(OrderTotalsSchema),
  warehouses_ids: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const ResponseOrderListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  order: Schema.optionalKey(Schema.Array(OrderSchema)),
  orders_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseOrderListResult = Schema.Schema.Type<typeof ResponseOrderListResultSchema>

export const ModelResponseOrderListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseOrderListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseOrderList = Schema.Schema.Type<typeof ModelResponseOrderListSchema>

export const OrderPreestimateShippingSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  carrier_code: Schema.optionalKey(Schema.String),
  carrier_name: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  delivery_time: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  method_code: Schema.optionalKey(Schema.String),
  method_name: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  price_inc_tax: Schema.optionalKey(Schema.Number),
})

export type OrderPreestimateShipping = Schema.Schema.Type<typeof OrderPreestimateShippingSchema>

export const ResponseOrderPreestimateShippingListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  preestimate_shippings: Schema.optionalKey(Schema.Array(OrderPreestimateShippingSchema)),
  preestimate_shippings_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseOrderPreestimateShippingListResult = Schema.Schema.Type<
  typeof ResponseOrderPreestimateShippingListResultSchema
>

export const ModelResponseOrderPreestimateShippingListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseOrderPreestimateShippingListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseOrderPreestimateShippingList = Schema.Schema.Type<
  typeof ModelResponseOrderPreestimateShippingListSchema
>

export const ShipmentItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  model: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  order_product_id: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  product_id: Schema.optionalKey(Schema.String),
  quantity: Schema.optionalKey(Schema.Number),
  variant_id: Schema.optionalKey(Schema.String),
})

export type ShipmentItem = Schema.Schema.Type<typeof ShipmentItemSchema>

export const ShipmentTrackingNumberSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  carrier_id: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  tracking_number: Schema.optionalKey(Schema.String),
})

export type ShipmentTrackingNumber = Schema.Schema.Type<typeof ShipmentTrackingNumberSchema>

export const ShipmentSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  created_at: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  is_shipped: Schema.optionalKey(Schema.Boolean),
  items: Schema.optionalKey(Schema.Array(ShipmentItemSchema)),
  modified_time: Schema.optionalKey(A2CDateTimeSchema),
  order_id: Schema.optionalKey(Schema.String),
  shipment_provider: Schema.optionalKey(Schema.String),
  tracking_numbers: Schema.optionalKey(Schema.Array(ShipmentTrackingNumberSchema)),
  warehouse_id: Schema.optionalKey(Schema.String),
})

export type Shipment = Schema.Schema.Type<typeof ShipmentSchema>

export const ResponseOrderShipmentListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  shipment: Schema.optionalKey(Schema.Array(ShipmentSchema)),
  shipment_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseOrderShipmentListResult = Schema.Schema.Type<
  typeof ResponseOrderShipmentListResultSchema
>

export const ModelResponseOrderShipmentListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseOrderShipmentListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseOrderShipmentList = Schema.Schema.Type<
  typeof ModelResponseOrderShipmentListSchema
>

export const OrderTransactionSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  amount: Schema.optionalKey(Schema.Number),
  avs_message: Schema.optionalKey(Schema.String),
  avs_postal_resp_code: Schema.optionalKey(Schema.String),
  avs_street_resp_code: Schema.optionalKey(Schema.String),
  card_bin: Schema.optionalKey(Schema.String),
  card_brand: Schema.optionalKey(Schema.String),
  card_last_four: Schema.optionalKey(Schema.String),
  created_time: Schema.optionalKey(A2CDateTimeSchema),
  currency: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  cvv_code: Schema.optionalKey(Schema.String),
  cvv_message: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  gateway: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  is_test_mode: Schema.optionalKey(Schema.Boolean),
  order_id: Schema.optionalKey(Schema.String),
  parent_id: Schema.optionalKey(Schema.String),
  reference_number: Schema.optionalKey(Schema.String),
  settlement_amount: Schema.optionalKey(Schema.Number),
  settlement_created_time: Schema.optionalKey(A2CDateTimeSchema),
  settlement_currency: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  transaction_id: Schema.optionalKey(Schema.String),
})

export type OrderTransaction = Schema.Schema.Type<typeof OrderTransactionSchema>

export const ResponseOrderTransactionListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  transactions: Schema.optionalKey(Schema.Array(OrderTransactionSchema)),
  transactions_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseOrderTransactionListResult = Schema.Schema.Type<
  typeof ResponseOrderTransactionListResultSchema
>

export const ModelResponseOrderTransactionListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseOrderTransactionListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseOrderTransactionList = Schema.Schema.Type<
  typeof ModelResponseOrderTransactionListSchema
>

export const ProductAttributeSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  attribute_group_id: Schema.optionalKey(Schema.String),
  attribute_id: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  lang_id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  product_id: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(Schema.Boolean),
  store_id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  variant_id: Schema.optionalKey(Schema.String),
  visible: Schema.optionalKey(Schema.Boolean),
})

export type ProductAttribute = Schema.Schema.Type<typeof ProductAttributeSchema>

export const ResponseProductAttributeListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  attribute: Schema.optionalKey(Schema.Array(ProductAttributeSchema)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
})

export type ResponseProductAttributeListResult = Schema.Schema.Type<
  typeof ResponseProductAttributeListResultSchema
>

export const ModelResponseProductAttributeListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseProductAttributeListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseProductAttributeList = Schema.Schema.Type<
  typeof ModelResponseProductAttributeListSchema
>

export const ResponseProductChildItemListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  children: Schema.optionalKey(Schema.Array(ChildSchema)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseProductChildItemListResult = Schema.Schema.Type<
  typeof ResponseProductChildItemListResultSchema
>

export const ModelResponseProductChildItemListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseProductChildItemListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseProductChildItemList = Schema.Schema.Type<
  typeof ModelResponseProductChildItemListSchema
>

export const ProductGroupItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  child_item_id: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  default_qty_in_pack: Schema.optionalKey(Schema.String),
  is_qty_in_pack_fixed: Schema.optionalKey(Schema.Boolean),
  product_id: Schema.optionalKey(Schema.String),
})

export type ProductGroupItem = Schema.Schema.Type<typeof ProductGroupItemSchema>

export const ProductGroupPriceSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  expire_time: Schema.optionalKey(Schema.String),
  group_id: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  quantity: Schema.optionalKey(Schema.Number),
  start_time: Schema.optionalKey(Schema.String),
  store_id: Schema.optionalKey(Schema.String),
})

export type ProductGroupPrice = Schema.Schema.Type<typeof ProductGroupPriceSchema>

export const ProductOptionItemSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.String),
  product_option_item_id: Schema.optionalKey(Schema.String),
  quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sku: Schema.optionalKey(Schema.String),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type_price: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.String),
})

export type ProductOptionItem = Schema.Schema.Type<typeof ProductOptionItemSchema>

export const ProductOptionSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  available: Schema.optionalKey(Schema.Boolean),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  option_items: Schema.optionalKey(Schema.Array(ProductOptionItemSchema)),
  product_option_id: Schema.optionalKey(Schema.String),
  required: Schema.optionalKey(Schema.Boolean),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.optionalKey(Schema.String),
  used_in_combination: Schema.optionalKey(Schema.Boolean),
})

export type ProductOption = Schema.Schema.Type<typeof ProductOptionSchema>

export const SpecialPriceSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  expired_at: Schema.optionalKey(A2CDateTimeSchema),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
  value: Schema.optionalKey(Schema.Number),
})

export type SpecialPrice = Schema.Schema.Type<typeof SpecialPriceSchema>

export const ProductTierPriceSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  price: Schema.optionalKey(Schema.Number),
  qty: Schema.optionalKey(Schema.Number),
})

export type ProductTierPrice = Schema.Schema.Type<typeof ProductTierPriceSchema>

export const ProductSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  advanced_price: Schema.optionalKey(Schema.Array(ProductAdvancedPriceSchema)),
  avail_sale: Schema.optionalKey(Schema.Boolean),
  avail_view: Schema.optionalKey(Schema.Boolean),
  backorders: Schema.optionalKey(Schema.String),
  categories_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  cost_price: Schema.optionalKey(Schema.Number),
  create_at: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  description: Schema.optionalKey(Schema.String),
  dimensions_unit: Schema.optionalKey(Schema.String),
  group_items: Schema.optionalKey(Schema.Array(ProductGroupItemSchema)),
  group_price: Schema.optionalKey(Schema.Array(ProductGroupPriceSchema)),
  height: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.String),
  images: Schema.optionalKey(Schema.Array(ImageSchema)),
  inventory: Schema.optionalKey(Schema.Array(ProductInventorySchema)),
  is_downloadable: Schema.optionalKey(Schema.Boolean),
  is_stock_managed: Schema.optionalKey(Schema.Boolean),
  is_virtual: Schema.optionalKey(Schema.Boolean),
  length: Schema.optionalKey(Schema.Number),
  manage_stock: Schema.optionalKey(Schema.String),
  meta_description: Schema.optionalKey(Schema.String),
  meta_keywords: Schema.optionalKey(Schema.String),
  meta_title: Schema.optionalKey(Schema.String),
  modified_at: Schema.optionalKey(A2CDateTimeSchema),
  name: Schema.optionalKey(Schema.String),
  price: Schema.optionalKey(Schema.Number),
  product_options: Schema.optionalKey(Schema.Array(ProductOptionSchema)),
  quantity: Schema.optionalKey(Schema.Number),
  related_products_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  seo_url: Schema.optionalKey(Schema.String),
  short_description: Schema.optionalKey(Schema.String),
  sort_order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  special_price: Schema.optionalKey(SpecialPriceSchema),
  stores_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  tax_class_id: Schema.optionalKey(Schema.String),
  tier_price: Schema.optionalKey(Schema.Array(ProductTierPriceSchema)),
  type: Schema.optionalKey(Schema.String),
  u_brand: Schema.optionalKey(Schema.String),
  u_brand_id: Schema.optionalKey(Schema.String),
  u_model: Schema.optionalKey(Schema.String),
  u_mpn: Schema.optionalKey(Schema.String),
  u_sku: Schema.optionalKey(Schema.String),
  u_upc: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.Number),
  weight_unit: Schema.optionalKey(Schema.String),
  width: Schema.optionalKey(Schema.Number),
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ResponseProductListResultSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  product: Schema.optionalKey(Schema.Array(ProductSchema)),
  products_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ResponseProductListResult = Schema.Schema.Type<typeof ResponseProductListResultSchema>

export const ModelResponseProductListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  pagination: Schema.optionalKey(PaginationSchema),
  result: Schema.optionalKey(ResponseProductListResultSchema),
  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  return_message: Schema.optionalKey(Schema.String),
})

export type ModelResponseProductList = Schema.Schema.Type<typeof ModelResponseProductListSchema>

export const OrderAddSchema = Schema.Struct({
  admin_comment: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies admin's order comment" }),
  ),
  admin_private_comment: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies private admin's order comment" }),
  ),
  bill_address_1: Schema.String.annotate({ description: 'Specifies first billing address' }),
  bill_address_2: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies second billing address' }),
  ),
  bill_city: Schema.String.annotate({ description: 'Specifies billing city' }),
  bill_company: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies billing company' }),
  ),
  bill_country: Schema.String.annotate({ description: 'Specifies billing country code' }),
  bill_fax: Schema.optionalKey(Schema.String.annotate({ description: 'Specifies billing fax' })),
  bill_first_name: Schema.String.annotate({ description: 'Specifies billing first name' }),
  bill_last_name: Schema.String.annotate({ description: 'Specifies billing last name' }),
  bill_phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies billing phone' }),
  ),
  bill_postcode: Schema.String.annotate({ description: 'Specifies billing postcode' }),
  bill_state: Schema.String.annotate({ description: 'Specifies billing state code' }),
  channel_id: Schema.optionalKey(Schema.String.annotate({ description: 'Channel ID' })),
  clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is cache clear required',
  }),
  comment: Schema.optionalKey(Schema.String.annotate({ description: 'Specifies order comment' })),
  coupon_discount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Specifies order's coupon discount" }),
  ),
  coupons: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMinLength(1))
      .annotate({ description: 'Coupons that will be applied to order' }),
  ),
  create_invoice: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Defines whether the invoice is created automatically along with the order',
  }),
  currency: Schema.optionalKey(Schema.String.annotate({ description: 'Currency code of order' })),
  customer_birthday: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies customer’s birthday' }),
  ),
  customer_email: Schema.String.annotate({
    description: 'Defines the customer specified by email for whom order has to be created',
  }),
  customer_fax: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies customer’s fax' }),
  ),
  customer_first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies customer's first name" }),
  ),
  customer_last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies customer’s last name' }),
  ),
  customer_phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies customer’s phone' }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies an order creation date in format Y-m-d H:i:s',
    }),
  ),
  date_finished: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies order's  finished date" }),
  ),
  date_modified: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies order's  modification date" }),
  ),
  discount: Schema.optionalKey(
    Schema.Number.annotate({ description: "Specifies order's discount" }),
  ),
  external_source: Schema.optionalKey(
    Schema.String.annotate({ description: 'Identifying the system used to generate the order' }),
  ),
  financial_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Create order with financial status' }),
  ),
  fulfillment_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Create order with fulfillment status' }),
  ),
  gift_certificate_discount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discounts for order with gift certificates' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: "Defines order's id" })),
  inventory_behaviour: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('bypass')),
  ).annotate({
    description:
      'The behaviour to use when updating inventory.<hr><div style="font-style:normal">Values description:<div style="margin-left: 2%; padding-top: 2%"><div style="font-size:85%"><b>bypass</b> = Do not claim inventory </br></br><b>decrement_ignoring_policy</b> = Ignore the product\'s </br> inventory policy and claim amounts</br></br><b>decrement_obeying_policy</b> =  Obey the product\'s </br> inventory policy.</br></br></div></div></div>',
  }),
  note_attributes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String),
        value: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'Defines note attributes' }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the order id if it is supported by the cart' }),
  ),
  order_item: Schema.Array(
    Schema.Struct({
      order_item_allow_refund_items_separately: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether subitems of the grouped/bundle product can be refunded separately',
        }),
      ),
      order_item_allow_ship_items_separately: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates whether subitems of the grouped/bundle product can be shipped separately',
        }),
      ),
      order_item_id: Schema.String.annotate({
        description: 'Defines orders specified by order item id',
      }),
      order_item_model: Schema.optionalKey(
        Schema.String.annotate({ description: 'Defines orders specified by order item model' }),
      ),
      order_item_name: Schema.String.annotate({
        description: 'Defines orders specified by order item name',
      }),
      order_item_option: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            order_item_option_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
              }),
            ),
            order_item_option_price: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Ordered product option price Where x is order item ID, y - order item option ID',
              }),
            ),
            order_item_option_value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Ordered product option value Where x is order item ID, y - order item option ID',
              }),
            ),
          }),
        ),
      ),
      order_item_parent: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Index of the parent grouped/bundle product',
        }),
      ),
      order_item_parent_option_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Option name of the parent grouped/bundle product' }),
      ),
      order_item_price: Schema.Number.annotate({
        description: 'Defines orders specified by order item price',
      }),
      order_item_price_includes_tax: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({ description: 'Defines if item price includes tax' }),
      order_item_property: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            order_item_property_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Ordered product property name. Where x is order item ID, y is order item property ID',
              }),
            ),
            order_item_property_value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Ordered product property value. Where x is order item ID, y - order item property ID',
              }),
            ),
          }),
        ),
      ),
      order_item_quantity: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Defines orders specified by order item quantity',
      }),
      order_item_tax: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
        description: 'Percentage of tax for product order',
      }),
      order_item_variant_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Ordered product variant. Where x is order item ID',
        }),
      ),
      order_item_weight: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Defines orders specified by order item weight' }),
      ),
    }),
  ),
  order_payment_method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Defines order payment method.<br/>Setting order_payment_method on Shopify will also change financial_status field value to 'paid'",
    }),
  ),
  order_shipping_method: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines order shipping method' }),
  ),
  order_status: Schema.String.annotate({ description: 'Defines order status.' }),
  prices_inc_tax: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether prices and subtotal includes tax.',
  }),
  send_admin_notifications: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Notify admin when new order was created.' }),
  send_notifications: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Send notifications to customer after order was created' }),
  shipp_address_1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies first shipping address' }),
  ),
  shipp_address_2: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies second address line of a shipping street address',
    }),
  ),
  shipp_city: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping city' }),
  ),
  shipp_company: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping company' }),
  ),
  shipp_country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping country code' }),
  ),
  shipp_fax: Schema.optionalKey(Schema.String.annotate({ description: 'Specifies shipping fax' })),
  shipp_first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping first name' }),
  ),
  shipp_last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping last name' }),
  ),
  shipp_phone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping phone' }),
  ),
  shipp_postcode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping postcode' }),
  ),
  shipp_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping state code' }),
  ),
  shipping_price: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: "Specifies order's shipping price",
  }),
  shipping_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: "Specifies order's shipping price tax" }),
  ),
  store_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines store id where the order should be assigned' }),
  ),
  subtotal_price: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Total price of all ordered products multiplied by their number, excluding tax, shipping price and discounts',
    }),
  ),
  tags: Schema.optionalKey(Schema.String.annotate({ description: 'Order tags' })),
  tax_price: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'The value of tax cost for order',
  }),
  total_paid: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Defines total paid amount for the order' }),
  ),
  total_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines order's total price" }),
  ),
  total_weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Defines the sum of all line item weights in grams for the order',
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Payment transaction id' }),
  ),
})

export type OrderAdd = Schema.Schema.Type<typeof OrderAddSchema>

export const OrderPreestimateShippingListSchema = Schema.Struct({
  customer_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Retrieves orders specified by customer email' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Retrieves orders specified by customer id' }),
  ),
  exclude: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Set this parameter in order to choose which entity fields you want to ignore. Works only if parameter `params` equal force_all',
    }),
  ),
  order_item: Schema.Array(
    Schema.Struct({
      order_item_id: Schema.String.annotate({
        description: 'Defines orders specified by order item id',
      }),
      order_item_model: Schema.optionalKey(
        Schema.String.annotate({ description: 'Defines orders specified by order item model' }),
      ),
      order_item_option: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            order_item_option_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Product Option ID. Where x is order item ID, y is order item option ID',
              }),
            ),
            order_item_option_name: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
              }),
            ),
            order_item_option_used_in_combinations: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Product option used in combinations flag, where x is order item ID, y - order item option ID',
              }),
            ),
            order_item_option_value: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Ordered product option value Where x is order item ID, y - order item option ID',
              }),
            ),
            order_item_option_value_id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Product option value ID, where x is order item ID, y - order item option ID',
              }),
            ),
          }),
        ),
      ),
      order_item_quantity: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Defines orders specified by order item quantity',
      }),
      order_item_variant_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Ordered product variant. Where x is order item ID',
        }),
      ),
      order_item_weight: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Defines orders specified by order item weight' }),
      ),
    }),
  ),
  params: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('force_all'))).annotate({
    description: 'Set this parameter in order to choose which entity fields you want to retrieve',
  }),
  shipp_address_1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies first shipping address' }),
  ),
  shipp_city: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping city' }),
  ),
  shipp_country: Schema.String.annotate({ description: 'Specifies shipping country code' }),
  shipp_postcode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping postcode' }),
  ),
  shipp_state: Schema.optionalKey(
    Schema.String.annotate({ description: 'Specifies shipping state code' }),
  ),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  warehouse_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
})

export type OrderPreestimateShippingList = Schema.Schema.Type<
  typeof OrderPreestimateShippingListSchema
>

export const OrderRefundAddSchema = Schema.Struct({
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specifies an order creation date in format Y-m-d H:i:s',
    }),
  ),
  fee_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Specifies refund's fee price" }),
  ),
  is_online: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Indicates whether refund type is online',
  }),
  item_restock: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Boolean, whether or not to add the line items back to the store inventory.',
  }),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        order_product_id: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number),
        quantity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({ description: 'Defines items in the order that will be refunded' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Refund reason, or some else message which assigned to refund.',
    }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the order for which the refund will be created.',
    }),
  ),
  send_notifications: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Send notifications to customer after refund was created' }),
  shipping_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Defines refund shipping amount.' }),
  ),
  total_price: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Defines order refund amount.' }),
  ),
})

export type OrderRefundAdd = Schema.Schema.Type<typeof OrderRefundAddSchema>

export const OrderShipmentAddSchema = Schema.Struct({
  adjust_stock: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'This parameter is used for adjust stock.',
  }),
  enable_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "If the value is 'true' and order exist in our cache, we will use order.info from cache to prepare shipment items.",
  }),
  is_shipped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: "Defines shipment's status",
  }),
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        order_product_id: Schema.optionalKey(Schema.String),
        quantity: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: 'Defines items in the order that will be shipped' }),
  ),
  order_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the order for which the shipment will be created',
    }),
  ),
  send_notifications: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Send notifications to customer after shipment was created' }),
  shipment_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines company name that provide tracking of shipment',
    }),
  ),
  shipping_method: Schema.optionalKey(
    Schema.String.annotate({ description: 'Define shipping method' }),
  ),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  tracking_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines custom tracking link' }),
  ),
  tracking_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        carrier_id: Schema.optionalKey(Schema.String),
        tracking_number: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
    }),
  ),
  warehouse_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
})

export type OrderShipmentAdd = Schema.Schema.Type<typeof OrderShipmentAddSchema>

export const OrderShipmentTrackingAddSchema = Schema.Struct({
  carrier_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines tracking carrier id' }),
  ),
  order_id: Schema.optionalKey(Schema.String.annotate({ description: 'Defines the order id' })),
  send_notifications: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({ description: 'Send notifications to customer after tracking was created' }),
  shipment_id: Schema.String.annotate({
    description: 'Shipment id indicates the number of delivery',
  }),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  tracking_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines custom tracking link' }),
  ),
  tracking_number: Schema.String.annotate({ description: 'Defines tracking number' }),
  tracking_provider: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines name of the company which provides shipment tracking',
    }),
  ),
})

export type OrderShipmentTrackingAdd = Schema.Schema.Type<typeof OrderShipmentTrackingAddSchema>

export const OrderShipmentUpdateSchema = Schema.Struct({
  is_shipped: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: "Defines shipment's status",
  }),
  order_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the order that will be updated' }),
  ),
  replace: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Allows rewrite tracking numbers',
  }),
  shipment_id: Schema.String.annotate({
    description: 'Shipment id indicates the number of delivery',
  }),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  tracking_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines custom tracking link' }),
  ),
  tracking_numbers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        carrier_id: Schema.optionalKey(Schema.String),
        tracking_number: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
    }),
  ),
})

export type OrderShipmentUpdate = Schema.Schema.Type<typeof OrderShipmentUpdateSchema>

export const PluginSchema = Schema.Struct({
  active: Schema.optionalKey(Schema.Boolean),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
})

export type Plugin = Schema.Schema.Type<typeof PluginSchema>

export const PluginListSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  all_plugins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  plugins: Schema.optionalKey(Schema.Array(PluginSchema)),
})

export type PluginList = Schema.Schema.Type<typeof PluginListSchema>

export const ProductAddSchema = Schema.Struct({
  attribute_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines product’s attribute name separated with a comma in Magento',
    }),
  ),
  attribute_set_name: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('Default')),
  ).annotate({ description: 'Defines product’s attribute set name in Magento' }),
  avail_from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Allows to schedule a time in the future that the item becomes available. The value should be greater than the current date and time.',
    }),
  ),
  available_for_sale: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Specifies the set of visible/invisible products for sale' }),
  available_for_view: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Specifies the set of visible/invisible products for users' }),
  backorder_status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Set backorder status' }),
  ),
  barcode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A barcode is a unique code composed of numbers used as a product identifier.',
    }),
  ),
  best_offer: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The price at which Best Offers are automatically accepted.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">best_offer[<b>minimum_offer_price</b>] = decimal</br>best_offer[<b>auto_accept_price</b>] = decimal</br></code></div></div>',
    }),
  ),
  brand_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Retrieves brands specified by brand name' }),
  ),
  categories_ids: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines product add that is specified by comma-separated categories id',
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines product add that is specified by category id' }),
  ),
  clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is cache clear required',
  }),
  condition: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The human-readable label for the condition (e.g., "New").',
    }),
  ),
  cost_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines new product's cost price" }),
  ),
  country_of_origin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country where the inventory item was made' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the date of entity creation' }),
  ),
  description: Schema.String.annotate({
    description: "Defines product's description that has to be added",
  }),
  downloadable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Defines whether the product is downloadable',
  }),
  ean: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'European Article Number. An EAN is a unique 8 or 13-digit identifier that many industries (such as book publishers) use to identify products.',
    }),
  ),
  files: Schema.optionalKey(
    Schema.Array(Schema.Struct({ name: Schema.String, url: Schema.String })).annotate({
      description: 'File Url',
    }),
  ),
  group_prices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group_id: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: "Defines product's group prices" }),
  ),
  gtin: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Global Trade Item Number. An GTIN is an identifier for trade items.',
    }),
  ),
  harmonized_system_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
    }),
  ),
  height: Schema.optionalKey(Schema.Number.annotate({ description: "Defines product's height" })),
  image_name: Schema.optionalKey(Schema.String.annotate({ description: "Defines image's name" })),
  image_url: Schema.optionalKey(Schema.String.annotate({ description: 'Image Url' })),
  isbn: Schema.optionalKey(
    Schema.String.annotate({
      description: 'International Standard Book Number. An ISBN is a unique identifier for books.',
    }),
  ),
  lang_id: Schema.optionalKey(Schema.String.annotate({ description: 'Language id' })),
  length: Schema.optionalKey(Schema.Number.annotate({ description: "Defines product's length" })),
  listing_duration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Describes the number of days the seller wants the listing to be active. Look at cart.info method response for allowed values.',
    }),
  ),
  listing_type: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('FixedPrice')),
  ).annotate({ description: 'Indicates the selling format of the marketplace listing.' }),
  manage_stock: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines inventory tracking for product' }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines product's manufacturer" }),
  ),
  marketplace_item_properties: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('false')),
  ).annotate({ description: 'String containing the JSON representation of the supplied data' }),
  meta_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique meta description of a entity' }),
  ),
  meta_keywords: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique meta keywords for each entity' }),
  ),
  meta_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique meta title for each entity' }),
  ),
  model: Schema.String.annotate({ description: "Defines product's model that has to be added" }),
  mpn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Manufacturer Part Number. A MPN is an identifier of a particular part design or material used.',
    }),
  ),
  name: Schema.String.annotate({ description: "Defines product's name that has to be added" }),
  old_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines product's old price" }),
  ),
  ordered_count: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Defines how many times the product was ordered' }),
  package_details: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">package_details[<b>measure_unit</b>] = string</br> Allowed measure_unit values: [English or Metric] </br> Default: Metric</br>package_details[<b>weigh_unit</b>] = string</br> Allowed weigh_unit values: [kg, g, lbs, oz]</br>package_details[<b>package_depth</b>] = decimal</br>package_details[<b>package_length</b>] = decimal</br>package_details[<b>package_width</b>] = decimal</br>package_details[<b>weight_major</b>] = decimal</br>package_details[<b>weight_minor</b>] = decimal</br>package_details[<b>shipping_package</b>] = string</br> See cart.info method, param `eBay_shipping_package_details`</code></div></div>',
    }),
  ),
  payment_methods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifies the payment method (such as PayPal) that the seller will accept when the buyer pays for the item. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">payment_methods[0] = string</br>payment_methods[1] = string</br></code></div></div>',
    }),
  ),
  paypal_email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Valid PayPal email address for the PayPal account that the seller will use if they offer PayPal as a payment method for the listing.',
    }),
  ),
  price: Schema.Number.annotate({ description: "Defines product's price that has to be added" }),
  product_class: Schema.optionalKey(
    Schema.String.annotate({ description: 'A categorization for the product' }),
  ),
  quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: "Defines product's quantity that has to be added",
  }),
  return_accepted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the seller allows the buyer to return the item.',
    }),
  ),
  sales_tax: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Percent of an item\'s price to be charged as the sales tax for the order. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">sales_tax[<b>tax_percent</b>] = decimal (##.###)</br>sales_tax[<b>tax_state</b>] = string</br>sales_tax[<b>shipping_inc_in_tax</b>] = bool</br></code></div></div>',
    }),
  ),
  search_keywords: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique search keywords' }),
  ),
  seller_profiles: Schema.optionalKey(
    Schema.Struct({
      payment_profile_id: Schema.optionalKey(Schema.String),
      return_profile_id: Schema.optionalKey(Schema.String),
      shipping_profile_id: Schema.optionalKey(Schema.String),
    }).annotate({
      description:
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">seller_profiles[<b>shipping_profile_id</b>] = integer</br>seller_profiles[<b>payment_profile_id</b>] = integer</br>seller_profiles[<b>return_profile_id</b>] = integer</br></code></div></div>',
    }),
  ),
  seo_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique URL for SEO' }),
  ),
  shipping_details: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        shipping_cost: Schema.optionalKey(Schema.Number),
        shipping_service: Schema.optionalKey(Schema.String),
        shipping_type: Schema.optionalKey(Schema.String),
      }),
    ).annotate({
      description:
        'The shipping details, including flat and calculated shipping costs and shipping insurance costs. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">shipping_details[0][<b>shipping_type</b>] = string </br>shipping_details[0][<b>shipping_service</b>] = string</br>shipping_details[0][<b>shipping_cost</b>] = decimal</br>shipping_details[1][<b>shipping_type</b>] = string </br>shipping_details[1][<b>shipping_service</b>] = string</br>shipping_details[1][<b>shipping_cost</b>] = decimal</br></code></div></div>',
    }),
  ),
  shipping_template_id: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description: 'The numeric ID of the shipping template associated with the products in Etsy.',
    }),
  short_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines short description' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines product's sku that has to be added" }),
  ),
  special_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines product's model that has to be added" }),
  ),
  specifics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of Item Specific Name/Value pairs used by the seller to provide descriptive details of an item in a structured manner.\n        <hr>\n        <div style="font-style:normal">Param structure:\n          <div style="margin-left: 2%;">\n            <code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">\n              specifics[int][<b>name</b>] = string</br>\n              specifics[int][<b>value</b>] = string</br>\n            </code>\n          </div>\n        </div>',
    }),
  ),
  sprice_create: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the date of special price creation' }),
  ),
  sprice_expire: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the term of special price offer duration' }),
  ),
  sprice_modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the date of special price modification' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: "Defines product's status" })),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  stores_ids: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))).annotate({
    description: "Assign product to the stores that is specified by comma-separated stores' id",
  }),
  tags: Schema.optionalKey(Schema.String.annotate({ description: 'Product tags' })),
  tax_class_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Defines tax classes where entity has to be added',
    }),
  ),
  taxable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Specifies whether a tax is charged',
  }),
  tier_prices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        price: Schema.optionalKey(Schema.Number),
        quantity: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: "Defines product's tier prices" }),
  ),
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('simple'))).annotate({
    description: "Defines product's type",
  }),
  upc: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Universal Product Code. A UPC (UPC-A) is a commonly used identifer for many different products.',
    }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: "Defines unique product's URL" })),
  viewed_count: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: "Specifies the number of product's reviews" }),
  visible: Schema.optionalKey(Schema.String.annotate({ description: 'Set visibility status' })),
  warehouse_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
  weight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'Weight',
  }),
  weight_unit: Schema.optionalKey(Schema.String.annotate({ description: 'Weight Unit' })),
  wholesale_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines product's sale price" }),
  ),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "Defines product's width" })),
})

export type ProductAdd = Schema.Schema.Type<typeof ProductAddSchema>

export const ProductImageAddSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content(body) encoded in base64 of image file' }),
  ),
  image_name: Schema.String.annotate({ description: "Defines image's name" }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines alternative text that has to be attached to the picture',
    }),
  ),
  lang_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Add product image on specified language id' }),
  ),
  mime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
    }),
  ),
  position: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Defines image’s position in the list' }),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines product id where the image should be added' }),
  ),
  product_variant_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Defines product's variants specified by variant id",
    }),
  ),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  type: Schema.Literals(['small', 'base', 'additional', 'thumbnail']).annotate({
    description: "Defines image's types that are specified by comma-separated list",
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines URL of the image that has to be added' }),
  ),
  variant_ids: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines product's variants ids" }),
  ),
})

export type ProductImageAdd = Schema.Schema.Type<typeof ProductImageAddSchema>

export const ProductPriceAddSchema = Schema.Struct({
  group_prices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group_id: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: "Defines product's group prices" }),
  ),
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the product to which the price has to be added',
    }),
  ),
})

export type ProductPriceAdd = Schema.Schema.Type<typeof ProductPriceAddSchema>

export const ProductPriceUpdateSchema = Schema.Struct({
  group_prices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group_id: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        price: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: "Defines product's group prices" }),
  ),
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the product where the price has to be updated',
    }),
  ),
})

export type ProductPriceUpdate = Schema.Schema.Type<typeof ProductPriceUpdateSchema>

export const ProductTaxAddSchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Defines tax class name where tax has to be added' }),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines products specified by product id' }),
  ),
  tax_rates: Schema.Array(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.Number),
    }),
  ).annotate({ description: 'Defines tax rates of specified tax classes' }),
})

export type ProductTaxAdd = Schema.Schema.Type<typeof ProductTaxAddSchema>

export const ProductVariantAddSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        attribute_name: Schema.optionalKey(Schema.String),
        attribute_price: Schema.optionalKey(Schema.Number),
        attribute_value: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: "Defines variant's attributes list" }),
  ),
  available_for_sale: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: "Specifies the set of visible/invisible product's variants for sale" }),
  available_for_view: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: "Specifies the set of visible/invisible product's variants for users",
  }),
  barcode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A barcode is a unique code composed of numbers used as a product identifier.',
    }),
  ),
  clear_cache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Is cache clear required',
  }),
  cost_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines new product's cost price" }),
  ),
  country_of_origin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country where the inventory item was made' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the date of entity creation' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies variant's description" }),
  ),
  harmonized_system_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
    }),
  ),
  height: Schema.optionalKey(Schema.Number.annotate({ description: "Defines product's height" })),
  lang_id: Schema.optionalKey(Schema.String.annotate({ description: 'Language id' })),
  length: Schema.optionalKey(Schema.Number.annotate({ description: "Defines product's length" })),
  manage_stock: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Defines inventory tracking for product variant' }),
  ),
  manufacturer: Schema.optionalKey(
    Schema.String.annotate({ description: "Specifies the product variant's manufacturer" }),
  ),
  meta_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique meta description of a entity' }),
  ),
  meta_keywords: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique meta keywords for each entity' }),
  ),
  meta_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines unique meta title for each entity' }),
  ),
  model: Schema.String.annotate({ description: "Specifies variant's model that has to be added" }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines variant's name that has to be added" }),
  ),
  price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Defines new product's variant price" }),
  ),
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "Defines product's id where the variant has to be added",
    }),
  ),
  quantity: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: "Defines product variant's quantity that has to be added",
  }),
  short_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines short description' }),
  ),
  sku: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines variant's sku that has to be added" }),
  ),
  special_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "Specifies variant's model that has to be added" }),
  ),
  sprice_create: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the date of special price creation' }),
  ),
  sprice_expire: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the term of special price offer duration' }),
  ),
  sprice_modified: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines the date of special price modification' }),
  ),
  store_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Add variants specified by store id' }),
  ),
  tax_class_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Defines tax classes where entity has to be added',
    }),
  ),
  taxable: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Specifies whether a tax is charged',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: "Defines unique product variant's URL" }),
  ),
  warehouse_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    }),
  ),
  weight: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate({
    description: 'Weight',
  }),
  weight_unit: Schema.optionalKey(Schema.String.annotate({ description: 'Weight Unit' })),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "Defines product's width" })),
})

export type ProductVariantAdd = Schema.Schema.Type<typeof ProductVariantAddSchema>

export const ProductVariantImageAddSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content(body) encoded in base64 of image file' }),
  ),
  image_name: Schema.String.annotate({ description: "Defines image's name" }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines alternative text that has to be attached to the picture',
    }),
  ),
  mime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
    }),
  ),
  option_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines option id of the product variant for which the image will be added',
    }),
  ),
  position: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Defines image’s position in the list' }),
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines product id where the variant image has to be added',
    }),
  ),
  product_variant_id: Schema.Number.check(Schema.isInt()).annotate({
    description: "Defines product's variants specified by variant id",
  }),
  store_id: Schema.optionalKey(Schema.String.annotate({ description: 'Store Id' })),
  type: Schema.Literals(['small', 'base', 'additional', 'thumbnail'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('base')))
    .annotate({ description: "Defines image's types that are specified by comma-separated list" }),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Defines URL of the image that has to be added' }),
  ),
})

export type ProductVariantImageAdd = Schema.Schema.Type<typeof ProductVariantImageAddSchema>

export const ProductVariantPriceAddSchema = Schema.Struct({
  group_prices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group_id: Schema.optionalKey(Schema.String),
        price: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: "Defines variants's group prices" }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the variant to which the price has to be added',
    }),
  ),
})

export type ProductVariantPriceAdd = Schema.Schema.Type<typeof ProductVariantPriceAddSchema>

export const ProductVariantPriceUpdateSchema = Schema.Struct({
  group_prices: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group_id: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        price: Schema.optionalKey(Schema.Number),
      }),
    ).annotate({ description: "Defines variants's group prices" }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Defines the variant where the price has to be updated',
    }),
  ),
})

export type ProductVariantPriceUpdate = Schema.Schema.Type<typeof ProductVariantPriceUpdateSchema>

export const ProductReviewRatingSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ProductReviewRating = Schema.Schema.Type<typeof ProductReviewRatingSchema>

export const ProductReviewSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  created_time: Schema.optionalKey(A2CDateTimeSchema),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  customer_id: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  nick_name: Schema.optionalKey(Schema.String),
  product_id: Schema.optionalKey(Schema.String),
  rating: Schema.optionalKey(Schema.Number),
  ratings: Schema.optionalKey(Schema.Array(ProductReviewRatingSchema)),
  status: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
})

export type ProductReview = Schema.Schema.Type<typeof ProductReviewSchema>

export const StoreAttributeGroupSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  assigned_attribute_ids: Schema.optionalKey(Schema.Array(Schema.String)),
  attribute_set_id: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type StoreAttributeGroup = Schema.Schema.Type<typeof StoreAttributeGroupSchema>

export const SubscriberSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  created_time: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  customer_id: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  first_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  last_name: Schema.optionalKey(Schema.String),
  modified_time: Schema.optionalKey(Schema.String),
  subscribed: Schema.optionalKey(Schema.Boolean),
})

export type Subscriber = Schema.Schema.Type<typeof SubscriberSchema>

export const TaxClassZipCodesRangeSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  from: Schema.optionalKey(Schema.String),
  to: Schema.optionalKey(Schema.String),
})

export type TaxClassZipCodesRange = Schema.Schema.Type<typeof TaxClassZipCodesRangeSchema>

export const TaxClassZipCodesSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  fields: Schema.optionalKey(Schema.Array(TaxClassZipCodesRangeSchema)),
  is_range: Schema.optionalKey(Schema.Boolean),
  range: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type TaxClassZipCodes = Schema.Schema.Type<typeof TaxClassZipCodesSchema>

export const TaxClassStatesSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  tax: Schema.optionalKey(Schema.Number),
  tax_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  zip_codes: Schema.optionalKey(Schema.Array(TaxClassZipCodesSchema)),
})

export type TaxClassStates = Schema.Schema.Type<typeof TaxClassStatesSchema>

export const TaxClassCountriesSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  code: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  states: Schema.optionalKey(Schema.Array(TaxClassStatesSchema)),
  tax: Schema.optionalKey(Schema.Number),
  tax_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TaxClassCountries = Schema.Schema.Type<typeof TaxClassCountriesSchema>

export const TaxClassRateSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  address: Schema.optionalKey(Schema.Array(Schema.String)),
  cities: Schema.optionalKey(Schema.Array(Schema.String)),
  countries: Schema.optionalKey(Schema.Array(TaxClassCountriesSchema)),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  tax: Schema.optionalKey(Schema.Number),
  tax_based_on: Schema.optionalKey(Schema.String),
  tax_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  zip_codes: Schema.optionalKey(Schema.Array(TaxClassZipCodesSchema)),
})

export type TaxClassRate = Schema.Schema.Type<typeof TaxClassRateSchema>

export const TaxClassSchema = Schema.Struct({
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  avail: Schema.optionalKey(Schema.Boolean),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  tax: Schema.optionalKey(Schema.Number),
  tax_rates: Schema.optionalKey(Schema.Array(TaxClassRateSchema)),
  tax_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type TaxClass = Schema.Schema.Type<typeof TaxClassSchema>

export const WebhookSchema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  active: Schema.optionalKey(Schema.Boolean),
  additional_fields: Schema.optionalKey(Schema.Struct({})),
  callback: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(Schema.String),
  custom_fields: Schema.optionalKey(Schema.Struct({})),
  entity: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  label: Schema.optionalKey(Schema.String),
  store_id: Schema.optionalKey(Schema.String),
  updated_at: Schema.optionalKey(Schema.String),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }

export const postAccountCartAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AccountCartAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ store_key: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountCartListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      exclude: Schema.optionalKey(Schema.String),
      request_from_date: Schema.optionalKey(Schema.String),
      request_to_date: Schema.optionalKey(Schema.String),
      store_url: Schema.optionalKey(Schema.String),
      store_key: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          carts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cart_id: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                store_key: Schema.optionalKey(Schema.String),
                total_calls: Schema.optionalKey(Schema.String),
                url: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          carts_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putAccountConfigUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      new_store_key: Schema.optionalKey(Schema.String),
      bridge_url: Schema.optionalKey(Schema.String),
      store_root: Schema.optionalKey(Schema.String),
      db_tables_prefix: Schema.optionalKey(Schema.String),
      '3dcart_private_key': Schema.optionalKey(Schema.String),
      '3dcart_access_token': Schema.optionalKey(Schema.String),
      '3dcartapi_api_key': Schema.optionalKey(Schema.String),
      amazon_sp_client_id: Schema.optionalKey(Schema.String),
      amazon_sp_client_secret: Schema.optionalKey(Schema.String),
      amazon_sp_aws_user_key_id: Schema.optionalKey(Schema.String),
      amazon_sp_aws_user_secret: Schema.optionalKey(Schema.String),
      amazon_sp_aws_region: Schema.optionalKey(Schema.String),
      amazon_sp_aws_role_arn: Schema.optionalKey(Schema.String),
      amazon_sp_refresh_token: Schema.optionalKey(Schema.String),
      amazon_sp_api_environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('production')),
      ),
      amazon_access_token: Schema.optionalKey(Schema.String),
      amazon_seller_id: Schema.optionalKey(Schema.String),
      amazon_marketplaces_ids: Schema.optionalKey(Schema.String),
      amazon_secret_key: Schema.optionalKey(Schema.String),
      amazon_access_key_id: Schema.optionalKey(Schema.String),
      aspdotnetstorefront_api_user: Schema.optionalKey(Schema.String),
      aspdotnetstorefront_api_pass: Schema.optionalKey(Schema.String),
      bigcommerceapi_admin_account: Schema.optionalKey(Schema.String),
      bigcommerceapi_api_path: Schema.optionalKey(Schema.String),
      bigcommerceapi_api_key: Schema.optionalKey(Schema.String),
      bigcommerceapi_client_id: Schema.optionalKey(Schema.String),
      bigcommerceapi_access_token: Schema.optionalKey(Schema.String),
      bigcommerceapi_context: Schema.optionalKey(Schema.String),
      demandware_client_id: Schema.optionalKey(Schema.String),
      demandware_api_password: Schema.optionalKey(Schema.String),
      demandware_user_name: Schema.optionalKey(Schema.String),
      demandware_user_password: Schema.optionalKey(Schema.String),
      ebay_client_id: Schema.optionalKey(Schema.String),
      ebay_client_secret: Schema.optionalKey(Schema.String),
      ebay_runame: Schema.optionalKey(Schema.String),
      ebay_access_token: Schema.optionalKey(Schema.String),
      ebay_refresh_token: Schema.optionalKey(Schema.String),
      ebay_environment: Schema.optionalKey(Schema.String),
      ebay_site_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      ecwid_acess_token: Schema.optionalKey(Schema.String),
      ecwid_store_id: Schema.optionalKey(Schema.String),
      etsy_keystring: Schema.optionalKey(Schema.String),
      etsy_shared_secret: Schema.optionalKey(Schema.String),
      etsy_access_token: Schema.optionalKey(Schema.String),
      etsy_token_secret: Schema.optionalKey(Schema.String),
      etsy_client_id: Schema.optionalKey(Schema.String),
      etsy_refresh_token: Schema.optionalKey(Schema.String),
      neto_api_key: Schema.optionalKey(Schema.String),
      neto_api_username: Schema.optionalKey(Schema.String),
      shopify_api_key: Schema.optionalKey(Schema.String),
      shopify_api_password: Schema.optionalKey(Schema.String),
      shopify_shared_secret: Schema.optionalKey(Schema.String),
      shopify_access_token: Schema.optionalKey(Schema.String),
      shopware_access_key: Schema.optionalKey(Schema.String),
      shopware_api_key: Schema.optionalKey(Schema.String),
      shopware_api_secret: Schema.optionalKey(Schema.String),
      volusion_login: Schema.optionalKey(Schema.String),
      volusion_password: Schema.optionalKey(Schema.String),
      walmart_client_id: Schema.optionalKey(Schema.String),
      walmart_client_secret: Schema.optionalKey(Schema.String),
      walmart_environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('production')),
      ),
      walmart_channel_type: Schema.optionalKey(Schema.String),
      squarespace_api_key: Schema.optionalKey(Schema.String),
      hybris_client_id: Schema.optionalKey(Schema.String),
      hybris_client_secret: Schema.optionalKey(Schema.String),
      hybris_username: Schema.optionalKey(Schema.String),
      hybris_password: Schema.optionalKey(Schema.String),
      hybris_websites: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      lightspeed_api_key: Schema.optionalKey(Schema.String),
      lightspeed_api_secret: Schema.optionalKey(Schema.String),
      commercehq_api_key: Schema.optionalKey(Schema.String),
      commercehq_api_password: Schema.optionalKey(Schema.String),
      wc_consumer_key: Schema.optionalKey(Schema.String),
      wc_consumer_secret: Schema.optionalKey(Schema.String),
      magento_consumer_key: Schema.optionalKey(Schema.String),
      magento_consumer_secret: Schema.optionalKey(Schema.String),
      magento_access_token: Schema.optionalKey(Schema.String),
      magento_token_secret: Schema.optionalKey(Schema.String),
      prestashop_webservice_key: Schema.optionalKey(Schema.String),
      wix_app_id: Schema.optionalKey(Schema.String),
      wix_app_secret_key: Schema.optionalKey(Schema.String),
      wix_refresh_token: Schema.optionalKey(Schema.String),
      mercado_libre_app_id: Schema.optionalKey(Schema.String),
      mercado_libre_app_secret_key: Schema.optionalKey(Schema.String),
      mercado_libre_refresh_token: Schema.optionalKey(Schema.String),
      zid_client_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      zid_client_secret: Schema.optionalKey(Schema.String),
      zid_access_token: Schema.optionalKey(Schema.String),
      zid_authorization: Schema.optionalKey(Schema.String),
      zid_refresh_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountFailedWebhooksJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      ids: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          all_failed_webhook: Schema.optionalKey(Schema.String),
          webhook: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                entity_id: Schema.optionalKey(Schema.String),
                time: Schema.optionalKey(A2CDateTimeSchema),
                webhook_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAccountSupportedPlatformsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          supported_platforms: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cart_id: Schema.optionalKey(Schema.String),
                cart_method: Schema.optionalKey(Schema.String),
                cart_name: Schema.optionalKey(Schema.String),
                cart_versions: Schema.optionalKey(Schema.String),
                params: Schema.optionalKey(
                  Schema.Struct({
                    additional: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          description: Schema.optionalKey(Schema.String),
                          name: Schema.optionalKey(Schema.String),
                        }),
                      ),
                    ),
                    required: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.Struct({
                            description: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAttributeAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals([
        'text',
        'select',
        'textarea',
        'date',
        'price',
        'multiselect',
        'boolean',
      ]),
      code: Schema.optionalKey(Schema.String),
      name: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      visible: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      required: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      position: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      attribute_group_id: Schema.optionalKey(Schema.String),
      is_global: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Store'))),
      is_searchable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      is_filterable: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('No'))),
      is_comparable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      is_html_allowed_on_front: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      is_filterable_in_search: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      is_configurable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      is_visible_in_advanced_search: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      is_used_for_promo_rules: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      used_in_product_listing: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      used_for_sort_by: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      apply_to: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all_types'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAttributeAssignGroupJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      group_id: Schema.String,
      attribute_set_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ assigned: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAttributeAssignSetJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      group_id: Schema.optionalKey(Schema.String),
      attribute_set_id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ assigned: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAttributeAttributesetListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id,name'))),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Array(StoreAttributeGroupSchema)),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAttributeCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      visible: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      required: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      system: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          attributes_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteAttributeDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ store_id: Schema.optionalKey(Schema.String), id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAttributeGroupListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      lang_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id,name'))),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
      attribute_set_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Array(StoreAttributeGroupSchema)),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAttributeInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(StoreAttributeSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getAttributeListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      type: Schema.optionalKey(Schema.String),
      attribute_ids: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,code,type')),
      ),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
      visible: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      required: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      system: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseAttributeListSchema),
})

export const getAttributeTypeListJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ attribute_type: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAttributeUnassignGroupJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, group_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ unassigned: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAttributeUnassignSetJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, attribute_set_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ unassigned: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAttributeUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBasketInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(BasketSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postBasketItemAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.String,
      product_id: Schema.String,
      variant_id: Schema.optionalKey(Schema.String),
      quantity: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ added: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postBasketLiveShippingServiceCreateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_id: Schema.optionalKey(Schema.String),
      name: Schema.String,
      callback: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteBasketLiveShippingServiceDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBasketLiveShippingServiceListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_id: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          live_shipping_services: Schema.optionalKey(Schema.Array(BasketLiveShippingServiceSchema)),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postBridgeDeleteJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBridgeDownloadFileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      whitelabel: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const postBridgeUpdateJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartBridgeJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          bridge: Schema.optionalKey(Schema.String),
          store_key: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartCatalogPriceRulesCountJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ catalog_price_rules_count: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartCatalogPriceRulesListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      ids: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCartCatalogPriceRulesListSchema),
})

export const postCartClearCacheJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ cache_type: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ cache_cleared: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartConfigJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('store_name,store_url,db_prefix')),
      ),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          db_prefix: Schema.optionalKey(Schema.String),
          store_name: Schema.optionalKey(Schema.String),
          store_url: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putCartConfigUpdateJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CartConfigUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({})),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCartCouponAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CartCouponAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ coupon_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCartCouponConditionAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_id: Schema.optionalKey(Schema.String),
      coupon_id: Schema.String,
      target: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('coupon_prerequisite')),
      ),
      entity: Schema.Literals(['order', 'order_shipping_address', 'product', 'customer']),
      key: Schema.Literals([
        'total',
        'subtotal',
        'shipping_total',
        'total_quantity',
        'total_weight',
        'country',
        'product_id',
        'variant_id',
        'category_id',
        'customer_id',
        'item_price',
        'item_total_price',
        'item_quantity',
      ]),
      operator: Schema.Literals(['==', '<', '<=', '>', '>=', 'ONE_OF']),
      value: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartCouponCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_id: Schema.optionalKey(Schema.String),
      date_start_from: Schema.optionalKey(Schema.String),
      date_start_to: Schema.optionalKey(Schema.String),
      date_end_from: Schema.optionalKey(Schema.String),
      date_end_to: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ coupons_count: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCartCouponDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, store_id: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartCouponListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      coupons_ids: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      date_start_from: Schema.optionalKey(Schema.String),
      date_start_to: Schema.optionalKey(Schema.String),
      date_end_from: Schema.optionalKey(Schema.String),
      date_end_to: Schema.optionalKey(Schema.String),
      avail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      lang_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,code,name,description')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCartCouponListSchema),
})

export const postCartCreateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cart_id: Schema.Literals([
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
      ]),
      store_url: Schema.String,
      bridge_url: Schema.optionalKey(Schema.String),
      store_root: Schema.optionalKey(Schema.String),
      store_key: Schema.optionalKey(Schema.String),
      shared_secret: Schema.optionalKey(Schema.String),
      validate_version: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      verify: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      db_tables_prefix: Schema.optionalKey(Schema.String),
      ftp_host: Schema.optionalKey(Schema.String),
      ftp_user: Schema.optionalKey(Schema.String),
      ftp_password: Schema.optionalKey(Schema.String),
      ftp_port: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      ftp_store_dir: Schema.optionalKey(Schema.String),
      apiKey_3dcart: Schema.optionalKey(Schema.String),
      AdminAccount: Schema.optionalKey(Schema.String),
      ApiPath: Schema.optionalKey(Schema.String),
      ApiKey: Schema.optionalKey(Schema.String),
      client_id: Schema.optionalKey(Schema.String),
      accessToken: Schema.optionalKey(Schema.String),
      context: Schema.optionalKey(Schema.String),
      access_token: Schema.optionalKey(Schema.String),
      apiKey_shopify: Schema.optionalKey(Schema.String),
      apiPassword: Schema.optionalKey(Schema.String),
      accessToken_shopify: Schema.optionalKey(Schema.String),
      apiKey: Schema.optionalKey(Schema.String),
      apiUsername: Schema.optionalKey(Schema.String),
      EncryptedPassword: Schema.optionalKey(Schema.String),
      Login: Schema.optionalKey(Schema.String),
      apiUser_adnsf: Schema.optionalKey(Schema.String),
      apiPass: Schema.optionalKey(Schema.String),
      accessKey_scelite: Schema.optionalKey(Schema.String),
      apiKey_scelite: Schema.optionalKey(Schema.String),
      apiSecretKey_scelite: Schema.optionalKey(Schema.String),
      privateKey: Schema.optionalKey(Schema.String),
      appToken: Schema.optionalKey(Schema.String),
      etsy_keystring: Schema.optionalKey(Schema.String),
      etsy_shared_secret: Schema.optionalKey(Schema.String),
      tokenSecret: Schema.optionalKey(Schema.String),
      etsy_client_id: Schema.String,
      etsy_refresh_token: Schema.String,
      ebay_client_id: Schema.optionalKey(Schema.String),
      ebay_client_secret: Schema.optionalKey(Schema.String),
      ebay_runame: Schema.optionalKey(Schema.String),
      ebay_access_token: Schema.optionalKey(Schema.String),
      ebay_refresh_token: Schema.optionalKey(Schema.String),
      ebay_environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('production')),
      ),
      ebay_site_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      dw_client_id: Schema.optionalKey(Schema.String),
      dw_api_pass: Schema.optionalKey(Schema.String),
      demandware_user_name: Schema.optionalKey(Schema.String),
      demandware_user_password: Schema.optionalKey(Schema.String),
      store_id: Schema.String,
      seller_id: Schema.optionalKey(Schema.String),
      amazon_secret_key: Schema.optionalKey(Schema.String),
      amazon_access_key_id: Schema.optionalKey(Schema.String),
      marketplaces_ids: Schema.optionalKey(Schema.String),
      environment: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('production'))),
      hybris_client_id: Schema.optionalKey(Schema.String),
      hybris_client_secret: Schema.optionalKey(Schema.String),
      hybris_username: Schema.optionalKey(Schema.String),
      hybris_password: Schema.optionalKey(Schema.String),
      hybris_websites: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      walmart_client_id: Schema.optionalKey(Schema.String),
      walmart_client_secret: Schema.optionalKey(Schema.String),
      walmart_environment: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('production')),
      ),
      walmart_channel_type: Schema.optionalKey(Schema.String),
      lightspeed_api_key: Schema.optionalKey(Schema.String),
      lightspeed_api_secret: Schema.optionalKey(Schema.String),
      shopware_access_key: Schema.optionalKey(Schema.String),
      shopware_api_key: Schema.optionalKey(Schema.String),
      shopware_api_secret: Schema.optionalKey(Schema.String),
      commercehq_api_key: Schema.optionalKey(Schema.String),
      commercehq_api_password: Schema.optionalKey(Schema.String),
      '3dcart_private_key': Schema.optionalKey(Schema.String),
      '3dcart_access_token': Schema.optionalKey(Schema.String),
      wc_consumer_key: Schema.optionalKey(Schema.String),
      wc_consumer_secret: Schema.optionalKey(Schema.String),
      magento_consumer_key: Schema.optionalKey(Schema.String),
      magento_consumer_secret: Schema.optionalKey(Schema.String),
      magento_access_token: Schema.optionalKey(Schema.String),
      magento_token_secret: Schema.optionalKey(Schema.String),
      prestashop_webservice_key: Schema.optionalKey(Schema.String),
      wix_app_id: Schema.optionalKey(Schema.String),
      wix_app_secret_key: Schema.optionalKey(Schema.String),
      wix_refresh_token: Schema.optionalKey(Schema.String),
      mercado_libre_app_id: Schema.optionalKey(Schema.String),
      mercado_libre_app_secret_key: Schema.optionalKey(Schema.String),
      mercado_libre_refresh_token: Schema.optionalKey(Schema.String),
      zid_client_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      zid_client_secret: Schema.optionalKey(Schema.String),
      zid_access_token: Schema.optionalKey(Schema.String),
      zid_authorization: Schema.optionalKey(Schema.String),
      zid_refresh_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ store_key: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCartDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delete_bridge: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ store: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartDisconnectJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      delete_bridge: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ connection: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCartGiftcardAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      code: Schema.optionalKey(Schema.String),
      owner_email: Schema.optionalKey(Schema.String),
      recipient_email: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          code: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartGiftcardCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ store_id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ gift_cards_count: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartGiftcardListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      store_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id,code,name'))),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCartGiftCardListSchema),
})

export const getCartInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('store_name,store_url,db_prefix')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(CartSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartListJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          supported_carts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cart_id: Schema.optionalKey(Schema.String),
                cart_name: Schema.optionalKey(Schema.String),
                cart_versions: Schema.optionalKey(Schema.String),
                params: Schema.optionalKey(Schema.Array(Schema.String)),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartMetaDataListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String,
      entity: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
      store_id: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page_cursor: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('key,value'))),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCartMetaDataListSchema),
})

export const postCartMetaDataSetJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String,
      entity: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
      store_id: Schema.optionalKey(Schema.String),
      key: Schema.String,
      value: Schema.String,
      namespace: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCartMetaDataUnsetJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity_id: Schema.String,
      entity: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
      store_id: Schema.optionalKey(Schema.String),
      key: Schema.String,
      id: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartMethodsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ method: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartPluginListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_key: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          all_plugins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          plugins: Schema.optionalKey(Schema.Array(PluginListSchema)),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCartScriptAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      html: Schema.optionalKey(Schema.String),
      src: Schema.optionalKey(Schema.String),
      load_method: Schema.optionalKey(Schema.String),
      scope: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('storefront'))),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ script_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCartScriptDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, store_id: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartScriptListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      script_ids: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCartScriptListSchema),
})

export const getCartShippingZonesListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_id: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id,name,enabled'))),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(CartShippingZoneSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCartValidateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      validate_version: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCategoryAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      parent_id: Schema.optionalKey(Schema.String),
      stores_ids: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sort_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      created_time: Schema.optionalKey(Schema.String),
      modified_time: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      meta_title: Schema.optionalKey(Schema.String),
      meta_description: Schema.optionalKey(Schema.String),
      meta_keywords: Schema.optionalKey(Schema.String),
      seo_url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ category_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCategoryAssignJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      category_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({})),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCategoryCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      parent_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          categories_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCategoryDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.Boolean) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCategoryFindJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      find_value: Schema.String,
      find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      find_params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
      ),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCategoryImageAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.String,
      image_name: Schema.String,
      url: Schema.String,
      label: Schema.optionalKey(Schema.String),
      mime: Schema.optionalKey(Schema.String),
      type: Schema.Literals(['base', 'thumbnail']),
      position: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ image_path: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteCategoryImageDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.String,
      image_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCategoryInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,parent_id,name,description')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(CategorySchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCategoryListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page_cursor: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,parent_id,name,description')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCategoryListSchema),
})

export const postCategoryUnassignJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.String,
      product_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({})),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putCategoryUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      name: Schema.optionalKey(Schema.String),
      parent_id: Schema.optionalKey(Schema.String),
      stores_ids: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('0'))),
      avail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      sort_order: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      modified_time: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      meta_title: Schema.optionalKey(Schema.String),
      meta_description: Schema.optionalKey(Schema.String),
      meta_keywords: Schema.optionalKey(Schema.String),
      seo_url: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCustomerAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CustomerAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ customer_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCustomerAttributeListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page_cursor: Schema.optionalKey(Schema.String),
      customer_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCustomerAttributeListSchema),
})

export const getCustomerCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      group_id: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      customer_list_id: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ customers_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCustomerFindJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      find_value: Schema.String,
      find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('email'))),
      find_params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
      ),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.String),
          last_name: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postCustomerGroupAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      stores_ids: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({})),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCustomerGroupListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      group_ids: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,additional_fields')),
      ),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCustomerGroupListSchema),
})

export const getCustomerInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,email,first_name,last_name')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(CustomerSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCustomerListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,email,first_name,last_name')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      group_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      customer_list_id: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseCustomerListSchema),
})

export const putCustomerUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      group_id: Schema.optionalKey(Schema.String),
      group_ids: Schema.optionalKey(Schema.String),
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
      news_letter_subscription: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      tags: Schema.optionalKey(Schema.String),
      'address_book_id_{x}': Schema.optionalKey(Schema.String),
      'address_book_first_name_{x}': Schema.optionalKey(Schema.String),
      'address_book_last_name_{x}': Schema.optionalKey(Schema.String),
      'address_book_company_{x}': Schema.optionalKey(Schema.String),
      'address_book_phone_{x}': Schema.optionalKey(Schema.String),
      'address_book_address1_{x}': Schema.optionalKey(Schema.String),
      'address_book_address2_{x}': Schema.optionalKey(Schema.String),
      'address_book_city_{x}': Schema.optionalKey(Schema.String),
      'address_book_country_{x}': Schema.optionalKey(Schema.String),
      'address_book_state_{x}': Schema.optionalKey(Schema.String),
      'address_book_postcode_{x}': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderAbandonedListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.optionalKey(Schema.String),
      customer_email: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      skip_empty_email: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      store_id: Schema.optionalKey(Schema.String),
      page_cursor: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('customer,totals,items')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseOrderAbandonedListSchema),
})

export const postOrderAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ order_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.optionalKey(Schema.String),
      customer_email: Schema.optionalKey(Schema.String),
      order_status: Schema.optionalKey(Schema.String),
      order_status_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      created_to: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(Schema.String),
      order_ids: Schema.optionalKey(Schema.String),
      ebay_order_status: Schema.optionalKey(Schema.String),
      financial_status: Schema.optionalKey(Schema.String),
      fulfillment_status: Schema.optionalKey(Schema.String),
      shipping_method: Schema.optionalKey(Schema.String),
      delivery_method: Schema.optionalKey(Schema.String),
      ship_node_type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ orders_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderFinancialStatusListJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          order_financial_statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderFindJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.optionalKey(Schema.String),
      customer_email: Schema.optionalKey(Schema.String),
      order_status: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
        ),
      ),
      exclude: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      financial_status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ order: Schema.optionalKey(Schema.Array(OrderSchema)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderFulfillmentStatusListJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          order_fulfillment_statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_id: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
        ),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      enable_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(OrderSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      customer_id: Schema.optionalKey(Schema.String),
      customer_email: Schema.optionalKey(Schema.String),
      phone: Schema.optionalKey(Schema.String),
      order_status: Schema.optionalKey(Schema.String),
      order_status_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      page_cursor: Schema.optionalKey(Schema.String),
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('order_id'))),
      sort_direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('order_id,customer,totals,address,items,bundles,status'),
        ),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      ids: Schema.optionalKey(Schema.String),
      order_ids: Schema.optionalKey(Schema.String),
      ebay_order_status: Schema.optionalKey(Schema.String),
      basket_id: Schema.optionalKey(Schema.String),
      financial_status: Schema.optionalKey(Schema.String),
      fulfillment_status: Schema.optionalKey(Schema.String),
      shipping_method: Schema.optionalKey(Schema.String),
      skip_order_ids: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_deleted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      shipping_country_iso3: Schema.optionalKey(Schema.String),
      enable_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      delivery_method: Schema.optionalKey(Schema.String),
      ship_node_type: Schema.optionalKey(Schema.String),
      currency_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseOrderListSchema),
})

export const postOrderPreestimateShippingListJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderPreestimateShippingListSchema),
  response: Schema.toStandardSchemaV1(ModelResponseOrderPreestimateShippingListSchema),
})

export const postOrderRefundAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderRefundAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ refund_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postOrderShipmentAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderShipmentAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ shipment_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteOrderShipmentDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      shipment_id: Schema.String,
      order_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ status: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderShipmentInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      order_id: Schema.String,
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,order_id,items,tracking_numbers')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseOrderShipmentListSchema),
})

export const getOrderShipmentListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_id: Schema.String,
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,order_id,items,tracking_numbers')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseOrderShipmentListSchema),
})

export const postOrderShipmentTrackingAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderShipmentTrackingAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ tracking_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putOrderShipmentUpdateJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(OrderShipmentUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderStatusListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ store_id: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          cart_order_statuses: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getOrderTransactionListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      order_ids: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,order_id,amount,description')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      page_cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseOrderTransactionListSchema),
})

export const putOrderUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      order_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      order_status: Schema.optionalKey(Schema.String),
      comment: Schema.optionalKey(Schema.String),
      admin_comment: Schema.optionalKey(Schema.String),
      admin_private_comment: Schema.optionalKey(Schema.String),
      date_modified: Schema.optionalKey(Schema.String),
      date_finished: Schema.optionalKey(Schema.String),
      financial_status: Schema.optionalKey(Schema.String),
      fulfillment_status: Schema.optionalKey(Schema.String),
      order_payment_method: Schema.optionalKey(Schema.String),
      send_notifications: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ product_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductAttributeListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      attribute_id: Schema.optionalKey(Schema.String),
      variant_id: Schema.optionalKey(Schema.String),
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      attribute_group_id: Schema.optionalKey(Schema.String),
      set_name: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('attribute_id'))),
      sort_direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('attribute_id,name')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseProductAttributeListSchema),
})

export const postProductAttributeValueSetJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      attribute_id: Schema.optionalKey(Schema.String),
      attribute_group_id: Schema.optionalKey(Schema.String),
      attribute_name: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
      value_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lang_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          attribute_id: Schema.optionalKey(Schema.String),
          product_id: Schema.optionalKey(Schema.String),
          value_id: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductAttributeValueUnsetJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      attribute_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      include_default: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      reindex: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ success: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductBrandListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,short_description,active,url')),
      ),
      brand_ids: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ product: Schema.optionalKey(Schema.Array(BrandSchema)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductChildItemFindJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      find_value: Schema.String,
      find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      find_params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
      ),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ children: Schema.optionalKey(Schema.Unknown) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductChildItemInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      product_id: Schema.String,
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      currency_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(ChildSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductChildItemListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      product_id: Schema.optionalKey(Schema.String),
      product_ids: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      currency_id: Schema.optionalKey(Schema.String),
      avail_sale: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      report_request_id: Schema.optionalKey(Schema.String),
      disable_report_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseProductChildItemListSchema),
})

export const getProductCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      category_id: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      avail_view: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      avail_sale: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      product_ids: Schema.optionalKey(Schema.String),
      report_request_id: Schema.optionalKey(Schema.String),
      disable_report_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      brand_name: Schema.optionalKey(Schema.String),
      product_attributes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ products_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductCurrencyAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      iso3: Schema.String,
      rate: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      symbol_left: Schema.optionalKey(Schema.String),
      symbol_right: Schema.optionalKey(Schema.String),
      default: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ currency_id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductCurrencyListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,iso3,default,avail')),
      ),
      page_cursor: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
      default: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      avail: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ currency: Schema.optionalKey(Schema.Array(CurrencySchema)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProductDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ delete_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductFieldsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({})),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductFindJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      find_value: Schema.String,
      find_where: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      find_params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('whole_words')),
      ),
      find_what: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('product'))),
      lang_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          product: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                description: Schema.optionalKey(Schema.String),
                id: Schema.optionalKey(Schema.String),
                name: Schema.optionalKey(Schema.String),
                price: Schema.optionalKey(Schema.Number),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductImageAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductImageAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          image_path: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProductImageDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProductImageUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      image_name: Schema.optionalKey(Schema.String),
      type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('additional'))),
      label: Schema.optionalKey(Schema.String),
      position: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      hidden: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description,price,categories_ids')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      currency_id: Schema.optionalKey(Schema.String),
      report_request_id: Schema.optionalKey(Schema.String),
      disable_report_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(ProductSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_cursor: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description,price,categories_ids')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      category_id: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      avail_view: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      avail_sale: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      currency_id: Schema.optionalKey(Schema.String),
      product_ids: Schema.optionalKey(Schema.String),
      since_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      report_request_id: Schema.optionalKey(Schema.String),
      disable_report_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      sort_direction: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('asc'))),
      sku: Schema.optionalKey(Schema.String),
      disable_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      brand_name: Schema.optionalKey(Schema.String),
      product_attributes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ModelResponseProductListSchema),
})

export const postProductManufacturerAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ product_id: Schema.String, manufacturer: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ manufacturer_id: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductOptionAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      type: Schema.Literals([
        'option_type_select',
        'option_type_text',
        'option_type_radio',
        'option_type_checkbox',
        'option_type_textarea',
        'option_type_readonly',
        'option_type_multiselect',
        'option_type_multicheckbox',
        'option_type_file',
        'option_type_date',
        'option_type_datetime',
        'option_type_time',
      ]),
      product_id: Schema.optionalKey(Schema.String),
      default_option_value: Schema.optionalKey(Schema.String),
      option_values: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      avail: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      sort_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      required: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          option_id: Schema.optionalKey(Schema.String),
          product_option_id: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductOptionAssignJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      option_id: Schema.String,
      required: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      option_values: Schema.optionalKey(Schema.String),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ product_option_id: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductOptionListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description')),
      ),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
      product_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ option: Schema.optionalKey(Schema.Array(ProductOptionSchema)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductOptionValueAddJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      option_id: Schema.String,
      option_value: Schema.String,
      sort_order: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ option_value_id: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductOptionValueAssignJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_option_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      option_value_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ product_option_value_id: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProductOptionValueUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      option_id: Schema.String,
      option_value_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      option_value: Schema.String,
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductPriceAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductPriceAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProductPriceDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ product_id: Schema.String, group_prices: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProductPriceUpdateJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductPriceUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductReviewListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      page_cursor: Schema.optionalKey(Schema.String),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      product_id: Schema.String,
      ids: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
          ),
        ),
      ),
      exclude: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          reviews: Schema.optionalKey(Schema.Array(ProductReviewSchema)),
          total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductStoreAssignJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ product_id: Schema.String, store_id: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductTaxAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductTaxAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ tax_class_id: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProductUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      model: Schema.optionalKey(Schema.String),
      old_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      special_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sprice_create: Schema.optionalKey(Schema.String),
      sprice_expire: Schema.optionalKey(Schema.String),
      cost_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      retail_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      increase_quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      reduce_quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      warehouse_id: Schema.optionalKey(Schema.String),
      reserve_quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      manage_stock: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      backorder_status: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      sku: Schema.optionalKey(Schema.String),
      visible: Schema.optionalKey(Schema.String),
      manufacturer: Schema.optionalKey(Schema.String),
      manufacturer_id: Schema.optionalKey(Schema.String),
      categories_ids: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      short_description: Schema.optionalKey(Schema.String),
      meta_title: Schema.optionalKey(Schema.String),
      meta_keywords: Schema.optionalKey(Schema.String),
      meta_description: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      in_stock: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      status: Schema.optionalKey(Schema.String),
      seo_url: Schema.optionalKey(Schema.String),
      report_request_id: Schema.optionalKey(Schema.String),
      disable_report_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      reindex: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      tags: Schema.optionalKey(Schema.String),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      gtin: Schema.optionalKey(Schema.String),
      taxable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      product_class: Schema.optionalKey(Schema.String),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      length: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      harmonized_system_code: Schema.optionalKey(Schema.String),
      country_of_origin: Schema.optionalKey(Schema.String),
      search_keywords: Schema.optionalKey(Schema.String),
      barcode: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductVariantAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductVariantAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ product_variant_id: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductVariantCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      category_id: Schema.optionalKey(Schema.String),
      product_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ variants_count: Schema.optionalKey(Schema.String) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProductVariantDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, product_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductVariantImageAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductVariantImageAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          image_path: Schema.optionalKey(Schema.String),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProductVariantImageDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      product_id: Schema.String,
      product_variant_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductVariantInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description,price')),
      ),
      exclude: Schema.optionalKey(Schema.String),
      id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(ProductSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getProductVariantListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,name,description,price')),
      ),
      exclude: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      category_id: Schema.optionalKey(Schema.String),
      product_id: Schema.optionalKey(Schema.String),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ variant: Schema.optionalKey(Schema.Array(ProductSchema)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postProductVariantPriceAddJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductVariantPriceAddSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ status: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteProductVariantPriceDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, group_prices: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProductVariantPriceUpdateJsonHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ProductVariantPriceUpdateSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putProductVariantUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      store_id: Schema.optionalKey(Schema.String),
      id: Schema.String,
      product_id: Schema.String,
      warehouse_id: Schema.optionalKey(Schema.String),
      reserve_quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      quantity: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      increase_quantity: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      reduce_quantity: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      special_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      retail_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      old_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      cost_price: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      sprice_create: Schema.optionalKey(Schema.String),
      sprice_expire: Schema.optionalKey(Schema.String),
      manage_stock: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      in_stock: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      description: Schema.optionalKey(Schema.String),
      sku: Schema.optionalKey(Schema.String),
      meta_title: Schema.optionalKey(Schema.String),
      meta_description: Schema.optionalKey(Schema.String),
      meta_keywords: Schema.optionalKey(Schema.String),
      short_description: Schema.optionalKey(Schema.String),
      visible: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      backorder_status: Schema.optionalKey(Schema.String),
      weight: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      barcode: Schema.optionalKey(Schema.String),
      reindex: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      taxable: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      options: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      harmonized_system_code: Schema.optionalKey(Schema.String),
      country_of_origin: Schema.optionalKey(Schema.String),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      length: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      gtin: Schema.optionalKey(Schema.String),
      clear_cache: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      lang_id: Schema.optionalKey(Schema.String),
      model: Schema.optionalKey(Schema.String),
      available_for_sale: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getSubscriberListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      subscribed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      store_id: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      exclude: Schema.optionalKey(Schema.String),
      created_from: Schema.optionalKey(Schema.String),
      created_to: Schema.optionalKey(Schema.String),
      modified_from: Schema.optionalKey(Schema.String),
      modified_to: Schema.optionalKey(Schema.String),
      page_cursor: Schema.optionalKey(Schema.String),
      response_fields: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          subscribers: Schema.optionalKey(Schema.Array(SubscriberSchema)),
          total_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getTaxClassInfoJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tax_class_id: Schema.String,
      store_id: Schema.optionalKey(Schema.String),
      lang_id: Schema.optionalKey(Schema.String),
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('tax_class_id,name,avail')),
      ),
      response_fields: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(TaxClassSchema),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWebhookCountJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ webhook_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postWebhookCreateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entity: Schema.String,
      action: Schema.String,
      callback: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('force_all'))),
      active: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      store_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const deleteWebhookDeleteJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ deleted: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWebhookEventsJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                action: Schema.optionalKey(Schema.String),
                entity: Schema.optionalKey(Schema.String),
                webhook_name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
        }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getWebhookListJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      params: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('id,entity,action,callback')),
      ),
      start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      entity: Schema.optionalKey(Schema.String),
      action: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      ids: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(
        Schema.Struct({ webhook: Schema.optionalKey(Schema.Array(WebhookSchema)) }),
      ),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putWebhookUpdateJsonHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      callback: Schema.optionalKey(Schema.String),
      label: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      result: Schema.optionalKey(Schema.Struct({ updated: Schema.optionalKey(Schema.String) })),
      return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      return_message: Schema.optionalKey(Schema.String),
    }),
  ),
})
