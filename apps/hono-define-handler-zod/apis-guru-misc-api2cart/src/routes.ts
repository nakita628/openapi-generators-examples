import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const A2CDateTimeSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  format: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type A2CDateTime = z.infer<typeof A2CDateTimeSchema>

export const AccountCartAddSchema = z.object({
  '3dcart_access_token': z.string().meta({ description: '3DCart Token' }).exactOptional(),
  '3dcart_private_key': z.string().meta({ description: '3DCart Private Key' }).exactOptional(),
  '3dcartapi_api_key': z.string().meta({ description: '3DCart API Key' }).exactOptional(),
  amazon_access_key_id: z.string().meta({ description: 'Amazon Secret Key Id' }).exactOptional(),
  amazon_access_token: z
    .string()
    .meta({
      description:
        'MWS Auth Token. Access token authorizing the app to access resources on behalf of a user',
    })
    .exactOptional(),
  amazon_marketplaces_ids: z
    .string()
    .meta({ description: 'Amazon Marketplace IDs comma separated string' })
    .exactOptional(),
  amazon_secret_key: z.string().meta({ description: 'Amazon Secret Key' }).exactOptional(),
  amazon_seller_id: z
    .string()
    .meta({ description: 'Amazon Seller ID (Merchant token)' })
    .exactOptional(),
  amazon_sp_api_environment: z
    .string()
    .default('production')
    .meta({ description: 'Amazon SP API environment' })
    .exactOptional(),
  amazon_sp_aws_region: z
    .enum(['eu-west-1', 'us-east-1', 'us-west-2'])
    .meta({ description: 'Amazon AWS Region' }),
  amazon_sp_aws_role_arn: z.string().meta({ description: 'Amazon AWS Role ARN' }),
  amazon_sp_aws_user_key_id: z.string().meta({ description: 'Amazon AWS user access key ID' }),
  amazon_sp_aws_user_secret: z.string().meta({ description: 'Amazon AWS user secret access key' }),
  amazon_sp_client_id: z.string().meta({ description: 'Amazon SP API app client id' }),
  amazon_sp_client_secret: z.string().meta({ description: 'Amazon SP API app client secret' }),
  amazon_sp_refresh_token: z.string().meta({ description: 'Amazon SP API OAuth refresh token' }),
  aspdotnetstorefront_api_pass: z
    .string()
    .meta({ description: 'AspDotNetStorefront API Password' })
    .exactOptional(),
  aspdotnetstorefront_api_user: z
    .string()
    .meta({ description: "It's a AspDotNetStorefront account for which API is available" })
    .exactOptional(),
  bigcommerceapi_access_token: z
    .string()
    .meta({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    })
    .exactOptional(),
  bigcommerceapi_admin_account: z
    .string()
    .meta({ description: "It's a BigCommerce account for which API is enabled" })
    .exactOptional(),
  bigcommerceapi_api_key: z.string().meta({ description: 'Bigcommerce API Key' }).exactOptional(),
  bigcommerceapi_api_path: z.string().meta({ description: 'BigCommerce API URL' }).exactOptional(),
  bigcommerceapi_client_id: z
    .string()
    .meta({ description: 'Client ID of the requesting app' })
    .exactOptional(),
  bigcommerceapi_context: z
    .string()
    .meta({ description: 'API Path section unique to the store' })
    .exactOptional(),
  bridge_url: z
    .string()
    .meta({
      description:
        'This parameter allows to set up store with custom bridge url (also you must use store_root parameter if a bridge folder is not in the root folder of the store)',
    })
    .exactOptional(),
  cart_id: z
    .enum([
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
    ])
    .meta({ description: 'Store’s identifier which you can get from cart_list method' }),
  commercehq_api_key: z.string().meta({ description: 'CommerceHQ api key' }).exactOptional(),
  commercehq_api_password: z
    .string()
    .meta({ description: 'CommerceHQ api password' })
    .exactOptional(),
  db_tables_prefix: z.string().meta({ description: 'DB tables prefix' }).exactOptional(),
  demandware_api_password: z
    .string()
    .meta({ description: 'Demandware api password' })
    .exactOptional(),
  demandware_client_id: z.string().meta({ description: 'Demandware client id' }).exactOptional(),
  demandware_user_name: z.string().meta({ description: 'Demandware user name' }).exactOptional(),
  demandware_user_password: z
    .string()
    .meta({ description: 'Demandware user password' })
    .exactOptional(),
  ebay_access_token: z
    .string()
    .meta({ description: 'Used to authenticate API requests.' })
    .exactOptional(),
  ebay_client_id: z.string().meta({ description: 'Application ID (AppID).' }).exactOptional(),
  ebay_client_secret: z
    .string()
    .meta({ description: 'Shared Secret from eBay application' })
    .exactOptional(),
  ebay_environment: z
    .string()
    .default('production')
    .meta({ description: 'eBay environment' })
    .exactOptional(),
  ebay_refresh_token: z
    .string()
    .meta({ description: 'Used to renew the access token.' })
    .exactOptional(),
  ebay_runame: z
    .string()
    .meta({ description: 'The RuName value that eBay assigns to your application.' })
    .exactOptional(),
  ebay_site_id: z.int().default(0).meta({ description: 'eBay global ID' }).exactOptional(),
  ecwid_acess_token: z
    .string()
    .meta({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    })
    .exactOptional(),
  ecwid_store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  etsy_access_token: z
    .string()
    .meta({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    })
    .exactOptional(),
  etsy_client_id: z.string().meta({ description: 'Etsy Client Id' }),
  etsy_keystring: z.string().meta({ description: 'Etsy keystring' }).exactOptional(),
  etsy_refresh_token: z.string().meta({ description: 'Etsy Refresh token' }),
  etsy_shared_secret: z.string().meta({ description: 'Etsy shared secret' }).exactOptional(),
  etsy_token_secret: z
    .string()
    .meta({
      description: 'Secret token authorizing the app to access resources on behalf of a user',
    })
    .exactOptional(),
  ftp_host: z.string().meta({ description: 'FTP connection host' }).exactOptional(),
  ftp_password: z.string().meta({ description: 'FTP Password' }).exactOptional(),
  ftp_port: z.int().meta({ description: 'FTP Port' }).exactOptional(),
  ftp_store_dir: z.string().meta({ description: 'FTP Store dir' }).exactOptional(),
  ftp_user: z.string().meta({ description: 'FTP User' }).exactOptional(),
  hybris_client_id: z
    .string()
    .meta({ description: 'Omni Commerce Connector Client ID' })
    .exactOptional(),
  hybris_client_secret: z
    .string()
    .meta({ description: 'Omni Commerce Connector Client Secret' })
    .exactOptional(),
  hybris_password: z.string().meta({ description: 'User password' }).exactOptional(),
  hybris_username: z.string().meta({ description: 'User Name' }).exactOptional(),
  hybris_websites: z
    .array(z.object({ storeIds: z.array(z.string()).min(1), uid: z.string(), url: z.string() }))
    .min(1)
    .meta({ description: 'Websites to stores mapping data' })
    .exactOptional(),
  lightspeed_api_key: z.string().meta({ description: 'LightSpeed api key' }).exactOptional(),
  lightspeed_api_secret: z.string().meta({ description: 'LightSpeed api secret' }).exactOptional(),
  magento_access_token: z.string().meta({ description: 'Magento Access Token' }).exactOptional(),
  magento_consumer_key: z.string().meta({ description: 'Magento Consumer Key' }).exactOptional(),
  magento_consumer_secret: z
    .string()
    .meta({ description: 'Magento Consumer Secret' })
    .exactOptional(),
  magento_token_secret: z.string().meta({ description: 'Magento Token Secret' }).exactOptional(),
  mercado_libre_app_id: z.string().meta({ description: 'Mercado Libre App ID' }).exactOptional(),
  mercado_libre_app_secret_key: z
    .string()
    .meta({ description: 'Mercado Libre App Secret Key' })
    .exactOptional(),
  mercado_libre_refresh_token: z
    .string()
    .meta({ description: 'Mercado Libre Refresh Token' })
    .exactOptional(),
  neto_api_key: z.string().meta({ description: 'Neto API Key' }).exactOptional(),
  neto_api_username: z.string().meta({ description: 'Neto User Name' }).exactOptional(),
  prestashop_webservice_key: z
    .string()
    .meta({ description: 'Prestashop webservice key' })
    .exactOptional(),
  shopify_access_token: z
    .string()
    .meta({
      description: 'Access token authorizing the app to access resources on behalf of a user',
    })
    .exactOptional(),
  shopify_api_key: z.string().meta({ description: 'Shopify API Key' }).exactOptional(),
  shopify_api_password: z.string().meta({ description: 'Shopify API Password' }).exactOptional(),
  shopify_shared_secret: z.string().meta({ description: 'Shared secret' }).exactOptional(),
  shopware_access_key: z.string().meta({ description: 'Shopware access key' }).exactOptional(),
  shopware_api_key: z.string().meta({ description: 'Shopware api key' }).exactOptional(),
  shopware_api_secret: z
    .string()
    .meta({ description: 'Shopware client secret access key' })
    .exactOptional(),
  squarespace_api_key: z.string().meta({ description: 'Squarespace API Key' }).exactOptional(),
  store_key: z
    .string()
    .meta({ description: 'Set this parameter if bridge is already uploaded to store' })
    .exactOptional(),
  store_root: z
    .string()
    .meta({
      description: 'Absolute path to the store root directory (used with "bridge_url" parameter)',
    })
    .exactOptional(),
  store_url: z
    .string()
    .meta({ description: 'A web address of a store that you would like to connect to API2Cart' }),
  validate_version: z
    .boolean()
    .default(false)
    .meta({ description: 'Specify if api2cart should validate cart version' })
    .exactOptional(),
  verify: z
    .boolean()
    .default(true)
    .meta({ description: "Enables or disables cart's verification" })
    .exactOptional(),
  volusion_login: z
    .string()
    .meta({ description: "It's a Volusion account for which API is enabled" })
    .exactOptional(),
  volusion_password: z.string().meta({ description: 'Volusion API Password' }).exactOptional(),
  walmart_channel_type: z
    .string()
    .meta({ description: 'Walmart WM_CONSUMER.CHANNEL.TYPE header' })
    .exactOptional(),
  walmart_client_id: z.string().meta({ description: 'Walmart client ID' }).exactOptional(),
  walmart_client_secret: z.string().meta({ description: 'Walmart client secret' }).exactOptional(),
  walmart_environment: z
    .string()
    .default('production')
    .meta({ description: 'Walmart environment' })
    .exactOptional(),
  wc_consumer_key: z.string().meta({ description: 'Woocommerce consumer key' }).exactOptional(),
  wc_consumer_secret: z
    .string()
    .meta({ description: 'Woocommerce consumer secret' })
    .exactOptional(),
  wix_app_id: z.string().meta({ description: 'Wix App ID' }).exactOptional(),
  wix_app_secret_key: z.string().meta({ description: 'Wix App Secret Key' }).exactOptional(),
  wix_refresh_token: z.string().meta({ description: 'Wix refresh token' }).exactOptional(),
  zid_access_token: z.string().meta({ description: 'Zid Access Token' }).exactOptional(),
  zid_authorization: z.string().meta({ description: 'Zid Authorization' }).exactOptional(),
  zid_client_id: z.int().meta({ description: 'Zid Client ID' }).exactOptional(),
  zid_client_secret: z.string().meta({ description: 'Zid Client Secret' }).exactOptional(),
  zid_refresh_token: z.string().meta({ description: 'Zid refresh token' }).exactOptional(),
})

export type AccountCartAdd = z.infer<typeof AccountCartAddSchema>

export const BaseCustomerSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  email: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  phone: z.string().exactOptional(),
})

export type BaseCustomer = z.infer<typeof BaseCustomerSchema>

export const BasketItemOptionSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  used_in_combination: z.boolean().exactOptional(),
  value: z.string().exactOptional(),
  value_id: z.string().exactOptional(),
})

export type BasketItemOption = z.infer<typeof BasketItemOptionSchema>

export const BasketItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  options: z.array(BasketItemOptionSchema).exactOptional(),
  parent_id: z.string().exactOptional(),
  price: z.number().exactOptional(),
  product_id: z.string().exactOptional(),
  quantity: z.number().exactOptional(),
  sku: z.string().exactOptional(),
  tax: z.number().exactOptional(),
  variant_id: z.string().exactOptional(),
  weight: z.number().exactOptional(),
  weight_unit: z.string().exactOptional(),
})

export type BasketItem = z.infer<typeof BasketItemSchema>

export const CurrencySchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  default: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  iso3: z.string().exactOptional(),
  name: z.string().exactOptional(),
  rate: z.number().exactOptional(),
  symbol_left: z.string().exactOptional(),
  symbol_right: z.string().exactOptional(),
})

export type Currency = z.infer<typeof CurrencySchema>

export const BasketSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  basket_products: z.array(BasketItemSchema).exactOptional(),
  basket_url: z.string().exactOptional(),
  created_at: A2CDateTimeSchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  customer: BaseCustomerSchema.exactOptional(),
  id: z.string().exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
})

export type Basket = z.infer<typeof BasketSchema>

export const BasketLiveShippingServiceSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  callback: z.string().exactOptional(),
  callback_err_cnt: z.int().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  enabled_on_store: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type BasketLiveShippingService = z.infer<typeof BasketLiveShippingServiceSchema>

export const ImageSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  alt: z.string().exactOptional(),
  avail: z.boolean().exactOptional(),
  create_at: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  file_name: z.string().exactOptional(),
  http_path: z.string().exactOptional(),
  id: z.string().exactOptional(),
  'mime-type': z.string().exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
  size: z.int().exactOptional(),
  sort_order: z.int().exactOptional(),
  type: z.string().exactOptional(),
})

export type Image = z.infer<typeof ImageSchema>

export const BrandSchema = z.object({
  active: z.boolean().exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  created_time: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  full_description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  images: z.array(ImageSchema).exactOptional(),
  meta_description: z.string().exactOptional(),
  meta_keywords: z.string().exactOptional(),
  meta_title: z.string().exactOptional(),
  modified_time: z.string().exactOptional(),
  name: z.string().exactOptional(),
  short_description: z.string().exactOptional(),
  stores_ids: z.array(z.string()).exactOptional(),
  url: z.string().exactOptional(),
})

export type Brand = z.infer<typeof BrandSchema>

export const OrderShippingMethodSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
})

export type OrderShippingMethod = z.infer<typeof OrderShippingMethodSchema>

export const CarrierSchema = z.object({
  active: z.boolean().exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  shipping_methods: z.array(OrderShippingMethodSchema).exactOptional(),
})

export type Carrier = z.infer<typeof CarrierSchema>

export const CartShippingZoneSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  country: z.string().exactOptional(),
  country_iso2_codes: z.array(z.string()).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type CartShippingZone = z.infer<typeof CartShippingZoneSchema>

export const CartChannelSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  is_enabled: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  platform: z.string().exactOptional(),
})

export type CartChannel = z.infer<typeof CartChannelSchema>

export const LanguageSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  iso_code: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type Language = z.infer<typeof LanguageSchema>

export const InfoSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  city: z.string().exactOptional(),
  country: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  email: z.string().exactOptional(),
  owner: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  state: z.string().exactOptional(),
  state_code: z.string().exactOptional(),
  street_address: z.string().exactOptional(),
  street_address_line_2: z.string().exactOptional(),
  zip_code: z.string().exactOptional(),
})

export type Info = z.infer<typeof InfoSchema>

export const CartStoreInfoSchema = z.object({
  active: z.boolean().exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  carrier_info: z.array(CarrierSchema).exactOptional(),
  channels: z.array(CartChannelSchema).exactOptional(),
  country: z.string().exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  default_warehouse_id: z.string().exactOptional(),
  dimension_unit: z.string().exactOptional(),
  language: z.string().exactOptional(),
  multi_store_url: z.string().exactOptional(),
  name: z.string().exactOptional(),
  prices_include_tax: z.boolean().exactOptional(),
  root_category_id: z.string().exactOptional(),
  store_currencies: z.array(CurrencySchema).exactOptional(),
  store_id: z.string().exactOptional(),
  store_languages: z.array(LanguageSchema).exactOptional(),
  store_owner_info: InfoSchema.exactOptional(),
  timezone: z.string().exactOptional(),
  weight_unit: z.string().exactOptional(),
})

export type CartStoreInfo = z.infer<typeof CartStoreInfoSchema>

export const CountrySchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code2: z.string().exactOptional(),
  code3: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
})

export type Country = z.infer<typeof CountrySchema>

export const StateSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
})

export type State = z.infer<typeof StateSchema>

export const CustomerAddressSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  address1: z.string().exactOptional(),
  address2: z.string().exactOptional(),
  city: z.string().exactOptional(),
  company: z.string().exactOptional(),
  country: CountrySchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  default: z.boolean().exactOptional(),
  fax: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  id: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  phone: z.string().exactOptional(),
  postcode: z.string().exactOptional(),
  region: z.string().exactOptional(),
  state: StateSchema.exactOptional(),
  type: z.string().exactOptional(),
  website: z.string().exactOptional(),
})

export type CustomerAddress = z.infer<typeof CustomerAddressSchema>

export const CartWarehouseSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  address: CustomerAddressSchema.exactOptional(),
  avail: z.boolean().exactOptional(),
  carriers_ids: z.array(z.string()).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  stores_ids: z.array(z.string()).exactOptional(),
})

export type CartWarehouse = z.infer<typeof CartWarehouseSchema>

export const CartSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  db_prefix: z.string().exactOptional(),
  name: z.string().exactOptional(),
  shipping_zones: z.array(CartShippingZoneSchema).exactOptional(),
  stores_info: z.array(CartStoreInfoSchema).exactOptional(),
  url: z.string().exactOptional(),
  version: z.string().exactOptional(),
  warehouses: z.array(CartWarehouseSchema).exactOptional(),
})

export type Cart = z.infer<typeof CartSchema>

export const CartConfigUpdateSchema = z.object({
  custom_fields: z
    .object({})
    .meta({ description: 'This parameter sets the list of params to the shopping cart.' })
    .exactOptional(),
  db_tables_prefix: z
    .string()
    .meta({
      description:
        'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
    })
    .exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
})

export type CartConfigUpdate = z.infer<typeof CartConfigUpdateSchema>

export const CartCouponAddSchema = z.object({
  action_amount: z.number().meta({ description: 'Defines the discount amount value.' }),
  action_apply_to: z
    .enum(['order_total', 'item_price', 'shipping'])
    .meta({ description: 'Defines where discount should be applied' }),
  action_condition_entity: z
    .string()
    .meta({ description: 'Defines entity for action condition.' })
    .exactOptional(),
  action_condition_key: z
    .string()
    .meta({ description: 'Defines entity attribute code for action condition.' })
    .exactOptional(),
  action_condition_operator: z
    .string()
    .meta({ description: 'Defines condition operator.' })
    .exactOptional(),
  action_condition_value: z
    .string()
    .meta({ description: 'Defines condition attribute value/s. Can be comma separated string.' })
    .exactOptional(),
  action_scope: z
    .enum(['order', 'matching_items'])
    .meta({
      description:
        'Specify how discount should be applied. If scope=matching_items, then discount will be applied to each of the items that match action conditions. Scope order means that discount will be applied once.',
    }),
  action_type: z.enum(['percent', 'fixed']).meta({ description: 'Coupon discount type' }),
  code: z.string().meta({ description: 'Coupon code' }),
  codes: z.array(z.string()).meta({ description: 'Entity codes' }).exactOptional(),
  date_end: z
    .string()
    .meta({ description: 'Defines when discount code will be expired.' })
    .exactOptional(),
  date_start: z
    .string()
    .default('now')
    .meta({ description: 'Defines when discount code will be available.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Coupon name' }).exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  usage_limit: z.int().meta({ description: 'Usage limit for coupon.' }).exactOptional(),
  usage_limit_per_customer: z
    .int()
    .meta({ description: 'Usage limit per customer.' })
    .exactOptional(),
})

export type CartCouponAdd = z.infer<typeof CartCouponAddSchema>

export const CartMetaDataSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  key: z.string().exactOptional(),
  namespace: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type CartMetaData = z.infer<typeof CartMetaDataSchema>

type CouponConditionType = {
  additional_fields?: { [key: string]: unknown }
  custom_fields?: { [key: string]: unknown }
  entity?: string
  id?: string
  key?: string
  logic_operator?: string
  match_items?: string
  operator?: string
  'sub-conditions'?: CouponConditionType[]
  value?: string
}

export const CouponConditionSchema: z.ZodType<CouponConditionType> = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  entity: z.string().exactOptional(),
  id: z.string().exactOptional(),
  key: z.string().exactOptional(),
  logic_operator: z.string().exactOptional(),
  match_items: z.string().exactOptional(),
  operator: z.string().exactOptional(),
  'sub-conditions': z.array(z.lazy(() => CouponConditionSchema)).exactOptional(),
  value: z.string().exactOptional(),
})

export type CouponCondition = z.infer<typeof CouponConditionSchema>

export const CatalogPriceRuleActionSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  apply_to: z.string().exactOptional(),
  conditions: z.array(CouponConditionSchema).exactOptional(),
  currency_code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  include_tax: z.boolean().exactOptional(),
  quantity: z.number().exactOptional(),
  scope: z.string().exactOptional(),
  type: z.string().exactOptional(),
  value: z.number().exactOptional(),
})

export type CatalogPriceRuleAction = z.infer<typeof CatalogPriceRuleActionSchema>

export const CatalogPriceRuleSchema = z.object({
  actions: z.array(CatalogPriceRuleActionSchema).exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  conditions: z.array(CouponConditionSchema).exactOptional(),
  created_time: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  date_end: A2CDateTimeSchema.exactOptional(),
  date_start: A2CDateTimeSchema.exactOptional(),
  description: z.string().exactOptional(),
  gid: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  short_description: z.string().exactOptional(),
  type: z.string().exactOptional(),
  usage_count: z.number().exactOptional(),
  uses_per_order_limit: z.int().exactOptional(),
})

export type CatalogPriceRule = z.infer<typeof CatalogPriceRuleSchema>

export const CategorySchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  created_at: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  images: z.array(ImageSchema).exactOptional(),
  keywords: z.string().exactOptional(),
  meta_description: z.string().exactOptional(),
  meta_title: z.string().exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
  name: z.string().exactOptional(),
  parent_id: z.string().exactOptional(),
  path: z.string().exactOptional(),
  seo_url: z.string().exactOptional(),
  short_description: z.string().exactOptional(),
  sort_order: z.int().exactOptional(),
  stores_ids: z.array(z.string()).exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const ProductAdvancedPriceSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  expire_time: A2CDateTimeSchema.exactOptional(),
  group_id: z.string().exactOptional(),
  id: z.string().exactOptional(),
  quantity_from: z.number().exactOptional(),
  start_time: A2CDateTimeSchema.exactOptional(),
  value: z.number().exactOptional(),
})

export type ProductAdvancedPrice = z.infer<typeof ProductAdvancedPriceSchema>

export const ProductChildItemCombinationSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  option_id: z.string().exactOptional(),
  option_value_id: z.string().exactOptional(),
})

export type ProductChildItemCombination = z.infer<typeof ProductChildItemCombinationSchema>

export const ProductInventorySchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  in_stock: z.boolean().exactOptional(),
  priority: z.int().exactOptional(),
  quantity: z.number().exactOptional(),
  warehouse_id: z.string().exactOptional(),
})

export type ProductInventory = z.infer<typeof ProductInventorySchema>

export const ChildSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  advanced_price: z.array(ProductAdvancedPriceSchema).exactOptional(),
  allow_backorders: z.boolean().exactOptional(),
  avail_for_sale: z.boolean().exactOptional(),
  combination: z.array(ProductChildItemCombinationSchema).exactOptional(),
  cost_price: z.number().exactOptional(),
  created_time: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  default_price: z.number().exactOptional(),
  default_qty_in_pack: z.number().exactOptional(),
  dimensions_unit: z.string().exactOptional(),
  ean: z.string().exactOptional(),
  full_description: z.string().exactOptional(),
  gtin: z.string().exactOptional(),
  height: z.number().exactOptional(),
  id: z.string().exactOptional(),
  images: z.array(ImageSchema).exactOptional(),
  in_stock: z.boolean().exactOptional(),
  inventory: z.array(ProductInventorySchema).exactOptional(),
  inventory_level: z.number().exactOptional(),
  is_qty_in_pack_fixed: z.boolean().exactOptional(),
  isbn: z.string().exactOptional(),
  length: z.number().exactOptional(),
  list_price: z.number().exactOptional(),
  manage_stock: z.boolean().exactOptional(),
  meta_description: z.string().exactOptional(),
  meta_keywords: z.string().exactOptional(),
  meta_title: z.string().exactOptional(),
  min_quantity: z.number().exactOptional(),
  modified_time: A2CDateTimeSchema.exactOptional(),
  mpn: z.string().exactOptional(),
  name: z.string().exactOptional(),
  parent_id: z.string().exactOptional(),
  short_description: z.string().exactOptional(),
  sku: z.string().exactOptional(),
  sort_order: z.int().exactOptional(),
  tax_class_id: z.string().exactOptional(),
  upc: z.string().exactOptional(),
  weight: z.number().exactOptional(),
  weight_unit: z.string().exactOptional(),
  wholesale_price: z.number().exactOptional(),
  width: z.number().exactOptional(),
})

export type Child = z.infer<typeof ChildSchema>

export const CouponActionSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  amount: z.number().exactOptional(),
  apply_to: z.string().exactOptional(),
  conditions: z.array(CouponConditionSchema).exactOptional(),
  currency_code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  discount_quantity_step: z.int().exactOptional(),
  discounted_quantity: z.number().exactOptional(),
  include_tax: z.boolean().exactOptional(),
  logic_operator: z.string().exactOptional(),
  scope: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type CouponAction = z.infer<typeof CouponActionSchema>

export const CouponCodeSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  used_times: z.int().exactOptional(),
})

export type CouponCode = z.infer<typeof CouponCodeSchema>

export const CouponHistorySchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  amount: z.number().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  order_id: z.string().exactOptional(),
})

export type CouponHistory = z.infer<typeof CouponHistorySchema>

export const CouponSchema = z.object({
  actions: z.array(CouponActionSchema).exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  code: z.string().exactOptional(),
  codes: z.array(CouponCodeSchema).exactOptional(),
  conditions: z.array(CouponConditionSchema).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  date_end: A2CDateTimeSchema.exactOptional(),
  date_start: A2CDateTimeSchema.exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  logic_operator: z.string().exactOptional(),
  name: z.string().exactOptional(),
  priority: z.int().exactOptional(),
  usage_history: z.array(CouponHistorySchema).exactOptional(),
  usage_limit: z.int().exactOptional(),
  usage_limit_per_customer: z.int().exactOptional(),
  used_times: z.int().exactOptional(),
})

export type Coupon = z.infer<typeof CouponSchema>

export const CustomerGroupSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
})

export type CustomerGroup = z.infer<typeof CustomerGroupSchema>

export const CustomerSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  address_book: z.array(CustomerAddressSchema).exactOptional(),
  birth_day: A2CDateTimeSchema.exactOptional(),
  company: z.string().exactOptional(),
  created_time: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  email: z.string().exactOptional(),
  fax: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  gender: z.string().exactOptional(),
  group: z.array(CustomerGroupSchema).exactOptional(),
  id: z.string().exactOptional(),
  ip_address: z.string().exactOptional(),
  last_login: A2CDateTimeSchema.exactOptional(),
  last_name: z.string().exactOptional(),
  last_order_id: z.string().exactOptional(),
  login: z.string().exactOptional(),
  modified_time: A2CDateTimeSchema.exactOptional(),
  news_letter_subscription: z.boolean().exactOptional(),
  orders_count: z.int().exactOptional(),
  phone: z.string().exactOptional(),
  status: z.string().exactOptional(),
  stores_ids: z.array(z.string()).exactOptional(),
  website: z.string().exactOptional(),
})

export type Customer = z.infer<typeof CustomerSchema>

export const CustomerAddSchema = z.object({
  address: z
    .array(
      z.object({
        address_book_address1: z
          .string()
          .meta({ description: "Specifies customer's first address in the address book" })
          .exactOptional(),
        address_book_address2: z
          .string()
          .meta({ description: "Specifies customer's second address in the address book" })
          .exactOptional(),
        address_book_city: z
          .string()
          .meta({ description: "Specifies customer's city in the address book" })
          .exactOptional(),
        address_book_company: z
          .string()
          .meta({ description: "Specifies customer's company name in the address book" })
          .exactOptional(),
        address_book_country: z
          .string()
          .meta({ description: 'ISO code or name of country' })
          .exactOptional(),
        address_book_default: z
          .boolean()
          .meta({ description: 'Defines whether the address is used by default' })
          .exactOptional(),
        address_book_fax: z
          .string()
          .meta({ description: "Specifies customer's fax in the address book" })
          .exactOptional(),
        address_book_first_name: z
          .string()
          .meta({ description: "Specifies customer's first name in the address book" })
          .exactOptional(),
        address_book_gender: z
          .string()
          .meta({ description: "Specifies customer's gender" })
          .exactOptional(),
        address_book_last_name: z
          .string()
          .meta({ description: "Specifies customer's last name in the address book" })
          .exactOptional(),
        address_book_phone: z
          .string()
          .meta({ description: "Specifies customer's phone number in the address book" })
          .exactOptional(),
        address_book_postcode: z
          .string()
          .meta({ description: "Specifies customer's postcode" })
          .exactOptional(),
        address_book_region: z
          .string()
          .meta({ description: "Specifies customer's region" })
          .exactOptional(),
        address_book_state: z
          .string()
          .meta({ description: 'ISO code or name of state.' })
          .exactOptional(),
        address_book_type: z
          .string()
          .meta({ description: "Specifies customer's address type" })
          .exactOptional(),
        address_book_website: z
          .string()
          .meta({ description: "Specifies customer's website in the address book" })
          .exactOptional(),
      }),
    )
    .exactOptional(),
  birth_day: z.string().meta({ description: "Defines customer's birthday" }).exactOptional(),
  company: z.string().meta({ description: "Defines customer's company" }).exactOptional(),
  created_time: z.string().meta({ description: "Entity's date creation" }).exactOptional(),
  email: z.string().meta({ description: "Defines customer's email" }),
  fax: z.string().meta({ description: "Defines customer's fax" }).exactOptional(),
  first_name: z.string().meta({ description: "Defines customer's first name" }),
  gender: z.string().meta({ description: "Defines customer's gender" }).exactOptional(),
  group: z.string().meta({ description: 'Defines the group where the customer' }).exactOptional(),
  last_login: z
    .string()
    .meta({ description: "Defines customer's last login time" })
    .exactOptional(),
  last_name: z.string().meta({ description: "Defines customer's last name" }),
  login: z.string().meta({ description: "Specifies customer's login name" }).exactOptional(),
  modified_time: z.string().meta({ description: "Entity's date modification" }).exactOptional(),
  news_letter_subscription: z
    .boolean()
    .default(false)
    .meta({ description: 'Defines whether the newsletter subscription is available for the user' })
    .exactOptional(),
  password: z.string().meta({ description: "Defines customer's unique password" }).exactOptional(),
  phone: z.string().meta({ description: "Defines customer's phone number" }).exactOptional(),
  status: z
    .string()
    .default('enabled')
    .meta({ description: "Defines customer's status" })
    .exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  website: z.string().meta({ description: 'Link to customer website' }).exactOptional(),
})

export type CustomerAdd = z.infer<typeof CustomerAddSchema>

export const CustomerAttributeValueSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type CustomerAttributeValue = z.infer<typeof CustomerAttributeValueSchema>

export const CustomerAttributeSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  attribute_id: z.string().exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
  type: z.string().exactOptional(),
  values: z.array(CustomerAttributeValueSchema).exactOptional(),
})

export type CustomerAttribute = z.infer<typeof CustomerAttributeSchema>

export const GiftCardSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  amount: z.number().exactOptional(),
  avail_to: z.string().exactOptional(),
  code: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  currency_code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  free_product_ids: z.string().exactOptional(),
  id: z.string().exactOptional(),
  initial_amount: z.number().exactOptional(),
  issuer_email: z.string().exactOptional(),
  issuer_name: z.string().exactOptional(),
  message: z.string().exactOptional(),
  name: z.string().exactOptional(),
  recipient_email: z.string().exactOptional(),
  recipient_name: z.string().exactOptional(),
  status: z.string().exactOptional(),
  type: z.string().exactOptional(),
  usage_history: z.array(CouponHistorySchema).exactOptional(),
})

export type GiftCard = z.infer<typeof GiftCardSchema>

export const PaginationSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  next: z.string().exactOptional(),
  previous: z.string().exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const StoreAttributeSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  default_values: z.array(z.string()).exactOptional(),
  id: z.string().exactOptional(),
  lang_id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  position: z.int().exactOptional(),
  required: z.boolean().exactOptional(),
  store_id: z.string().exactOptional(),
  system: z.boolean().exactOptional(),
  type: z.string().exactOptional(),
  values: z.array(z.string()).exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type StoreAttribute = z.infer<typeof StoreAttributeSchema>

export const ResponseAttributeListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  attribute: z.array(StoreAttributeSchema).exactOptional(),
  attributes_count: z.int().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
})

export type ResponseAttributeListResult = z.infer<typeof ResponseAttributeListResultSchema>

export const ModelResponseAttributeListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseAttributeListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseAttributeList = z.infer<typeof ModelResponseAttributeListSchema>

export const ResponseCartCatalogPriceRulesListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  catalog_price_rules: z.array(CatalogPriceRuleSchema).exactOptional(),
  catalog_price_rules_count: z.int().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
})

export type ResponseCartCatalogPriceRulesListResult = z.infer<
  typeof ResponseCartCatalogPriceRulesListResultSchema
>

export const ModelResponseCartCatalogPriceRulesListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCartCatalogPriceRulesListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCartCatalogPriceRulesList = z.infer<
  typeof ModelResponseCartCatalogPriceRulesListSchema
>

export const ResponseCartCouponListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  coupon: z.array(CouponSchema).exactOptional(),
  coupon_count: z.int().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
})

export type ResponseCartCouponListResult = z.infer<typeof ResponseCartCouponListResultSchema>

export const ModelResponseCartCouponListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCartCouponListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCartCouponList = z.infer<typeof ModelResponseCartCouponListSchema>

export const ResponseCartGiftcardListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  gift_card: z.array(GiftCardSchema).exactOptional(),
})

export type ResponseCartGiftcardListResult = z.infer<typeof ResponseCartGiftcardListResultSchema>

export const ModelResponseCartGiftCardListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCartGiftcardListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCartGiftCardList = z.infer<typeof ModelResponseCartGiftCardListSchema>

export const ResponseCartMetaDataListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  items: z.array(CartMetaDataSchema).exactOptional(),
  total_count: z.int().exactOptional(),
})

export type ResponseCartMetaDataListResult = z.infer<typeof ResponseCartMetaDataListResultSchema>

export const ModelResponseCartMetaDataListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCartMetaDataListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCartMetaDataList = z.infer<typeof ModelResponseCartMetaDataListSchema>

export const ScriptSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  created_time: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  event: z.string().exactOptional(),
  html: z.string().exactOptional(),
  id: z.string().exactOptional(),
  load_method: z.string().exactOptional(),
  modified_time: A2CDateTimeSchema.exactOptional(),
  name: z.string().exactOptional(),
  scope: z.string().exactOptional(),
  src: z.string().exactOptional(),
})

export type Script = z.infer<typeof ScriptSchema>

export const ResponseCartScriptListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  scripts: z.array(ScriptSchema).exactOptional(),
  total_count: z.int().exactOptional(),
})

export type ResponseCartScriptListResult = z.infer<typeof ResponseCartScriptListResultSchema>

export const ModelResponseCartScriptListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCartScriptListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCartScriptList = z.infer<typeof ModelResponseCartScriptListSchema>

export const ResponseCategoryListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  categories_count: z.int().exactOptional(),
  category: z.array(CategorySchema).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
})

export type ResponseCategoryListResult = z.infer<typeof ResponseCategoryListResultSchema>

export const ModelResponseCategoryListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCategoryListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCategoryList = z.infer<typeof ModelResponseCategoryListSchema>

export const ResponseCustomerAttributeListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  items: z.array(CustomerAttributeSchema).exactOptional(),
  total_count: z.int().exactOptional(),
})

export type ResponseCustomerAttributeListResult = z.infer<
  typeof ResponseCustomerAttributeListResultSchema
>

export const ModelResponseCustomerAttributeListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCustomerAttributeListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCustomerAttributeList = z.infer<
  typeof ModelResponseCustomerAttributeListSchema
>

export const ResponseCustomerGroupListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  group: z.array(CustomerGroupSchema).exactOptional(),
  group_count: z.int().exactOptional(),
})

export type ResponseCustomerGroupListResult = z.infer<typeof ResponseCustomerGroupListResultSchema>

export const ModelResponseCustomerGroupListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCustomerGroupListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCustomerGroupList = z.infer<typeof ModelResponseCustomerGroupListSchema>

export const ResponseCustomerListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  customer: z.array(CustomerSchema).exactOptional(),
  customers_count: z.int().exactOptional(),
})

export type ResponseCustomerListResult = z.infer<typeof ResponseCustomerListResultSchema>

export const ModelResponseCustomerListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseCustomerListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseCustomerList = z.infer<typeof ModelResponseCustomerListSchema>

export const OrderItemOptionSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
  option_id: z.string().exactOptional(),
  price: z.number().exactOptional(),
  product_option_value_id: z.string().exactOptional(),
  type: z.string().exactOptional(),
  value: z.string().exactOptional(),
  weight: z.number().exactOptional(),
})

export type OrderItemOption = z.infer<typeof OrderItemOptionSchema>

export const OrderItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  barcode: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  discount_amount: z.number().exactOptional(),
  model: z.string().exactOptional(),
  name: z.string().exactOptional(),
  options: z.array(OrderItemOptionSchema).exactOptional(),
  order_product_id: z.string().exactOptional(),
  parent_order_product_id: z.string().exactOptional(),
  price: z.number().exactOptional(),
  price_inc_tax: z.number().exactOptional(),
  product_id: z.string().exactOptional(),
  quantity: z.number().exactOptional(),
  tax_percent: z.number().exactOptional(),
  tax_value: z.number().exactOptional(),
  tax_value_after_discount: z.number().exactOptional(),
  total_price: z.number().exactOptional(),
  variant_id: z.string().exactOptional(),
  weight: z.number().exactOptional(),
  weight_unit: z.string().exactOptional(),
})

export type OrderItem = z.infer<typeof OrderItemSchema>

export const OrderTotalsSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  discount: z.number().exactOptional(),
  shipping: z.number().exactOptional(),
  subtotal: z.number().exactOptional(),
  tax: z.number().exactOptional(),
  total: z.number().exactOptional(),
})

export type OrderTotals = z.infer<typeof OrderTotalsSchema>

export const OrderAbandonedSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  basket_id: z.string().exactOptional(),
  basket_url: z.string().exactOptional(),
  created_at: A2CDateTimeSchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  customer: BaseCustomerSchema.exactOptional(),
  id: z.string().exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
  order_products: z.array(OrderItemSchema).exactOptional(),
  totals: OrderTotalsSchema.exactOptional(),
})

export type OrderAbandoned = z.infer<typeof OrderAbandonedSchema>

export const ResponseOrderAbandonedListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  order: z.array(OrderAbandonedSchema).exactOptional(),
})

export type ResponseOrderAbandonedListResult = z.infer<
  typeof ResponseOrderAbandonedListResultSchema
>

export const ModelResponseOrderAbandonedListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseOrderAbandonedListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseOrderAbandonedList = z.infer<typeof ModelResponseOrderAbandonedListSchema>

export const OrderTotalsNewDiscountSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  type: z.string().exactOptional(),
  value: z.number().exactOptional(),
})

export type OrderTotalsNewDiscount = z.infer<typeof OrderTotalsNewDiscountSchema>

export const OrderPaymentMethodSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
})

export type OrderPaymentMethod = z.infer<typeof OrderPaymentMethodSchema>

export const OrderStatusRefundItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  order_product_id: z.string().exactOptional(),
  product_id: z.string().exactOptional(),
  qty: z.number().exactOptional(),
  refund: z.number().exactOptional(),
  variant_id: z.string().exactOptional(),
})

export type OrderStatusRefundItem = z.infer<typeof OrderStatusRefundItemSchema>

export const OrderRefundSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  comment: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  fee: z.number().exactOptional(),
  id: z.string().exactOptional(),
  items: z.array(OrderStatusRefundItemSchema).exactOptional(),
  modified_time: A2CDateTimeSchema.exactOptional(),
  shipping: z.number().exactOptional(),
  tax: z.number().exactOptional(),
  total: z.number().exactOptional(),
})

export type OrderRefund = z.infer<typeof OrderRefundSchema>

export const OrderStatusHistoryItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  comment: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  modified_time: A2CDateTimeSchema.exactOptional(),
  name: z.string().exactOptional(),
  notify: z.boolean().exactOptional(),
})

export type OrderStatusHistoryItem = z.infer<typeof OrderStatusHistoryItemSchema>

export const OrderStatusRefundSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  comment: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  fee: z.number().exactOptional(),
  refunded_items: z.array(OrderStatusRefundItemSchema).exactOptional(),
  shipping: z.number().exactOptional(),
  tax: z.number().exactOptional(),
  time: A2CDateTimeSchema.exactOptional(),
  total_refunded: z.number().exactOptional(),
})

export type OrderStatusRefund = z.infer<typeof OrderStatusRefundSchema>

export const OrderStatusSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  history: z.array(OrderStatusHistoryItemSchema).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  refund_info: OrderStatusRefundSchema.exactOptional(),
})

export type OrderStatus = z.infer<typeof OrderStatusSchema>

export const OrderTotalSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  shipping_ex_tax: z.number().exactOptional(),
  subtotal_ex_tax: z.number().exactOptional(),
  total: z.number().exactOptional(),
  total_discount: z.number().exactOptional(),
  total_paid: z.number().exactOptional(),
  total_tax: z.number().exactOptional(),
  wrapping_ex_tax: z.number().exactOptional(),
})

export type OrderTotal = z.infer<typeof OrderTotalSchema>

export const OrderSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  basket_id: z.string().exactOptional(),
  billing_address: CustomerAddressSchema.exactOptional(),
  bundles: z.array(OrderItemSchema).exactOptional(),
  channel_id: z.string().exactOptional(),
  comment: z.string().exactOptional(),
  create_at: A2CDateTimeSchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  customer: BaseCustomerSchema.exactOptional(),
  discounts: z.array(OrderTotalsNewDiscountSchema).exactOptional(),
  finished_time: A2CDateTimeSchema.exactOptional(),
  gift_message: z.string().exactOptional(),
  id: z.string().exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
  order_details_url: z.string().exactOptional(),
  order_id: z.string().exactOptional(),
  order_products: z.array(OrderItemSchema).exactOptional(),
  payment_method: OrderPaymentMethodSchema.exactOptional(),
  refunds: z.array(OrderRefundSchema).exactOptional(),
  shipping_address: CustomerAddressSchema.exactOptional(),
  shipping_method: OrderShippingMethodSchema.exactOptional(),
  shipping_methods: z.array(OrderShippingMethodSchema).exactOptional(),
  status: OrderStatusSchema.exactOptional(),
  store_id: z.string().exactOptional(),
  total: OrderTotalSchema.exactOptional(),
  totals: OrderTotalsSchema.exactOptional(),
  warehouses_ids: z.array(z.string()).exactOptional(),
})

export type Order = z.infer<typeof OrderSchema>

export const ResponseOrderListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  order: z.array(OrderSchema).exactOptional(),
  orders_count: z.int().exactOptional(),
})

export type ResponseOrderListResult = z.infer<typeof ResponseOrderListResultSchema>

export const ModelResponseOrderListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseOrderListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseOrderList = z.infer<typeof ModelResponseOrderListSchema>

export const OrderPreestimateShippingSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  carrier_code: z.string().exactOptional(),
  carrier_name: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  delivery_time: z.string().exactOptional(),
  description: z.string().exactOptional(),
  method_code: z.string().exactOptional(),
  method_name: z.string().exactOptional(),
  price: z.number().exactOptional(),
  price_inc_tax: z.number().exactOptional(),
})

export type OrderPreestimateShipping = z.infer<typeof OrderPreestimateShippingSchema>

export const ResponseOrderPreestimateShippingListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  preestimate_shippings: z.array(OrderPreestimateShippingSchema).exactOptional(),
  preestimate_shippings_count: z.int().exactOptional(),
})

export type ResponseOrderPreestimateShippingListResult = z.infer<
  typeof ResponseOrderPreestimateShippingListResultSchema
>

export const ModelResponseOrderPreestimateShippingListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseOrderPreestimateShippingListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseOrderPreestimateShippingList = z.infer<
  typeof ModelResponseOrderPreestimateShippingListSchema
>

export const ShipmentItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  model: z.string().exactOptional(),
  name: z.string().exactOptional(),
  order_product_id: z.string().exactOptional(),
  price: z.number().exactOptional(),
  product_id: z.string().exactOptional(),
  quantity: z.number().exactOptional(),
  variant_id: z.string().exactOptional(),
})

export type ShipmentItem = z.infer<typeof ShipmentItemSchema>

export const ShipmentTrackingNumberSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  carrier_id: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  tracking_number: z.string().exactOptional(),
})

export type ShipmentTrackingNumber = z.infer<typeof ShipmentTrackingNumberSchema>

export const ShipmentSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  created_at: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  is_shipped: z.boolean().exactOptional(),
  items: z.array(ShipmentItemSchema).exactOptional(),
  modified_time: A2CDateTimeSchema.exactOptional(),
  order_id: z.string().exactOptional(),
  shipment_provider: z.string().exactOptional(),
  tracking_numbers: z.array(ShipmentTrackingNumberSchema).exactOptional(),
  warehouse_id: z.string().exactOptional(),
})

export type Shipment = z.infer<typeof ShipmentSchema>

export const ResponseOrderShipmentListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  shipment: z.array(ShipmentSchema).exactOptional(),
  shipment_count: z.int().exactOptional(),
})

export type ResponseOrderShipmentListResult = z.infer<typeof ResponseOrderShipmentListResultSchema>

export const ModelResponseOrderShipmentListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseOrderShipmentListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseOrderShipmentList = z.infer<typeof ModelResponseOrderShipmentListSchema>

export const OrderTransactionSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  amount: z.number().exactOptional(),
  avs_message: z.string().exactOptional(),
  avs_postal_resp_code: z.string().exactOptional(),
  avs_street_resp_code: z.string().exactOptional(),
  card_bin: z.string().exactOptional(),
  card_brand: z.string().exactOptional(),
  card_last_four: z.string().exactOptional(),
  created_time: A2CDateTimeSchema.exactOptional(),
  currency: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  cvv_code: z.string().exactOptional(),
  cvv_message: z.string().exactOptional(),
  description: z.string().exactOptional(),
  gateway: z.string().exactOptional(),
  id: z.string().exactOptional(),
  is_test_mode: z.boolean().exactOptional(),
  order_id: z.string().exactOptional(),
  parent_id: z.string().exactOptional(),
  reference_number: z.string().exactOptional(),
  settlement_amount: z.number().exactOptional(),
  settlement_created_time: A2CDateTimeSchema.exactOptional(),
  settlement_currency: z.string().exactOptional(),
  status: z.string().exactOptional(),
  transaction_id: z.string().exactOptional(),
})

export type OrderTransaction = z.infer<typeof OrderTransactionSchema>

export const ResponseOrderTransactionListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  transactions: z.array(OrderTransactionSchema).exactOptional(),
  transactions_count: z.int().exactOptional(),
})

export type ResponseOrderTransactionListResult = z.infer<
  typeof ResponseOrderTransactionListResultSchema
>

export const ModelResponseOrderTransactionListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseOrderTransactionListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseOrderTransactionList = z.infer<
  typeof ModelResponseOrderTransactionListSchema
>

export const ProductAttributeSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  attribute_group_id: z.string().exactOptional(),
  attribute_id: z.string().exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  lang_id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  position: z.int().exactOptional(),
  product_id: z.string().exactOptional(),
  required: z.boolean().exactOptional(),
  store_id: z.string().exactOptional(),
  type: z.string().exactOptional(),
  value: z.string().exactOptional(),
  variant_id: z.string().exactOptional(),
  visible: z.boolean().exactOptional(),
})

export type ProductAttribute = z.infer<typeof ProductAttributeSchema>

export const ResponseProductAttributeListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  attribute: z.array(ProductAttributeSchema).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
})

export type ResponseProductAttributeListResult = z.infer<
  typeof ResponseProductAttributeListResultSchema
>

export const ModelResponseProductAttributeListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseProductAttributeListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseProductAttributeList = z.infer<
  typeof ModelResponseProductAttributeListSchema
>

export const ResponseProductChildItemListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  children: z.array(ChildSchema).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  total_count: z.int().exactOptional(),
})

export type ResponseProductChildItemListResult = z.infer<
  typeof ResponseProductChildItemListResultSchema
>

export const ModelResponseProductChildItemListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseProductChildItemListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseProductChildItemList = z.infer<
  typeof ModelResponseProductChildItemListSchema
>

export const ProductGroupItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  child_item_id: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  default_qty_in_pack: z.string().exactOptional(),
  is_qty_in_pack_fixed: z.boolean().exactOptional(),
  product_id: z.string().exactOptional(),
})

export type ProductGroupItem = z.infer<typeof ProductGroupItemSchema>

export const ProductGroupPriceSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  expire_time: z.string().exactOptional(),
  group_id: z.string().exactOptional(),
  id: z.string().exactOptional(),
  price: z.number().exactOptional(),
  quantity: z.number().exactOptional(),
  start_time: z.string().exactOptional(),
  store_id: z.string().exactOptional(),
})

export type ProductGroupPrice = z.infer<typeof ProductGroupPriceSchema>

export const ProductOptionItemSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  price: z.string().exactOptional(),
  product_option_item_id: z.string().exactOptional(),
  quantity: z.int().exactOptional(),
  sku: z.string().exactOptional(),
  sort_order: z.int().exactOptional(),
  type_price: z.string().exactOptional(),
  weight: z.string().exactOptional(),
})

export type ProductOptionItem = z.infer<typeof ProductOptionItemSchema>

export const ProductOptionSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  available: z.boolean().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  option_items: z.array(ProductOptionItemSchema).exactOptional(),
  product_option_id: z.string().exactOptional(),
  required: z.boolean().exactOptional(),
  sort_order: z.int().exactOptional(),
  type: z.string().exactOptional(),
  used_in_combination: z.boolean().exactOptional(),
})

export type ProductOption = z.infer<typeof ProductOptionSchema>

export const SpecialPriceSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  created_at: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  expired_at: A2CDateTimeSchema.exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
  value: z.number().exactOptional(),
})

export type SpecialPrice = z.infer<typeof SpecialPriceSchema>

export const ProductTierPriceSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  price: z.number().exactOptional(),
  qty: z.number().exactOptional(),
})

export type ProductTierPrice = z.infer<typeof ProductTierPriceSchema>

export const ProductSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  advanced_price: z.array(ProductAdvancedPriceSchema).exactOptional(),
  avail_sale: z.boolean().exactOptional(),
  avail_view: z.boolean().exactOptional(),
  backorders: z.string().exactOptional(),
  categories_ids: z.array(z.string()).exactOptional(),
  cost_price: z.number().exactOptional(),
  create_at: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  description: z.string().exactOptional(),
  dimensions_unit: z.string().exactOptional(),
  group_items: z.array(ProductGroupItemSchema).exactOptional(),
  group_price: z.array(ProductGroupPriceSchema).exactOptional(),
  height: z.number().exactOptional(),
  id: z.string().exactOptional(),
  images: z.array(ImageSchema).exactOptional(),
  inventory: z.array(ProductInventorySchema).exactOptional(),
  is_downloadable: z.boolean().exactOptional(),
  is_stock_managed: z.boolean().exactOptional(),
  is_virtual: z.boolean().exactOptional(),
  length: z.number().exactOptional(),
  manage_stock: z.string().exactOptional(),
  meta_description: z.string().exactOptional(),
  meta_keywords: z.string().exactOptional(),
  meta_title: z.string().exactOptional(),
  modified_at: A2CDateTimeSchema.exactOptional(),
  name: z.string().exactOptional(),
  price: z.number().exactOptional(),
  product_options: z.array(ProductOptionSchema).exactOptional(),
  quantity: z.number().exactOptional(),
  related_products_ids: z.array(z.string()).exactOptional(),
  seo_url: z.string().exactOptional(),
  short_description: z.string().exactOptional(),
  sort_order: z.int().exactOptional(),
  special_price: SpecialPriceSchema.exactOptional(),
  stores_ids: z.array(z.string()).exactOptional(),
  tax_class_id: z.string().exactOptional(),
  tier_price: z.array(ProductTierPriceSchema).exactOptional(),
  type: z.string().exactOptional(),
  u_brand: z.string().exactOptional(),
  u_brand_id: z.string().exactOptional(),
  u_model: z.string().exactOptional(),
  u_mpn: z.string().exactOptional(),
  u_sku: z.string().exactOptional(),
  u_upc: z.string().exactOptional(),
  url: z.string().exactOptional(),
  weight: z.number().exactOptional(),
  weight_unit: z.string().exactOptional(),
  width: z.number().exactOptional(),
})

export type Product = z.infer<typeof ProductSchema>

export const ResponseProductListResultSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  product: z.array(ProductSchema).exactOptional(),
  products_count: z.int().exactOptional(),
})

export type ResponseProductListResult = z.infer<typeof ResponseProductListResultSchema>

export const ModelResponseProductListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  result: ResponseProductListResultSchema.exactOptional(),
  return_code: z.int().exactOptional(),
  return_message: z.string().exactOptional(),
})

export type ModelResponseProductList = z.infer<typeof ModelResponseProductListSchema>

export const OrderAddSchema = z.object({
  admin_comment: z
    .string()
    .meta({ description: "Specifies admin's order comment" })
    .exactOptional(),
  admin_private_comment: z
    .string()
    .meta({ description: "Specifies private admin's order comment" })
    .exactOptional(),
  bill_address_1: z.string().meta({ description: 'Specifies first billing address' }),
  bill_address_2: z
    .string()
    .meta({ description: 'Specifies second billing address' })
    .exactOptional(),
  bill_city: z.string().meta({ description: 'Specifies billing city' }),
  bill_company: z.string().meta({ description: 'Specifies billing company' }).exactOptional(),
  bill_country: z.string().meta({ description: 'Specifies billing country code' }),
  bill_fax: z.string().meta({ description: 'Specifies billing fax' }).exactOptional(),
  bill_first_name: z.string().meta({ description: 'Specifies billing first name' }),
  bill_last_name: z.string().meta({ description: 'Specifies billing last name' }),
  bill_phone: z.string().meta({ description: 'Specifies billing phone' }).exactOptional(),
  bill_postcode: z.string().meta({ description: 'Specifies billing postcode' }),
  bill_state: z.string().meta({ description: 'Specifies billing state code' }),
  channel_id: z.string().meta({ description: 'Channel ID' }).exactOptional(),
  clear_cache: z
    .boolean()
    .default(true)
    .meta({ description: 'Is cache clear required' })
    .exactOptional(),
  comment: z.string().meta({ description: 'Specifies order comment' }).exactOptional(),
  coupon_discount: z
    .number()
    .meta({ description: "Specifies order's coupon discount" })
    .exactOptional(),
  coupons: z
    .array(z.string())
    .min(1)
    .meta({ description: 'Coupons that will be applied to order' })
    .exactOptional(),
  create_invoice: z
    .boolean()
    .default(false)
    .meta({
      description: 'Defines whether the invoice is created automatically along with the order',
    })
    .exactOptional(),
  currency: z.string().meta({ description: 'Currency code of order' }).exactOptional(),
  customer_birthday: z
    .string()
    .meta({ description: 'Specifies customer’s birthday' })
    .exactOptional(),
  customer_email: z
    .string()
    .meta({
      description: 'Defines the customer specified by email for whom order has to be created',
    }),
  customer_fax: z.string().meta({ description: 'Specifies customer’s fax' }).exactOptional(),
  customer_first_name: z
    .string()
    .meta({ description: "Specifies customer's first name" })
    .exactOptional(),
  customer_last_name: z
    .string()
    .meta({ description: 'Specifies customer’s last name' })
    .exactOptional(),
  customer_phone: z.string().meta({ description: 'Specifies customer’s phone' }).exactOptional(),
  date: z
    .string()
    .meta({ description: 'Specifies an order creation date in format Y-m-d H:i:s' })
    .exactOptional(),
  date_finished: z
    .string()
    .meta({ description: "Specifies order's  finished date" })
    .exactOptional(),
  date_modified: z
    .string()
    .meta({ description: "Specifies order's  modification date" })
    .exactOptional(),
  discount: z.number().meta({ description: "Specifies order's discount" }).exactOptional(),
  external_source: z
    .string()
    .meta({ description: 'Identifying the system used to generate the order' })
    .exactOptional(),
  financial_status: z
    .string()
    .meta({ description: 'Create order with financial status' })
    .exactOptional(),
  fulfillment_status: z
    .string()
    .meta({ description: 'Create order with fulfillment status' })
    .exactOptional(),
  gift_certificate_discount: z
    .number()
    .meta({ description: 'Discounts for order with gift certificates' })
    .exactOptional(),
  id: z.string().meta({ description: "Defines order's id" }).exactOptional(),
  inventory_behaviour: z
    .string()
    .default('bypass')
    .meta({
      description:
        'The behaviour to use when updating inventory.<hr><div style="font-style:normal">Values description:<div style="margin-left: 2%; padding-top: 2%"><div style="font-size:85%"><b>bypass</b> = Do not claim inventory </br></br><b>decrement_ignoring_policy</b> = Ignore the product\'s </br> inventory policy and claim amounts</br></br><b>decrement_obeying_policy</b> =  Obey the product\'s </br> inventory policy.</br></br></div></div></div>',
    })
    .exactOptional(),
  note_attributes: z
    .array(z.object({ name: z.string().exactOptional(), value: z.string().exactOptional() }))
    .meta({ description: 'Defines note attributes' })
    .exactOptional(),
  order_id: z
    .string()
    .meta({ description: 'Defines the order id if it is supported by the cart' })
    .exactOptional(),
  order_item: z.array(
    z.object({
      order_item_allow_refund_items_separately: z
        .boolean()
        .meta({
          description:
            'Indicates whether subitems of the grouped/bundle product can be refunded separately',
        })
        .exactOptional(),
      order_item_allow_ship_items_separately: z
        .boolean()
        .meta({
          description:
            'Indicates whether subitems of the grouped/bundle product can be shipped separately',
        })
        .exactOptional(),
      order_item_id: z.string().meta({ description: 'Defines orders specified by order item id' }),
      order_item_model: z
        .string()
        .meta({ description: 'Defines orders specified by order item model' })
        .exactOptional(),
      order_item_name: z
        .string()
        .meta({ description: 'Defines orders specified by order item name' }),
      order_item_option: z
        .array(
          z.object({
            order_item_option_name: z
              .string()
              .meta({
                description:
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
              })
              .exactOptional(),
            order_item_option_price: z
              .number()
              .meta({
                description:
                  'Ordered product option price Where x is order item ID, y - order item option ID',
              })
              .exactOptional(),
            order_item_option_value: z
              .string()
              .meta({
                description:
                  'Ordered product option value Where x is order item ID, y - order item option ID',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      order_item_parent: z
        .int()
        .meta({ description: 'Index of the parent grouped/bundle product' })
        .exactOptional(),
      order_item_parent_option_name: z
        .string()
        .meta({ description: 'Option name of the parent grouped/bundle product' })
        .exactOptional(),
      order_item_price: z
        .number()
        .meta({ description: 'Defines orders specified by order item price' }),
      order_item_price_includes_tax: z
        .boolean()
        .default(false)
        .meta({ description: 'Defines if item price includes tax' })
        .exactOptional(),
      order_item_property: z
        .array(
          z.object({
            order_item_property_name: z
              .string()
              .meta({
                description:
                  'Ordered product property name. Where x is order item ID, y is order item property ID',
              })
              .exactOptional(),
            order_item_property_value: z
              .string()
              .meta({
                description:
                  'Ordered product property value. Where x is order item ID, y - order item property ID',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      order_item_quantity: z
        .int()
        .meta({ description: 'Defines orders specified by order item quantity' }),
      order_item_tax: z
        .number()
        .default(0)
        .meta({ description: 'Percentage of tax for product order' })
        .exactOptional(),
      order_item_variant_id: z
        .string()
        .meta({ description: 'Ordered product variant. Where x is order item ID' })
        .exactOptional(),
      order_item_weight: z
        .number()
        .meta({ description: 'Defines orders specified by order item weight' })
        .exactOptional(),
    }),
  ),
  order_payment_method: z
    .string()
    .meta({
      description:
        "Defines order payment method.<br/>Setting order_payment_method on Shopify will also change financial_status field value to 'paid'",
    })
    .exactOptional(),
  order_shipping_method: z
    .string()
    .meta({ description: 'Defines order shipping method' })
    .exactOptional(),
  order_status: z.string().meta({ description: 'Defines order status.' }),
  prices_inc_tax: z
    .boolean()
    .default(false)
    .meta({ description: 'Indicates whether prices and subtotal includes tax.' })
    .exactOptional(),
  send_admin_notifications: z
    .boolean()
    .default(false)
    .meta({ description: 'Notify admin when new order was created.' })
    .exactOptional(),
  send_notifications: z
    .boolean()
    .default(false)
    .meta({ description: 'Send notifications to customer after order was created' })
    .exactOptional(),
  shipp_address_1: z
    .string()
    .meta({ description: 'Specifies first shipping address' })
    .exactOptional(),
  shipp_address_2: z
    .string()
    .meta({ description: 'Specifies second address line of a shipping street address' })
    .exactOptional(),
  shipp_city: z.string().meta({ description: 'Specifies shipping city' }).exactOptional(),
  shipp_company: z.string().meta({ description: 'Specifies shipping company' }).exactOptional(),
  shipp_country: z
    .string()
    .meta({ description: 'Specifies shipping country code' })
    .exactOptional(),
  shipp_fax: z.string().meta({ description: 'Specifies shipping fax' }).exactOptional(),
  shipp_first_name: z
    .string()
    .meta({ description: 'Specifies shipping first name' })
    .exactOptional(),
  shipp_last_name: z.string().meta({ description: 'Specifies shipping last name' }).exactOptional(),
  shipp_phone: z.string().meta({ description: 'Specifies shipping phone' }).exactOptional(),
  shipp_postcode: z.string().meta({ description: 'Specifies shipping postcode' }).exactOptional(),
  shipp_state: z.string().meta({ description: 'Specifies shipping state code' }).exactOptional(),
  shipping_price: z
    .number()
    .default(0)
    .meta({ description: "Specifies order's shipping price" })
    .exactOptional(),
  shipping_tax: z
    .number()
    .meta({ description: "Specifies order's shipping price tax" })
    .exactOptional(),
  store_id: z
    .string()
    .meta({ description: 'Defines store id where the order should be assigned' })
    .exactOptional(),
  subtotal_price: z
    .number()
    .meta({
      description:
        'Total price of all ordered products multiplied by their number, excluding tax, shipping price and discounts',
    })
    .exactOptional(),
  tags: z.string().meta({ description: 'Order tags' }).exactOptional(),
  tax_price: z
    .number()
    .default(0)
    .meta({ description: 'The value of tax cost for order' })
    .exactOptional(),
  total_paid: z
    .number()
    .meta({ description: 'Defines total paid amount for the order' })
    .exactOptional(),
  total_price: z.number().meta({ description: "Defines order's total price" }).exactOptional(),
  total_weight: z
    .int()
    .meta({ description: 'Defines the sum of all line item weights in grams for the order' })
    .exactOptional(),
  transaction_id: z.string().meta({ description: 'Payment transaction id' }).exactOptional(),
})

export type OrderAdd = z.infer<typeof OrderAddSchema>

export const OrderPreestimateShippingListSchema = z.object({
  customer_email: z
    .string()
    .meta({ description: 'Retrieves orders specified by customer email' })
    .exactOptional(),
  customer_id: z
    .string()
    .meta({ description: 'Retrieves orders specified by customer id' })
    .exactOptional(),
  exclude: z
    .string()
    .meta({
      description:
        'Set this parameter in order to choose which entity fields you want to ignore. Works only if parameter `params` equal force_all',
    })
    .exactOptional(),
  order_item: z.array(
    z.object({
      order_item_id: z.string().meta({ description: 'Defines orders specified by order item id' }),
      order_item_model: z
        .string()
        .meta({ description: 'Defines orders specified by order item model' })
        .exactOptional(),
      order_item_option: z
        .array(
          z.object({
            order_item_option_id: z
              .string()
              .meta({
                description:
                  'Product Option ID. Where x is order item ID, y is order item option ID',
              })
              .exactOptional(),
            order_item_option_name: z
              .string()
              .meta({
                description:
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
              })
              .exactOptional(),
            order_item_option_used_in_combinations: z
              .boolean()
              .meta({
                description:
                  'Product option used in combinations flag, where x is order item ID, y - order item option ID',
              })
              .exactOptional(),
            order_item_option_value: z
              .string()
              .meta({
                description:
                  'Ordered product option value Where x is order item ID, y - order item option ID',
              })
              .exactOptional(),
            order_item_option_value_id: z
              .string()
              .meta({
                description:
                  'Product option value ID, where x is order item ID, y - order item option ID',
              })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      order_item_quantity: z
        .int()
        .meta({ description: 'Defines orders specified by order item quantity' }),
      order_item_variant_id: z
        .string()
        .meta({ description: 'Ordered product variant. Where x is order item ID' })
        .exactOptional(),
      order_item_weight: z
        .number()
        .meta({ description: 'Defines orders specified by order item weight' })
        .exactOptional(),
    }),
  ),
  params: z
    .string()
    .default('force_all')
    .meta({
      description: 'Set this parameter in order to choose which entity fields you want to retrieve',
    })
    .exactOptional(),
  shipp_address_1: z
    .string()
    .meta({ description: 'Specifies first shipping address' })
    .exactOptional(),
  shipp_city: z.string().meta({ description: 'Specifies shipping city' }).exactOptional(),
  shipp_country: z.string().meta({ description: 'Specifies shipping country code' }),
  shipp_postcode: z.string().meta({ description: 'Specifies shipping postcode' }).exactOptional(),
  shipp_state: z.string().meta({ description: 'Specifies shipping state code' }).exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  warehouse_id: z
    .string()
    .meta({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    })
    .exactOptional(),
})

export type OrderPreestimateShippingList = z.infer<typeof OrderPreestimateShippingListSchema>

export const OrderRefundAddSchema = z.object({
  date: z
    .string()
    .meta({ description: 'Specifies an order creation date in format Y-m-d H:i:s' })
    .exactOptional(),
  fee_price: z.number().meta({ description: "Specifies refund's fee price" }).exactOptional(),
  is_online: z
    .boolean()
    .default(false)
    .meta({ description: 'Indicates whether refund type is online' })
    .exactOptional(),
  item_restock: z
    .boolean()
    .default(false)
    .meta({
      description: 'Boolean, whether or not to add the line items back to the store inventory.',
    })
    .exactOptional(),
  items: z
    .array(
      z.object({
        order_product_id: z.string().exactOptional(),
        price: z.number().exactOptional(),
        quantity: z.int().exactOptional(),
      }),
    )
    .meta({ description: 'Defines items in the order that will be refunded' })
    .exactOptional(),
  message: z
    .string()
    .meta({ description: 'Refund reason, or some else message which assigned to refund.' })
    .exactOptional(),
  order_id: z
    .string()
    .meta({ description: 'Defines the order for which the refund will be created.' })
    .exactOptional(),
  send_notifications: z
    .boolean()
    .default(false)
    .meta({ description: 'Send notifications to customer after refund was created' })
    .exactOptional(),
  shipping_price: z
    .number()
    .meta({ description: 'Defines refund shipping amount.' })
    .exactOptional(),
  total_price: z.number().meta({ description: 'Defines order refund amount.' }).exactOptional(),
})

export type OrderRefundAdd = z.infer<typeof OrderRefundAddSchema>

export const OrderShipmentAddSchema = z.object({
  adjust_stock: z
    .boolean()
    .default(false)
    .meta({ description: 'This parameter is used for adjust stock.' })
    .exactOptional(),
  enable_cache: z
    .boolean()
    .default(false)
    .meta({
      description:
        "If the value is 'true' and order exist in our cache, we will use order.info from cache to prepare shipment items.",
    })
    .exactOptional(),
  is_shipped: z
    .boolean()
    .default(true)
    .meta({ description: "Defines shipment's status" })
    .exactOptional(),
  items: z
    .array(
      z.object({
        order_product_id: z.string().exactOptional(),
        quantity: z.number().exactOptional(),
      }),
    )
    .meta({ description: 'Defines items in the order that will be shipped' })
    .exactOptional(),
  order_id: z
    .string()
    .meta({ description: 'Defines the order for which the shipment will be created' })
    .exactOptional(),
  send_notifications: z
    .boolean()
    .default(false)
    .meta({ description: 'Send notifications to customer after shipment was created' })
    .exactOptional(),
  shipment_provider: z
    .string()
    .meta({ description: 'Defines company name that provide tracking of shipment' })
    .exactOptional(),
  shipping_method: z.string().meta({ description: 'Define shipping method' }).exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  tracking_link: z.string().meta({ description: 'Defines custom tracking link' }).exactOptional(),
  tracking_numbers: z
    .array(
      z.object({
        carrier_id: z.string().exactOptional(),
        tracking_number: z.string().exactOptional(),
      }),
    )
    .meta({
      description:
        'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
    })
    .exactOptional(),
  warehouse_id: z
    .string()
    .meta({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    })
    .exactOptional(),
})

export type OrderShipmentAdd = z.infer<typeof OrderShipmentAddSchema>

export const OrderShipmentTrackingAddSchema = z.object({
  carrier_id: z.string().meta({ description: 'Defines tracking carrier id' }).exactOptional(),
  order_id: z.string().meta({ description: 'Defines the order id' }).exactOptional(),
  send_notifications: z
    .boolean()
    .default(false)
    .meta({ description: 'Send notifications to customer after tracking was created' })
    .exactOptional(),
  shipment_id: z.string().meta({ description: 'Shipment id indicates the number of delivery' }),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  tracking_link: z.string().meta({ description: 'Defines custom tracking link' }).exactOptional(),
  tracking_number: z.string().meta({ description: 'Defines tracking number' }),
  tracking_provider: z
    .string()
    .meta({ description: 'Defines name of the company which provides shipment tracking' })
    .exactOptional(),
})

export type OrderShipmentTrackingAdd = z.infer<typeof OrderShipmentTrackingAddSchema>

export const OrderShipmentUpdateSchema = z.object({
  is_shipped: z
    .boolean()
    .default(true)
    .meta({ description: "Defines shipment's status" })
    .exactOptional(),
  order_id: z
    .string()
    .meta({ description: 'Defines the order that will be updated' })
    .exactOptional(),
  replace: z
    .boolean()
    .default(true)
    .meta({ description: 'Allows rewrite tracking numbers' })
    .exactOptional(),
  shipment_id: z.string().meta({ description: 'Shipment id indicates the number of delivery' }),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  tracking_link: z.string().meta({ description: 'Defines custom tracking link' }).exactOptional(),
  tracking_numbers: z
    .array(
      z.object({
        carrier_id: z.string().exactOptional(),
        tracking_number: z.string().exactOptional(),
      }),
    )
    .meta({
      description:
        'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
    })
    .exactOptional(),
})

export type OrderShipmentUpdate = z.infer<typeof OrderShipmentUpdateSchema>

export const PluginSchema = z.object({
  active: z.boolean().exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  name: z.string().exactOptional(),
})

export type Plugin = z.infer<typeof PluginSchema>

export const PluginListSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  all_plugins: z.int().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  plugins: z.array(PluginSchema).exactOptional(),
})

export type PluginList = z.infer<typeof PluginListSchema>

export const ProductAddSchema = z.object({
  attribute_name: z
    .string()
    .meta({ description: 'Defines product’s attribute name separated with a comma in Magento' })
    .exactOptional(),
  attribute_set_name: z
    .string()
    .default('Default')
    .meta({ description: 'Defines product’s attribute set name in Magento' })
    .exactOptional(),
  avail_from: z
    .string()
    .meta({
      description:
        'Allows to schedule a time in the future that the item becomes available. The value should be greater than the current date and time.',
    })
    .exactOptional(),
  available_for_sale: z
    .boolean()
    .default(true)
    .meta({ description: 'Specifies the set of visible/invisible products for sale' })
    .exactOptional(),
  available_for_view: z
    .boolean()
    .default(true)
    .meta({ description: 'Specifies the set of visible/invisible products for users' })
    .exactOptional(),
  backorder_status: z.string().meta({ description: 'Set backorder status' }).exactOptional(),
  barcode: z
    .string()
    .meta({
      description: 'A barcode is a unique code composed of numbers used as a product identifier.',
    })
    .exactOptional(),
  best_offer: z
    .array(z.string())
    .meta({
      description:
        'The price at which Best Offers are automatically accepted.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">best_offer[<b>minimum_offer_price</b>] = decimal</br>best_offer[<b>auto_accept_price</b>] = decimal</br></code></div></div>',
    })
    .exactOptional(),
  brand_name: z
    .string()
    .meta({ description: 'Retrieves brands specified by brand name' })
    .exactOptional(),
  categories_ids: z
    .string()
    .meta({ description: 'Defines product add that is specified by comma-separated categories id' })
    .exactOptional(),
  category_id: z
    .string()
    .meta({ description: 'Defines product add that is specified by category id' })
    .exactOptional(),
  clear_cache: z
    .boolean()
    .default(true)
    .meta({ description: 'Is cache clear required' })
    .exactOptional(),
  condition: z
    .string()
    .meta({ description: 'The human-readable label for the condition (e.g., "New").' })
    .exactOptional(),
  cost_price: z.number().meta({ description: "Defines new product's cost price" }).exactOptional(),
  country_of_origin: z
    .string()
    .meta({ description: 'The country where the inventory item was made' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'Defines the date of entity creation' })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: "Defines product's description that has to be added" }),
  downloadable: z
    .boolean()
    .default(false)
    .meta({ description: 'Defines whether the product is downloadable' })
    .exactOptional(),
  ean: z
    .string()
    .meta({
      description:
        'European Article Number. An EAN is a unique 8 or 13-digit identifier that many industries (such as book publishers) use to identify products.',
    })
    .exactOptional(),
  files: z
    .array(z.object({ name: z.string(), url: z.string() }))
    .meta({ description: 'File Url' })
    .exactOptional(),
  group_prices: z
    .array(z.object({ group_id: z.string().exactOptional(), price: z.number().exactOptional() }))
    .meta({ description: "Defines product's group prices" })
    .exactOptional(),
  gtin: z
    .string()
    .meta({ description: 'Global Trade Item Number. An GTIN is an identifier for trade items.' })
    .exactOptional(),
  harmonized_system_code: z
    .string()
    .meta({
      description:
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
    })
    .exactOptional(),
  height: z.number().meta({ description: "Defines product's height" }).exactOptional(),
  image_name: z.string().meta({ description: "Defines image's name" }).exactOptional(),
  image_url: z.string().meta({ description: 'Image Url' }).exactOptional(),
  isbn: z
    .string()
    .meta({
      description: 'International Standard Book Number. An ISBN is a unique identifier for books.',
    })
    .exactOptional(),
  lang_id: z.string().meta({ description: 'Language id' }).exactOptional(),
  length: z.number().meta({ description: "Defines product's length" }).exactOptional(),
  listing_duration: z
    .string()
    .meta({
      description:
        'Describes the number of days the seller wants the listing to be active. Look at cart.info method response for allowed values.',
    })
    .exactOptional(),
  listing_type: z
    .string()
    .default('FixedPrice')
    .meta({ description: 'Indicates the selling format of the marketplace listing.' })
    .exactOptional(),
  manage_stock: z
    .boolean()
    .meta({ description: 'Defines inventory tracking for product' })
    .exactOptional(),
  manufacturer: z.string().meta({ description: "Defines product's manufacturer" }).exactOptional(),
  marketplace_item_properties: z
    .string()
    .default('false')
    .meta({ description: 'String containing the JSON representation of the supplied data' })
    .exactOptional(),
  meta_description: z
    .string()
    .meta({ description: 'Defines unique meta description of a entity' })
    .exactOptional(),
  meta_keywords: z
    .string()
    .meta({ description: 'Defines unique meta keywords for each entity' })
    .exactOptional(),
  meta_title: z
    .string()
    .meta({ description: 'Defines unique meta title for each entity' })
    .exactOptional(),
  model: z.string().meta({ description: "Defines product's model that has to be added" }),
  mpn: z
    .string()
    .meta({
      description:
        'Manufacturer Part Number. A MPN is an identifier of a particular part design or material used.',
    })
    .exactOptional(),
  name: z.string().meta({ description: "Defines product's name that has to be added" }),
  old_price: z.number().meta({ description: "Defines product's old price" }).exactOptional(),
  ordered_count: z
    .int()
    .default(0)
    .meta({ description: 'Defines how many times the product was ordered' })
    .exactOptional(),
  package_details: z
    .array(z.string())
    .meta({
      description:
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">package_details[<b>measure_unit</b>] = string</br> Allowed measure_unit values: [English or Metric] </br> Default: Metric</br>package_details[<b>weigh_unit</b>] = string</br> Allowed weigh_unit values: [kg, g, lbs, oz]</br>package_details[<b>package_depth</b>] = decimal</br>package_details[<b>package_length</b>] = decimal</br>package_details[<b>package_width</b>] = decimal</br>package_details[<b>weight_major</b>] = decimal</br>package_details[<b>weight_minor</b>] = decimal</br>package_details[<b>shipping_package</b>] = string</br> See cart.info method, param `eBay_shipping_package_details`</code></div></div>',
    })
    .exactOptional(),
  payment_methods: z
    .array(z.string())
    .meta({
      description:
        'Identifies the payment method (such as PayPal) that the seller will accept when the buyer pays for the item. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">payment_methods[0] = string</br>payment_methods[1] = string</br></code></div></div>',
    })
    .exactOptional(),
  paypal_email: z
    .string()
    .meta({
      description:
        'Valid PayPal email address for the PayPal account that the seller will use if they offer PayPal as a payment method for the listing.',
    })
    .exactOptional(),
  price: z.number().meta({ description: "Defines product's price that has to be added" }),
  product_class: z
    .string()
    .meta({ description: 'A categorization for the product' })
    .exactOptional(),
  quantity: z
    .number()
    .default(0)
    .meta({ description: "Defines product's quantity that has to be added" })
    .exactOptional(),
  return_accepted: z
    .boolean()
    .meta({ description: 'Indicates whether the seller allows the buyer to return the item.' })
    .exactOptional(),
  sales_tax: z
    .array(z.string())
    .meta({
      description:
        'Percent of an item\'s price to be charged as the sales tax for the order. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">sales_tax[<b>tax_percent</b>] = decimal (##.###)</br>sales_tax[<b>tax_state</b>] = string</br>sales_tax[<b>shipping_inc_in_tax</b>] = bool</br></code></div></div>',
    })
    .exactOptional(),
  search_keywords: z
    .string()
    .meta({ description: 'Defines unique search keywords' })
    .exactOptional(),
  seller_profiles: z
    .object({
      payment_profile_id: z.string().exactOptional(),
      return_profile_id: z.string().exactOptional(),
      shipping_profile_id: z.string().exactOptional(),
    })
    .meta({
      description:
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">seller_profiles[<b>shipping_profile_id</b>] = integer</br>seller_profiles[<b>payment_profile_id</b>] = integer</br>seller_profiles[<b>return_profile_id</b>] = integer</br></code></div></div>',
    })
    .exactOptional(),
  seo_url: z.string().meta({ description: 'Defines unique URL for SEO' }).exactOptional(),
  shipping_details: z
    .array(
      z.object({
        shipping_cost: z.number().exactOptional(),
        shipping_service: z.string().exactOptional(),
        shipping_type: z.string().exactOptional(),
      }),
    )
    .meta({
      description:
        'The shipping details, including flat and calculated shipping costs and shipping insurance costs. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">shipping_details[0][<b>shipping_type</b>] = string </br>shipping_details[0][<b>shipping_service</b>] = string</br>shipping_details[0][<b>shipping_cost</b>] = decimal</br>shipping_details[1][<b>shipping_type</b>] = string </br>shipping_details[1][<b>shipping_service</b>] = string</br>shipping_details[1][<b>shipping_cost</b>] = decimal</br></code></div></div>',
    })
    .exactOptional(),
  shipping_template_id: z
    .int()
    .default(0)
    .meta({
      description: 'The numeric ID of the shipping template associated with the products in Etsy.',
    })
    .exactOptional(),
  short_description: z.string().meta({ description: 'Defines short description' }).exactOptional(),
  sku: z
    .string()
    .meta({ description: "Defines product's sku that has to be added" })
    .exactOptional(),
  special_price: z
    .number()
    .meta({ description: "Defines product's model that has to be added" })
    .exactOptional(),
  specifics: z
    .array(z.string())
    .meta({
      description:
        'An array of Item Specific Name/Value pairs used by the seller to provide descriptive details of an item in a structured manner.\n        <hr>\n        <div style="font-style:normal">Param structure:\n          <div style="margin-left: 2%;">\n            <code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">\n              specifics[int][<b>name</b>] = string</br>\n              specifics[int][<b>value</b>] = string</br>\n            </code>\n          </div>\n        </div>',
    })
    .exactOptional(),
  sprice_create: z
    .string()
    .meta({ description: 'Defines the date of special price creation' })
    .exactOptional(),
  sprice_expire: z
    .string()
    .meta({ description: 'Defines the term of special price offer duration' })
    .exactOptional(),
  sprice_modified: z
    .string()
    .meta({ description: 'Defines the date of special price modification' })
    .exactOptional(),
  status: z.string().meta({ description: "Defines product's status" }).exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  stores_ids: z
    .string()
    .default('0')
    .meta({
      description: "Assign product to the stores that is specified by comma-separated stores' id",
    })
    .exactOptional(),
  tags: z.string().meta({ description: 'Product tags' }).exactOptional(),
  tax_class_id: z
    .int()
    .meta({ description: 'Defines tax classes where entity has to be added' })
    .exactOptional(),
  taxable: z
    .boolean()
    .default(true)
    .meta({ description: 'Specifies whether a tax is charged' })
    .exactOptional(),
  tier_prices: z
    .array(z.object({ price: z.number().exactOptional(), quantity: z.number().exactOptional() }))
    .meta({ description: "Defines product's tier prices" })
    .exactOptional(),
  type: z
    .string()
    .default('simple')
    .meta({ description: "Defines product's type" })
    .exactOptional(),
  upc: z
    .string()
    .meta({
      description:
        'Universal Product Code. A UPC (UPC-A) is a commonly used identifer for many different products.',
    })
    .exactOptional(),
  url: z.string().meta({ description: "Defines unique product's URL" }).exactOptional(),
  viewed_count: z
    .int()
    .default(0)
    .meta({ description: "Specifies the number of product's reviews" })
    .exactOptional(),
  visible: z.string().meta({ description: 'Set visibility status' }).exactOptional(),
  warehouse_id: z
    .string()
    .meta({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    })
    .exactOptional(),
  weight: z.number().default(0).meta({ description: 'Weight' }).exactOptional(),
  weight_unit: z.string().meta({ description: 'Weight Unit' }).exactOptional(),
  wholesale_price: z.number().meta({ description: "Defines product's sale price" }).exactOptional(),
  width: z.number().meta({ description: "Defines product's width" }).exactOptional(),
})

export type ProductAdd = z.infer<typeof ProductAddSchema>

export const ProductImageAddSchema = z.object({
  content: z
    .string()
    .meta({ description: 'Content(body) encoded in base64 of image file' })
    .exactOptional(),
  image_name: z.string().meta({ description: "Defines image's name" }),
  label: z
    .string()
    .meta({ description: 'Defines alternative text that has to be attached to the picture' })
    .exactOptional(),
  lang_id: z
    .string()
    .meta({ description: 'Add product image on specified language id' })
    .exactOptional(),
  mime: z
    .string()
    .meta({ description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.' })
    .exactOptional(),
  position: z
    .int()
    .default(0)
    .meta({ description: 'Defines image’s position in the list' })
    .exactOptional(),
  product_id: z
    .string()
    .meta({ description: 'Defines product id where the image should be added' })
    .exactOptional(),
  product_variant_id: z
    .int()
    .meta({ description: "Defines product's variants specified by variant id" })
    .exactOptional(),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  type: z
    .enum(['small', 'base', 'additional', 'thumbnail'])
    .meta({ description: "Defines image's types that are specified by comma-separated list" }),
  url: z
    .string()
    .meta({ description: 'Defines URL of the image that has to be added' })
    .exactOptional(),
  variant_ids: z.string().meta({ description: "Defines product's variants ids" }).exactOptional(),
})

export type ProductImageAdd = z.infer<typeof ProductImageAddSchema>

export const ProductPriceAddSchema = z.object({
  group_prices: z
    .array(z.object({ group_id: z.string().exactOptional(), price: z.number().exactOptional() }))
    .meta({ description: "Defines product's group prices" })
    .exactOptional(),
  product_id: z
    .string()
    .meta({ description: 'Defines the product to which the price has to be added' })
    .exactOptional(),
})

export type ProductPriceAdd = z.infer<typeof ProductPriceAddSchema>

export const ProductPriceUpdateSchema = z.object({
  group_prices: z
    .array(
      z.object({
        group_id: z.string().exactOptional(),
        id: z.int().exactOptional(),
        price: z.number().exactOptional(),
      }),
    )
    .meta({ description: "Defines product's group prices" })
    .exactOptional(),
  product_id: z
    .string()
    .meta({ description: 'Defines the product where the price has to be updated' })
    .exactOptional(),
})

export type ProductPriceUpdate = z.infer<typeof ProductPriceUpdateSchema>

export const ProductTaxAddSchema = z.object({
  name: z.string().meta({ description: 'Defines tax class name where tax has to be added' }),
  product_id: z
    .string()
    .meta({ description: 'Defines products specified by product id' })
    .exactOptional(),
  tax_rates: z
    .array(
      z.object({
        name: z.string().exactOptional(),
        type: z.string().exactOptional(),
        value: z.number().exactOptional(),
      }),
    )
    .meta({ description: 'Defines tax rates of specified tax classes' }),
})

export type ProductTaxAdd = z.infer<typeof ProductTaxAddSchema>

export const ProductVariantAddSchema = z.object({
  attributes: z
    .array(
      z.object({
        attribute_name: z.string().exactOptional(),
        attribute_price: z.number().exactOptional(),
        attribute_value: z.string().exactOptional(),
      }),
    )
    .meta({ description: "Defines variant's attributes list" })
    .exactOptional(),
  available_for_sale: z
    .boolean()
    .default(true)
    .meta({ description: "Specifies the set of visible/invisible product's variants for sale" })
    .exactOptional(),
  available_for_view: z
    .boolean()
    .default(true)
    .meta({ description: "Specifies the set of visible/invisible product's variants for users" })
    .exactOptional(),
  barcode: z
    .string()
    .meta({
      description: 'A barcode is a unique code composed of numbers used as a product identifier.',
    })
    .exactOptional(),
  clear_cache: z
    .boolean()
    .default(true)
    .meta({ description: 'Is cache clear required' })
    .exactOptional(),
  cost_price: z.number().meta({ description: "Defines new product's cost price" }).exactOptional(),
  country_of_origin: z
    .string()
    .meta({ description: 'The country where the inventory item was made' })
    .exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'Defines the date of entity creation' })
    .exactOptional(),
  description: z.string().meta({ description: "Specifies variant's description" }).exactOptional(),
  harmonized_system_code: z
    .string()
    .meta({
      description:
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
    })
    .exactOptional(),
  height: z.number().meta({ description: "Defines product's height" }).exactOptional(),
  lang_id: z.string().meta({ description: 'Language id' }).exactOptional(),
  length: z.number().meta({ description: "Defines product's length" }).exactOptional(),
  manage_stock: z
    .boolean()
    .meta({ description: 'Defines inventory tracking for product variant' })
    .exactOptional(),
  manufacturer: z
    .string()
    .meta({ description: "Specifies the product variant's manufacturer" })
    .exactOptional(),
  meta_description: z
    .string()
    .meta({ description: 'Defines unique meta description of a entity' })
    .exactOptional(),
  meta_keywords: z
    .string()
    .meta({ description: 'Defines unique meta keywords for each entity' })
    .exactOptional(),
  meta_title: z
    .string()
    .meta({ description: 'Defines unique meta title for each entity' })
    .exactOptional(),
  model: z.string().meta({ description: "Specifies variant's model that has to be added" }),
  name: z
    .string()
    .meta({ description: "Defines variant's name that has to be added" })
    .exactOptional(),
  price: z.number().meta({ description: "Defines new product's variant price" }).exactOptional(),
  product_id: z
    .string()
    .meta({ description: "Defines product's id where the variant has to be added" })
    .exactOptional(),
  quantity: z
    .number()
    .default(0)
    .meta({ description: "Defines product variant's quantity that has to be added" })
    .exactOptional(),
  short_description: z.string().meta({ description: 'Defines short description' }).exactOptional(),
  sku: z
    .string()
    .meta({ description: "Defines variant's sku that has to be added" })
    .exactOptional(),
  special_price: z
    .number()
    .meta({ description: "Specifies variant's model that has to be added" })
    .exactOptional(),
  sprice_create: z
    .string()
    .meta({ description: 'Defines the date of special price creation' })
    .exactOptional(),
  sprice_expire: z
    .string()
    .meta({ description: 'Defines the term of special price offer duration' })
    .exactOptional(),
  sprice_modified: z
    .string()
    .meta({ description: 'Defines the date of special price modification' })
    .exactOptional(),
  store_id: z.string().meta({ description: 'Add variants specified by store id' }).exactOptional(),
  tax_class_id: z
    .int()
    .meta({ description: 'Defines tax classes where entity has to be added' })
    .exactOptional(),
  taxable: z
    .boolean()
    .default(true)
    .meta({ description: 'Specifies whether a tax is charged' })
    .exactOptional(),
  url: z.string().meta({ description: "Defines unique product variant's URL" }).exactOptional(),
  warehouse_id: z
    .string()
    .meta({
      description:
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
    })
    .exactOptional(),
  weight: z.number().default(0).meta({ description: 'Weight' }).exactOptional(),
  weight_unit: z.string().meta({ description: 'Weight Unit' }).exactOptional(),
  width: z.number().meta({ description: "Defines product's width" }).exactOptional(),
})

export type ProductVariantAdd = z.infer<typeof ProductVariantAddSchema>

export const ProductVariantImageAddSchema = z.object({
  content: z
    .string()
    .meta({ description: 'Content(body) encoded in base64 of image file' })
    .exactOptional(),
  image_name: z.string().meta({ description: "Defines image's name" }),
  label: z
    .string()
    .meta({ description: 'Defines alternative text that has to be attached to the picture' })
    .exactOptional(),
  mime: z
    .string()
    .meta({ description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.' })
    .exactOptional(),
  option_id: z
    .string()
    .meta({
      description: 'Defines option id of the product variant for which the image will be added',
    })
    .exactOptional(),
  position: z
    .int()
    .default(0)
    .meta({ description: 'Defines image’s position in the list' })
    .exactOptional(),
  product_id: z
    .string()
    .meta({ description: 'Defines product id where the variant image has to be added' })
    .exactOptional(),
  product_variant_id: z
    .int()
    .meta({ description: "Defines product's variants specified by variant id" }),
  store_id: z.string().meta({ description: 'Store Id' }).exactOptional(),
  type: z
    .enum(['small', 'base', 'additional', 'thumbnail'])
    .default('base')
    .meta({ description: "Defines image's types that are specified by comma-separated list" }),
  url: z
    .string()
    .meta({ description: 'Defines URL of the image that has to be added' })
    .exactOptional(),
})

export type ProductVariantImageAdd = z.infer<typeof ProductVariantImageAddSchema>

export const ProductVariantPriceAddSchema = z.object({
  group_prices: z
    .array(z.object({ group_id: z.string().exactOptional(), price: z.number().exactOptional() }))
    .meta({ description: "Defines variants's group prices" })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Defines the variant to which the price has to be added' })
    .exactOptional(),
})

export type ProductVariantPriceAdd = z.infer<typeof ProductVariantPriceAddSchema>

export const ProductVariantPriceUpdateSchema = z.object({
  group_prices: z
    .array(
      z.object({
        group_id: z.string().exactOptional(),
        id: z.int().exactOptional(),
        price: z.number().exactOptional(),
      }),
    )
    .meta({ description: "Defines variants's group prices" })
    .exactOptional(),
  id: z
    .string()
    .meta({ description: 'Defines the variant where the price has to be updated' })
    .exactOptional(),
})

export type ProductVariantPriceUpdate = z.infer<typeof ProductVariantPriceUpdateSchema>

export const ProductReviewRatingSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  value: z.int().exactOptional(),
})

export type ProductReviewRating = z.infer<typeof ProductReviewRatingSchema>

export const ProductReviewSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  created_time: A2CDateTimeSchema.exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  customer_id: z.string().exactOptional(),
  email: z.string().exactOptional(),
  id: z.string().exactOptional(),
  message: z.string().exactOptional(),
  nick_name: z.string().exactOptional(),
  product_id: z.string().exactOptional(),
  rating: z.number().exactOptional(),
  ratings: z.array(ProductReviewRatingSchema).exactOptional(),
  status: z.string().exactOptional(),
  summary: z.string().exactOptional(),
})

export type ProductReview = z.infer<typeof ProductReviewSchema>

export const StoreAttributeGroupSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  assigned_attribute_ids: z.array(z.string()).exactOptional(),
  attribute_set_id: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  position: z.int().exactOptional(),
})

export type StoreAttributeGroup = z.infer<typeof StoreAttributeGroupSchema>

export const SubscriberSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  created_time: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  customer_id: z.string().exactOptional(),
  email: z.string().exactOptional(),
  first_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  last_name: z.string().exactOptional(),
  modified_time: z.string().exactOptional(),
  subscribed: z.boolean().exactOptional(),
})

export type Subscriber = z.infer<typeof SubscriberSchema>

export const TaxClassZipCodesRangeSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  from: z.string().exactOptional(),
  to: z.string().exactOptional(),
})

export type TaxClassZipCodesRange = z.infer<typeof TaxClassZipCodesRangeSchema>

export const TaxClassZipCodesSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  fields: z.array(TaxClassZipCodesRangeSchema).exactOptional(),
  is_range: z.boolean().exactOptional(),
  range: z.array(z.string()).exactOptional(),
})

export type TaxClassZipCodes = z.infer<typeof TaxClassZipCodesSchema>

export const TaxClassStatesSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tax: z.number().exactOptional(),
  tax_type: z.int().exactOptional(),
  zip_codes: z.array(TaxClassZipCodesSchema).exactOptional(),
})

export type TaxClassStates = z.infer<typeof TaxClassStatesSchema>

export const TaxClassCountriesSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  code: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  states: z.array(TaxClassStatesSchema).exactOptional(),
  tax: z.number().exactOptional(),
  tax_type: z.int().exactOptional(),
})

export type TaxClassCountries = z.infer<typeof TaxClassCountriesSchema>

export const TaxClassRateSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  address: z.array(z.string()).exactOptional(),
  cities: z.array(z.string()).exactOptional(),
  countries: z.array(TaxClassCountriesSchema).exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tax: z.number().exactOptional(),
  tax_based_on: z.string().exactOptional(),
  tax_type: z.int().exactOptional(),
  zip_codes: z.array(TaxClassZipCodesSchema).exactOptional(),
})

export type TaxClassRate = z.infer<typeof TaxClassRateSchema>

export const TaxClassSchema = z.object({
  additional_fields: z.object({}).exactOptional(),
  avail: z.boolean().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  tax: z.number().exactOptional(),
  tax_rates: z.array(TaxClassRateSchema).exactOptional(),
  tax_type: z.int().exactOptional(),
})

export type TaxClass = z.infer<typeof TaxClassSchema>

export const WebhookSchema = z.object({
  action: z.string().exactOptional(),
  active: z.boolean().exactOptional(),
  additional_fields: z.object({}).exactOptional(),
  callback: z.string().exactOptional(),
  created_at: z.string().exactOptional(),
  custom_fields: z.object({}).exactOptional(),
  entity: z.string().exactOptional(),
  fields: z.string().exactOptional(),
  id: z.int().exactOptional(),
  label: z.string().exactOptional(),
  store_id: z.string().exactOptional(),
  updated_at: z.string().exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }

export const postAccountCartAddJsonHandler = defineHandler({
  json: AccountCartAddSchema,
  response: z.object({
    result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAccountCartListJsonHandler = defineHandler({
  query: z.object({
    params: z.string().default('force_all').exactOptional(),
    exclude: z.string().exactOptional(),
    request_from_date: z.string().exactOptional(),
    request_to_date: z.string().exactOptional(),
    store_url: z.string().exactOptional(),
    store_key: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        carts: z
          .array(
            z.object({
              cart_id: z.string().exactOptional(),
              id: z.string().exactOptional(),
              store_key: z.string().exactOptional(),
              total_calls: z.string().exactOptional(),
              url: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        carts_count: z.int().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putAccountConfigUpdateJsonHandler = defineHandler({
  query: z.object({
    new_store_key: z.string().exactOptional(),
    bridge_url: z.string().exactOptional(),
    store_root: z.string().exactOptional(),
    db_tables_prefix: z.string().exactOptional(),
    '3dcart_private_key': z.string().exactOptional(),
    '3dcart_access_token': z.string().exactOptional(),
    '3dcartapi_api_key': z.string().exactOptional(),
    amazon_sp_client_id: z.string().exactOptional(),
    amazon_sp_client_secret: z.string().exactOptional(),
    amazon_sp_aws_user_key_id: z.string().exactOptional(),
    amazon_sp_aws_user_secret: z.string().exactOptional(),
    amazon_sp_aws_region: z.string().exactOptional(),
    amazon_sp_aws_role_arn: z.string().exactOptional(),
    amazon_sp_refresh_token: z.string().exactOptional(),
    amazon_sp_api_environment: z.string().default('production').exactOptional(),
    amazon_access_token: z.string().exactOptional(),
    amazon_seller_id: z.string().exactOptional(),
    amazon_marketplaces_ids: z.string().exactOptional(),
    amazon_secret_key: z.string().exactOptional(),
    amazon_access_key_id: z.string().exactOptional(),
    aspdotnetstorefront_api_user: z.string().exactOptional(),
    aspdotnetstorefront_api_pass: z.string().exactOptional(),
    bigcommerceapi_admin_account: z.string().exactOptional(),
    bigcommerceapi_api_path: z.string().exactOptional(),
    bigcommerceapi_api_key: z.string().exactOptional(),
    bigcommerceapi_client_id: z.string().exactOptional(),
    bigcommerceapi_access_token: z.string().exactOptional(),
    bigcommerceapi_context: z.string().exactOptional(),
    demandware_client_id: z.string().exactOptional(),
    demandware_api_password: z.string().exactOptional(),
    demandware_user_name: z.string().exactOptional(),
    demandware_user_password: z.string().exactOptional(),
    ebay_client_id: z.string().exactOptional(),
    ebay_client_secret: z.string().exactOptional(),
    ebay_runame: z.string().exactOptional(),
    ebay_access_token: z.string().exactOptional(),
    ebay_refresh_token: z.string().exactOptional(),
    ebay_environment: z.string().exactOptional(),
    ebay_site_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    ecwid_acess_token: z.string().exactOptional(),
    ecwid_store_id: z.string().exactOptional(),
    etsy_keystring: z.string().exactOptional(),
    etsy_shared_secret: z.string().exactOptional(),
    etsy_access_token: z.string().exactOptional(),
    etsy_token_secret: z.string().exactOptional(),
    etsy_client_id: z.string().exactOptional(),
    etsy_refresh_token: z.string().exactOptional(),
    neto_api_key: z.string().exactOptional(),
    neto_api_username: z.string().exactOptional(),
    shopify_api_key: z.string().exactOptional(),
    shopify_api_password: z.string().exactOptional(),
    shopify_shared_secret: z.string().exactOptional(),
    shopify_access_token: z.string().exactOptional(),
    shopware_access_key: z.string().exactOptional(),
    shopware_api_key: z.string().exactOptional(),
    shopware_api_secret: z.string().exactOptional(),
    volusion_login: z.string().exactOptional(),
    volusion_password: z.string().exactOptional(),
    walmart_client_id: z.string().exactOptional(),
    walmart_client_secret: z.string().exactOptional(),
    walmart_environment: z.string().default('production').exactOptional(),
    walmart_channel_type: z.string().exactOptional(),
    squarespace_api_key: z.string().exactOptional(),
    hybris_client_id: z.string().exactOptional(),
    hybris_client_secret: z.string().exactOptional(),
    hybris_username: z.string().exactOptional(),
    hybris_password: z.string().exactOptional(),
    hybris_websites: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    lightspeed_api_key: z.string().exactOptional(),
    lightspeed_api_secret: z.string().exactOptional(),
    commercehq_api_key: z.string().exactOptional(),
    commercehq_api_password: z.string().exactOptional(),
    wc_consumer_key: z.string().exactOptional(),
    wc_consumer_secret: z.string().exactOptional(),
    magento_consumer_key: z.string().exactOptional(),
    magento_consumer_secret: z.string().exactOptional(),
    magento_access_token: z.string().exactOptional(),
    magento_token_secret: z.string().exactOptional(),
    prestashop_webservice_key: z.string().exactOptional(),
    wix_app_id: z.string().exactOptional(),
    wix_app_secret_key: z.string().exactOptional(),
    wix_refresh_token: z.string().exactOptional(),
    mercado_libre_app_id: z.string().exactOptional(),
    mercado_libre_app_secret_key: z.string().exactOptional(),
    mercado_libre_refresh_token: z.string().exactOptional(),
    zid_client_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    zid_client_secret: z.string().exactOptional(),
    zid_access_token: z.string().exactOptional(),
    zid_authorization: z.string().exactOptional(),
    zid_refresh_token: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAccountFailedWebhooksJsonHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    ids: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        all_failed_webhook: z.string().exactOptional(),
        webhook: z
          .array(
            z.object({
              entity_id: z.string().exactOptional(),
              time: A2CDateTimeSchema.exactOptional(),
              webhook_id: z.int().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAccountSupportedPlatformsJsonHandler = defineHandler({
  response: z.object({
    result: z
      .object({
        supported_platforms: z
          .array(
            z.object({
              cart_id: z.string().exactOptional(),
              cart_method: z.string().exactOptional(),
              cart_name: z.string().exactOptional(),
              cart_versions: z.string().exactOptional(),
              params: z
                .object({
                  additional: z
                    .array(
                      z.object({
                        description: z.string().exactOptional(),
                        name: z.string().exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  required: z
                    .array(
                      z.array(
                        z.object({
                          description: z.string().exactOptional(),
                          name: z.string().exactOptional(),
                        }),
                      ),
                    )
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postAttributeAddJsonHandler = defineHandler({
  query: z.object({
    type: z.enum(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean']),
    code: z.string().exactOptional(),
    name: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    visible: z.stringbool().default(false).exactOptional(),
    required: z.stringbool().default(false).exactOptional(),
    position: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    attribute_group_id: z.string().exactOptional(),
    is_global: z.string().default('Store').exactOptional(),
    is_searchable: z.stringbool().default(false).exactOptional(),
    is_filterable: z.string().default('No').exactOptional(),
    is_comparable: z.stringbool().default(false).exactOptional(),
    is_html_allowed_on_front: z.stringbool().default(false).exactOptional(),
    is_filterable_in_search: z.stringbool().default(false).exactOptional(),
    is_configurable: z.stringbool().default(false).exactOptional(),
    is_visible_in_advanced_search: z.stringbool().default(false).exactOptional(),
    is_used_for_promo_rules: z.stringbool().default(false).exactOptional(),
    used_in_product_listing: z.stringbool().default(false).exactOptional(),
    used_for_sort_by: z.stringbool().default(false).exactOptional(),
    apply_to: z.string().default('all_types').exactOptional(),
  }),
  response: z.object({
    result: z.object({ id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postAttributeAssignGroupJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    group_id: z.string(),
    attribute_set_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ assigned: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postAttributeAssignSetJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    group_id: z.string().exactOptional(),
    attribute_set_id: z.string(),
  }),
  response: z.object({
    result: z.object({ assigned: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAttributeAttributesetListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,name').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.array(StoreAttributeGroupSchema).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAttributeCountJsonHandler = defineHandler({
  query: z.object({
    type: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    visible: z.stringbool().exactOptional(),
    required: z.stringbool().exactOptional(),
    system: z.stringbool().exactOptional(),
  }),
  response: z.object({
    result: z.object({ attributes_count: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteAttributeDeleteJsonHandler = defineHandler({
  query: z.object({ store_id: z.string().exactOptional(), id: z.string() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAttributeGroupListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    lang_id: z.string().exactOptional(),
    params: z.string().default('id,name').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
    attribute_set_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.array(StoreAttributeGroupSchema).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAttributeInfoJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    params: z.string().default('force_all').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: z.object({
    result: StoreAttributeSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getAttributeListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    type: z.string().exactOptional(),
    attribute_ids: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    params: z.string().default('id,name,code,type').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
    visible: z.stringbool().exactOptional(),
    required: z.stringbool().exactOptional(),
    system: z.stringbool().exactOptional(),
  }),
  response: ModelResponseAttributeListSchema,
})

export const getAttributeTypeListJsonHandler = defineHandler({
  response: z.object({
    result: z.object({ attribute_type: z.array(z.string()).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postAttributeUnassignGroupJsonHandler = defineHandler({
  query: z.object({ id: z.string(), group_id: z.string() }),
  response: z.object({
    result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postAttributeUnassignSetJsonHandler = defineHandler({
  query: z.object({ id: z.string(), attribute_set_id: z.string() }),
  response: z.object({
    result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postAttributeUpdateJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    name: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getBasketInfoJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    store_id: z.string().exactOptional(),
    params: z.string().default('force_all').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: z.object({
    result: BasketSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postBasketItemAddJsonHandler = defineHandler({
  query: z.object({
    customer_id: z.string(),
    product_id: z.string(),
    variant_id: z.string().exactOptional(),
    quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ added: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postBasketLiveShippingServiceCreateJsonHandler = defineHandler({
  query: z.object({ store_id: z.string().exactOptional(), name: z.string(), callback: z.string() }),
  response: z.object({
    result: z.object({ id: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteBasketLiveShippingServiceDeleteJsonHandler = defineHandler({
  query: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getBasketLiveShippingServiceListJsonHandler = defineHandler({
  query: z.object({
    store_id: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .object({ live_shipping_services: z.array(BasketLiveShippingServiceSchema).exactOptional() })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postBridgeDeleteJsonHandler = defineHandler({
  response: z.object({
    result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getBridgeDownloadFileHandler = defineHandler({
  query: z.object({ whitelabel: z.stringbool().default(false).exactOptional() }),
})

export const postBridgeUpdateJsonHandler = defineHandler({
  response: z.object({
    result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartBridgeJsonHandler = defineHandler({
  response: z.object({
    result: z
      .object({ bridge: z.string().exactOptional(), store_key: z.string().exactOptional() })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartCatalogPriceRulesCountJsonHandler = defineHandler({
  response: z.object({
    result: z.object({ catalog_price_rules_count: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartCatalogPriceRulesListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    ids: z.string().exactOptional(),
    params: z.string().default('id,name,description').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseCartCatalogPriceRulesListSchema,
})

export const postCartClearCacheJsonHandler = defineHandler({
  query: z.object({ cache_type: z.string() }),
  response: z.object({
    result: z.object({ cache_cleared: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartConfigJsonHandler = defineHandler({
  query: z.object({
    params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        db_prefix: z.string().exactOptional(),
        store_name: z.string().exactOptional(),
        store_url: z.string().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putCartConfigUpdateJsonHandler = defineHandler({
  json: CartConfigUpdateSchema,
  response: z.object({
    result: z.object({}).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCartCouponAddJsonHandler = defineHandler({
  json: CartCouponAddSchema,
  response: z.object({
    result: z.object({ coupon_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCartCouponConditionAddJsonHandler = defineHandler({
  query: z.object({
    store_id: z.string().exactOptional(),
    coupon_id: z.string(),
    target: z.string().default('coupon_prerequisite').exactOptional(),
    entity: z.enum(['order', 'order_shipping_address', 'product', 'customer']),
    key: z.enum([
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
    operator: z.enum(['==', '<', '<=', '>', '>=', 'ONE_OF']),
    value: z.string(),
  }),
  response: z.object({
    result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartCouponCountJsonHandler = defineHandler({
  query: z.object({
    store_id: z.string().exactOptional(),
    date_start_from: z.string().exactOptional(),
    date_start_to: z.string().exactOptional(),
    date_end_from: z.string().exactOptional(),
    date_end_to: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ coupons_count: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteCartCouponDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string(), store_id: z.string().exactOptional() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartCouponListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    coupons_ids: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    date_start_from: z.string().exactOptional(),
    date_start_to: z.string().exactOptional(),
    date_end_from: z.string().exactOptional(),
    date_end_to: z.string().exactOptional(),
    avail: z.stringbool().exactOptional(),
    lang_id: z.string().exactOptional(),
    params: z.string().default('id,code,name,description').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseCartCouponListSchema,
})

export const postCartCreateJsonHandler = defineHandler({
  query: z.object({
    cart_id: z.enum([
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
    store_url: z.string(),
    bridge_url: z.string().exactOptional(),
    store_root: z.string().exactOptional(),
    store_key: z.string().exactOptional(),
    shared_secret: z.string().exactOptional(),
    validate_version: z.stringbool().default(false).exactOptional(),
    verify: z.stringbool().default(true).exactOptional(),
    db_tables_prefix: z.string().exactOptional(),
    ftp_host: z.string().exactOptional(),
    ftp_user: z.string().exactOptional(),
    ftp_password: z.string().exactOptional(),
    ftp_port: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    ftp_store_dir: z.string().exactOptional(),
    apiKey_3dcart: z.string().exactOptional(),
    AdminAccount: z.string().exactOptional(),
    ApiPath: z.string().exactOptional(),
    ApiKey: z.string().exactOptional(),
    client_id: z.string().exactOptional(),
    accessToken: z.string().exactOptional(),
    context: z.string().exactOptional(),
    access_token: z.string().exactOptional(),
    apiKey_shopify: z.string().exactOptional(),
    apiPassword: z.string().exactOptional(),
    accessToken_shopify: z.string().exactOptional(),
    apiKey: z.string().exactOptional(),
    apiUsername: z.string().exactOptional(),
    EncryptedPassword: z.string().exactOptional(),
    Login: z.string().exactOptional(),
    apiUser_adnsf: z.string().exactOptional(),
    apiPass: z.string().exactOptional(),
    accessKey_scelite: z.string().exactOptional(),
    apiKey_scelite: z.string().exactOptional(),
    apiSecretKey_scelite: z.string().exactOptional(),
    privateKey: z.string().exactOptional(),
    appToken: z.string().exactOptional(),
    etsy_keystring: z.string().exactOptional(),
    etsy_shared_secret: z.string().exactOptional(),
    tokenSecret: z.string().exactOptional(),
    etsy_client_id: z.string(),
    etsy_refresh_token: z.string(),
    ebay_client_id: z.string().exactOptional(),
    ebay_client_secret: z.string().exactOptional(),
    ebay_runame: z.string().exactOptional(),
    ebay_access_token: z.string().exactOptional(),
    ebay_refresh_token: z.string().exactOptional(),
    ebay_environment: z.string().default('production').exactOptional(),
    ebay_site_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    dw_client_id: z.string().exactOptional(),
    dw_api_pass: z.string().exactOptional(),
    demandware_user_name: z.string().exactOptional(),
    demandware_user_password: z.string().exactOptional(),
    store_id: z.string(),
    seller_id: z.string().exactOptional(),
    amazon_secret_key: z.string().exactOptional(),
    amazon_access_key_id: z.string().exactOptional(),
    marketplaces_ids: z.string().exactOptional(),
    environment: z.string().default('production').exactOptional(),
    hybris_client_id: z.string().exactOptional(),
    hybris_client_secret: z.string().exactOptional(),
    hybris_username: z.string().exactOptional(),
    hybris_password: z.string().exactOptional(),
    hybris_websites: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    walmart_client_id: z.string().exactOptional(),
    walmart_client_secret: z.string().exactOptional(),
    walmart_environment: z.string().default('production').exactOptional(),
    walmart_channel_type: z.string().exactOptional(),
    lightspeed_api_key: z.string().exactOptional(),
    lightspeed_api_secret: z.string().exactOptional(),
    shopware_access_key: z.string().exactOptional(),
    shopware_api_key: z.string().exactOptional(),
    shopware_api_secret: z.string().exactOptional(),
    commercehq_api_key: z.string().exactOptional(),
    commercehq_api_password: z.string().exactOptional(),
    '3dcart_private_key': z.string().exactOptional(),
    '3dcart_access_token': z.string().exactOptional(),
    wc_consumer_key: z.string().exactOptional(),
    wc_consumer_secret: z.string().exactOptional(),
    magento_consumer_key: z.string().exactOptional(),
    magento_consumer_secret: z.string().exactOptional(),
    magento_access_token: z.string().exactOptional(),
    magento_token_secret: z.string().exactOptional(),
    prestashop_webservice_key: z.string().exactOptional(),
    wix_app_id: z.string().exactOptional(),
    wix_app_secret_key: z.string().exactOptional(),
    wix_refresh_token: z.string().exactOptional(),
    mercado_libre_app_id: z.string().exactOptional(),
    mercado_libre_app_secret_key: z.string().exactOptional(),
    mercado_libre_refresh_token: z.string().exactOptional(),
    zid_client_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    zid_client_secret: z.string().exactOptional(),
    zid_access_token: z.string().exactOptional(),
    zid_authorization: z.string().exactOptional(),
    zid_refresh_token: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteCartDeleteJsonHandler = defineHandler({
  query: z.object({ delete_bridge: z.stringbool().default(true).exactOptional() }),
  response: z.object({
    result: z.object({ store: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartDisconnectJsonHandler = defineHandler({
  query: z.object({ delete_bridge: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    result: z.object({ connection: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCartGiftcardAddJsonHandler = defineHandler({
  query: z.object({
    amount: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    code: z.string().exactOptional(),
    owner_email: z.string().exactOptional(),
    recipient_email: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({ code: z.string().exactOptional(), id: z.string().exactOptional() })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartGiftcardCountJsonHandler = defineHandler({
  query: z.object({ store_id: z.string().exactOptional() }),
  response: z.object({
    result: z.object({ gift_cards_count: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartGiftcardListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    store_id: z.string().exactOptional(),
    params: z.string().default('id,code,name').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseCartGiftCardListSchema,
})

export const getCartInfoJsonHandler = defineHandler({
  query: z.object({
    params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: CartSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartListJsonHandler = defineHandler({
  response: z.object({
    result: z
      .object({
        supported_carts: z
          .array(
            z.object({
              cart_id: z.string().exactOptional(),
              cart_name: z.string().exactOptional(),
              cart_versions: z.string().exactOptional(),
              params: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartMetaDataListJsonHandler = defineHandler({
  query: z.object({
    entity_id: z.string(),
    entity: z.string().default('product').exactOptional(),
    store_id: z.string().exactOptional(),
    key: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    params: z.string().default('key,value').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseCartMetaDataListSchema,
})

export const postCartMetaDataSetJsonHandler = defineHandler({
  query: z.object({
    entity_id: z.string(),
    entity: z.string().default('product').exactOptional(),
    store_id: z.string().exactOptional(),
    key: z.string(),
    value: z.string(),
    namespace: z.string(),
  }),
  response: z.object({
    result: z.object({ id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteCartMetaDataUnsetJsonHandler = defineHandler({
  query: z.object({
    entity_id: z.string(),
    entity: z.string().default('product').exactOptional(),
    store_id: z.string().exactOptional(),
    key: z.string(),
    id: z.string(),
  }),
  response: z.object({
    result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartMethodsJsonHandler = defineHandler({
  response: z.object({
    result: z.object({ method: z.array(z.string()).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartPluginListJsonHandler = defineHandler({
  query: z.object({
    store_key: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        all_plugins: z.int().exactOptional(),
        plugins: z.array(PluginListSchema).exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCartScriptAddJsonHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    html: z.string().exactOptional(),
    src: z.string().exactOptional(),
    load_method: z.string().exactOptional(),
    scope: z.string().default('storefront').exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ script_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteCartScriptDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string(), store_id: z.string().exactOptional() }),
  response: z.object({
    result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartScriptListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    script_ids: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    params: z.string().default('id,name,description').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseCartScriptListSchema,
})

export const getCartShippingZonesListJsonHandler = defineHandler({
  query: z.object({
    store_id: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,name,enabled').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: z.object({
    result: CartShippingZoneSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCartValidateJsonHandler = defineHandler({
  query: z.object({ validate_version: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    result: z.object({ status: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCategoryAddJsonHandler = defineHandler({
  query: z.object({
    name: z.string(),
    parent_id: z.string().exactOptional(),
    stores_ids: z.string().default('0').exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
    sort_order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    created_time: z.string().exactOptional(),
    modified_time: z.string().exactOptional(),
    description: z.string().exactOptional(),
    meta_title: z.string().exactOptional(),
    meta_description: z.string().exactOptional(),
    meta_keywords: z.string().exactOptional(),
    seo_url: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ category_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCategoryAssignJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    category_id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({}).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCategoryCountJsonHandler = defineHandler({
  query: z.object({
    parent_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ categories_count: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteCategoryDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string() }),
  response: z.object({
    result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCategoryFindJsonHandler = defineHandler({
  query: z.object({
    find_value: z.string(),
    find_where: z.string().default('name').exactOptional(),
    find_params: z.string().default('whole_words').exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        category: z
          .array(
            z.object({
              description: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCategoryImageAddJsonHandler = defineHandler({
  query: z.object({
    category_id: z.string(),
    image_name: z.string(),
    url: z.string(),
    label: z.string().exactOptional(),
    mime: z.string().exactOptional(),
    type: z.enum(['base', 'thumbnail']),
    position: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ image_path: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteCategoryImageDeleteJsonHandler = defineHandler({
  query: z.object({
    category_id: z.string(),
    image_id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCategoryInfoJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    params: z.string().default('id,parent_id,name,description').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: CategorySchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCategoryListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    params: z.string().default('id,parent_id,name,description').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
  }),
  response: ModelResponseCategoryListSchema,
})

export const postCategoryUnassignJsonHandler = defineHandler({
  query: z.object({
    category_id: z.string(),
    product_id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({}).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putCategoryUpdateJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    name: z.string().exactOptional(),
    parent_id: z.string().exactOptional(),
    stores_ids: z.string().default('0').exactOptional(),
    avail: z.stringbool().exactOptional(),
    sort_order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    modified_time: z.string().exactOptional(),
    description: z.string().exactOptional(),
    meta_title: z.string().exactOptional(),
    meta_description: z.string().exactOptional(),
    meta_keywords: z.string().exactOptional(),
    seo_url: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCustomerAddJsonHandler = defineHandler({
  json: CustomerAddSchema,
  response: z.object({
    result: z.object({ customer_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCustomerAttributeListJsonHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    customer_id: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    params: z.string().default('force_all').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: ModelResponseCustomerAttributeListSchema,
})

export const getCustomerCountJsonHandler = defineHandler({
  query: z.object({
    group_id: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    customer_list_id: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ customers_count: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCustomerFindJsonHandler = defineHandler({
  query: z.object({
    find_value: z.string(),
    find_where: z.string().default('email').exactOptional(),
    find_params: z.string().default('whole_words').exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        id: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postCustomerGroupAddJsonHandler = defineHandler({
  query: z.object({
    name: z.string(),
    store_id: z.string().exactOptional(),
    stores_ids: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({}).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCustomerGroupListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    group_ids: z.string().exactOptional(),
    params: z.string().default('id,name,additional_fields').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: ModelResponseCustomerGroupListSchema,
})

export const getCustomerInfoJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    params: z.string().default('id,email,first_name,last_name').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: CustomerSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getCustomerListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    params: z.string().default('id,email,first_name,last_name').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    group_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    customer_list_id: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
  }),
  response: ModelResponseCustomerListSchema,
})

export const putCustomerUpdateJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    group_id: z.string().exactOptional(),
    group_ids: z.string().exactOptional(),
    first_name: z.string().exactOptional(),
    last_name: z.string().exactOptional(),
    news_letter_subscription: z.stringbool().exactOptional(),
    tags: z.string().exactOptional(),
    'address_book_id_{x}': z.string().exactOptional(),
    'address_book_first_name_{x}': z.string().exactOptional(),
    'address_book_last_name_{x}': z.string().exactOptional(),
    'address_book_company_{x}': z.string().exactOptional(),
    'address_book_phone_{x}': z.string().exactOptional(),
    'address_book_address1_{x}': z.string().exactOptional(),
    'address_book_address2_{x}': z.string().exactOptional(),
    'address_book_city_{x}': z.string().exactOptional(),
    'address_book_country_{x}': z.string().exactOptional(),
    'address_book_state_{x}': z.string().exactOptional(),
    'address_book_postcode_{x}': z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderAbandonedListJsonHandler = defineHandler({
  query: z.object({
    customer_id: z.string().exactOptional(),
    customer_email: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    skip_empty_email: z.stringbool().default(false).exactOptional(),
    store_id: z.string().exactOptional(),
    page_cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    params: z.string().default('customer,totals,items').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseOrderAbandonedListSchema,
})

export const postOrderAddJsonHandler = defineHandler({
  json: OrderAddSchema,
  response: z.object({
    result: z.object({ order_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderCountJsonHandler = defineHandler({
  query: z.object({
    customer_id: z.string().exactOptional(),
    customer_email: z.string().exactOptional(),
    order_status: z.string().exactOptional(),
    order_status_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    created_to: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    ids: z.string().exactOptional(),
    order_ids: z.string().exactOptional(),
    ebay_order_status: z.string().exactOptional(),
    financial_status: z.string().exactOptional(),
    fulfillment_status: z.string().exactOptional(),
    shipping_method: z.string().exactOptional(),
    delivery_method: z.string().exactOptional(),
    ship_node_type: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ orders_count: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderFinancialStatusListJsonHandler = defineHandler({
  response: z.object({
    result: z
      .object({
        order_financial_statuses: z
          .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderFindJsonHandler = defineHandler({
  query: z.object({
    customer_id: z.string().exactOptional(),
    customer_email: z.string().exactOptional(),
    order_status: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z
      .string()
      .default('order_id,customer,totals,address,items,bundles,status')
      .exactOptional(),
    exclude: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    financial_status: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ order: z.array(OrderSchema).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderFulfillmentStatusListJsonHandler = defineHandler({
  response: z.object({
    result: z
      .object({
        order_fulfillment_statuses: z
          .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderInfoJsonHandler = defineHandler({
  query: z.object({
    order_id: z.string().exactOptional(),
    id: z.string().exactOptional(),
    params: z
      .string()
      .default('order_id,customer,totals,address,items,bundles,status')
      .exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    enable_cache: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    result: OrderSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderListJsonHandler = defineHandler({
  query: z.object({
    customer_id: z.string().exactOptional(),
    customer_email: z.string().exactOptional(),
    phone: z.string().exactOptional(),
    order_status: z.string().exactOptional(),
    order_status_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    sort_by: z.string().default('order_id').exactOptional(),
    sort_direction: z.string().default('asc').exactOptional(),
    params: z
      .string()
      .default('order_id,customer,totals,address,items,bundles,status')
      .exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    ids: z.string().exactOptional(),
    order_ids: z.string().exactOptional(),
    ebay_order_status: z.string().exactOptional(),
    basket_id: z.string().exactOptional(),
    financial_status: z.string().exactOptional(),
    fulfillment_status: z.string().exactOptional(),
    shipping_method: z.string().exactOptional(),
    skip_order_ids: z.string().exactOptional(),
    since_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_deleted: z.stringbool().exactOptional(),
    shipping_country_iso3: z.string().exactOptional(),
    enable_cache: z.stringbool().default(false).exactOptional(),
    delivery_method: z.string().exactOptional(),
    ship_node_type: z.string().exactOptional(),
    currency_id: z.string().exactOptional(),
  }),
  response: ModelResponseOrderListSchema,
})

export const postOrderPreestimateShippingListJsonHandler = defineHandler({
  json: OrderPreestimateShippingListSchema,
  response: ModelResponseOrderPreestimateShippingListSchema,
})

export const postOrderRefundAddJsonHandler = defineHandler({
  json: OrderRefundAddSchema,
  response: z.object({
    result: z.object({ refund_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postOrderShipmentAddJsonHandler = defineHandler({
  json: OrderShipmentAddSchema,
  response: z.object({
    result: z.object({ shipment_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteOrderShipmentDeleteJsonHandler = defineHandler({
  query: z.object({
    shipment_id: z.string(),
    order_id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ status: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderShipmentInfoJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    order_id: z.string(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: ModelResponseOrderShipmentListSchema,
})

export const getOrderShipmentListJsonHandler = defineHandler({
  query: z.object({
    order_id: z.string(),
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: ModelResponseOrderShipmentListSchema,
})

export const postOrderShipmentTrackingAddJsonHandler = defineHandler({
  json: OrderShipmentTrackingAddSchema,
  response: z.object({
    result: z.object({ tracking_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putOrderShipmentUpdateJsonHandler = defineHandler({
  json: OrderShipmentUpdateSchema,
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderStatusListJsonHandler = defineHandler({
  query: z.object({ store_id: z.string().exactOptional() }),
  response: z.object({
    result: z
      .object({
        cart_order_statuses: z
          .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getOrderTransactionListJsonHandler = defineHandler({
  query: z.object({
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    order_ids: z.string(),
    store_id: z.string().exactOptional(),
    params: z.string().default('id,order_id,amount,description').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    page_cursor: z.string().exactOptional(),
  }),
  response: ModelResponseOrderTransactionListSchema,
})

export const putOrderUpdateJsonHandler = defineHandler({
  query: z.object({
    order_id: z.string(),
    store_id: z.string().exactOptional(),
    order_status: z.string().exactOptional(),
    comment: z.string().exactOptional(),
    admin_comment: z.string().exactOptional(),
    admin_private_comment: z.string().exactOptional(),
    date_modified: z.string().exactOptional(),
    date_finished: z.string().exactOptional(),
    financial_status: z.string().exactOptional(),
    fulfillment_status: z.string().exactOptional(),
    order_payment_method: z.string().exactOptional(),
    send_notifications: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductAddJsonHandler = defineHandler({
  json: ProductAddSchema,
  response: z.object({
    result: z.object({ product_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductAttributeListJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    attribute_id: z.string().exactOptional(),
    variant_id: z.string().exactOptional(),
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    attribute_group_id: z.string().exactOptional(),
    set_name: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    sort_by: z.string().default('attribute_id').exactOptional(),
    sort_direction: z.string().default('asc').exactOptional(),
    params: z.string().default('attribute_id,name').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: ModelResponseProductAttributeListSchema,
})

export const postProductAttributeValueSetJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    attribute_id: z.string().exactOptional(),
    attribute_group_id: z.string().exactOptional(),
    attribute_name: z.string().exactOptional(),
    value: z.string().exactOptional(),
    value_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lang_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        attribute_id: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        value_id: z.string().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductAttributeValueUnsetJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    attribute_id: z.string(),
    store_id: z.string().exactOptional(),
    include_default: z.stringbool().default(false).exactOptional(),
    reindex: z.stringbool().default(true).exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ success: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductBrandListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,name,short_description,active,url').exactOptional(),
    brand_ids: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ product: z.array(BrandSchema).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductChildItemFindJsonHandler = defineHandler({
  query: z.object({
    find_value: z.string(),
    find_where: z.string().default('name').exactOptional(),
    find_params: z.string().default('whole_words').exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ children: z.any().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductChildItemInfoJsonHandler = defineHandler({
  query: z.object({
    params: z.string().default('force_all').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    product_id: z.string(),
    id: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    currency_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: ChildSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductChildItemListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('force_all').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    product_id: z.string().exactOptional(),
    product_ids: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    currency_id: z.string().exactOptional(),
    avail_sale: z.stringbool().exactOptional(),
    report_request_id: z.string().exactOptional(),
    disable_report_cache: z.stringbool().default(false).exactOptional(),
  }),
  response: ModelResponseProductChildItemListSchema,
})

export const getProductCountJsonHandler = defineHandler({
  query: z.object({
    category_id: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    avail_view: z.stringbool().exactOptional(),
    avail_sale: z.stringbool().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    product_ids: z.string().exactOptional(),
    report_request_id: z.string().exactOptional(),
    disable_report_cache: z.stringbool().default(false).exactOptional(),
    brand_name: z.string().exactOptional(),
    product_attributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ products_count: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductCurrencyAddJsonHandler = defineHandler({
  query: z.object({
    iso3: z.string(),
    rate: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
    name: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
    symbol_left: z.string().exactOptional(),
    symbol_right: z.string().exactOptional(),
    default: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    result: z.object({ currency_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductCurrencyListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('name,iso3,default,avail').exactOptional(),
    page_cursor: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
    default: z.stringbool().exactOptional(),
    avail: z.stringbool().exactOptional(),
  }),
  response: z.object({
    result: z.object({ currency: z.array(CurrencySchema).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteProductDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string() }),
  response: z.object({
    result: z.object({ delete_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductFieldsJsonHandler = defineHandler({
  response: z.object({
    result: z.object({}).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductFindJsonHandler = defineHandler({
  query: z.object({
    find_value: z.string(),
    find_where: z.string().default('name').exactOptional(),
    find_params: z.string().default('whole_words').exactOptional(),
    find_what: z.string().default('product').exactOptional(),
    lang_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        product: z
          .array(
            z.object({
              description: z.string().exactOptional(),
              id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              price: z.number().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductImageAddJsonHandler = defineHandler({
  json: ProductImageAddSchema,
  response: z.object({
    result: z
      .object({ id: z.string().exactOptional(), image_path: z.string().exactOptional() })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteProductImageDeleteJsonHandler = defineHandler({
  query: z.object({ product_id: z.string(), id: z.string(), store_id: z.string().exactOptional() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putProductImageUpdateJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    image_name: z.string().exactOptional(),
    type: z.string().default('additional').exactOptional(),
    label: z.string().exactOptional(),
    position: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    id: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    hidden: z.stringbool().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductInfoJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    currency_id: z.string().exactOptional(),
    report_request_id: z.string().exactOptional(),
    disable_report_cache: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({
    result: ProductSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductListJsonHandler = defineHandler({
  query: z.object({
    page_cursor: z.string().exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    category_id: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    avail_view: z.stringbool().exactOptional(),
    avail_sale: z.stringbool().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    currency_id: z.string().exactOptional(),
    product_ids: z.string().exactOptional(),
    since_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    report_request_id: z.string().exactOptional(),
    disable_report_cache: z.stringbool().default(false).exactOptional(),
    sort_by: z.string().default('id').exactOptional(),
    sort_direction: z.string().default('asc').exactOptional(),
    sku: z.string().exactOptional(),
    disable_cache: z.stringbool().default(false).exactOptional(),
    brand_name: z.string().exactOptional(),
    product_attributes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: ModelResponseProductListSchema,
})

export const postProductManufacturerAddJsonHandler = defineHandler({
  query: z.object({ product_id: z.string(), manufacturer: z.string() }),
  response: z.object({
    result: z.object({ manufacturer_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductOptionAddJsonHandler = defineHandler({
  query: z.object({
    name: z.string(),
    type: z.enum([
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
    product_id: z.string().exactOptional(),
    default_option_value: z.string().exactOptional(),
    option_values: z.string().exactOptional(),
    description: z.string().exactOptional(),
    avail: z.stringbool().default(true).exactOptional(),
    sort_order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    required: z.stringbool().default(false).exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        option_id: z.string().exactOptional(),
        product_option_id: z.string().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductOptionAssignJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    option_id: z.string(),
    required: z.stringbool().default(false).exactOptional(),
    sort_order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    option_values: z.string().exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ product_option_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductOptionListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,name,description').exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
    product_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ option: z.array(ProductOptionSchema).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductOptionValueAddJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    option_id: z.string(),
    option_value: z.string(),
    sort_order: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ option_value_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductOptionValueAssignJsonHandler = defineHandler({
  query: z.object({
    product_option_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    option_value_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    clear_cache: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ product_option_value_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putProductOptionValueUpdateJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    option_id: z.string(),
    option_value_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    option_value: z.string(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductPriceAddJsonHandler = defineHandler({
  json: ProductPriceAddSchema,
  response: z.object({
    result: z.object({ status: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteProductPriceDeleteJsonHandler = defineHandler({
  query: z.object({ product_id: z.string(), group_prices: z.string().exactOptional() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putProductPriceUpdateJsonHandler = defineHandler({
  json: ProductPriceUpdateSchema,
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductReviewListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    page_cursor: z.string().exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    product_id: z.string(),
    ids: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    status: z.string().exactOptional(),
    params: z
      .string()
      .default(
        'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
      )
      .exactOptional(),
    exclude: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        reviews: z.array(ProductReviewSchema).exactOptional(),
        total_count: z.int().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductStoreAssignJsonHandler = defineHandler({
  query: z.object({ product_id: z.string(), store_id: z.string() }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductTaxAddJsonHandler = defineHandler({
  json: ProductTaxAddSchema,
  response: z.object({
    result: z.object({ tax_class_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putProductUpdateJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    model: z.string().exactOptional(),
    old_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    special_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sprice_create: z.string().exactOptional(),
    sprice_expire: z.string().exactOptional(),
    cost_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    retail_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    weight: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    increase_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    reduce_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    warehouse_id: z.string().exactOptional(),
    reserve_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    manage_stock: z.stringbool().exactOptional(),
    backorder_status: z.string().exactOptional(),
    name: z.string().exactOptional(),
    sku: z.string().exactOptional(),
    visible: z.string().exactOptional(),
    manufacturer: z.string().exactOptional(),
    manufacturer_id: z.string().exactOptional(),
    categories_ids: z.string().exactOptional(),
    description: z.string().exactOptional(),
    short_description: z.string().exactOptional(),
    meta_title: z.string().exactOptional(),
    meta_keywords: z.string().exactOptional(),
    meta_description: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    in_stock: z.stringbool().exactOptional(),
    status: z.string().exactOptional(),
    seo_url: z.string().exactOptional(),
    report_request_id: z.string().exactOptional(),
    disable_report_cache: z.stringbool().default(false).exactOptional(),
    reindex: z.stringbool().default(true).exactOptional(),
    tags: z.string().exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
    gtin: z.string().exactOptional(),
    taxable: z.stringbool().default(true).exactOptional(),
    product_class: z.string().exactOptional(),
    height: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    length: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    width: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    harmonized_system_code: z.string().exactOptional(),
    country_of_origin: z.string().exactOptional(),
    search_keywords: z.string().exactOptional(),
    barcode: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductVariantAddJsonHandler = defineHandler({
  json: ProductVariantAddSchema,
  response: z.object({
    result: z.object({ product_variant_id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductVariantCountJsonHandler = defineHandler({
  query: z.object({
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    category_id: z.string().exactOptional(),
    product_id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ variants_count: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteProductVariantDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string(), product_id: z.string() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductVariantImageAddJsonHandler = defineHandler({
  json: ProductVariantImageAddSchema,
  response: z.object({
    result: z
      .object({ id: z.string().exactOptional(), image_path: z.string().exactOptional() })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteProductVariantImageDeleteJsonHandler = defineHandler({
  query: z.object({
    product_id: z.string(),
    product_variant_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductVariantInfoJsonHandler = defineHandler({
  query: z.object({
    params: z.string().default('id,name,description,price').exactOptional(),
    exclude: z.string().exactOptional(),
    id: z.string(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: ProductSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getProductVariantListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    params: z.string().default('id,name,description,price').exactOptional(),
    exclude: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    category_id: z.string().exactOptional(),
    product_id: z.string().exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ variant: z.array(ProductSchema).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postProductVariantPriceAddJsonHandler = defineHandler({
  json: ProductVariantPriceAddSchema,
  response: z.object({
    result: z.object({ status: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteProductVariantPriceDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string(), group_prices: z.string().exactOptional() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putProductVariantPriceUpdateJsonHandler = defineHandler({
  json: ProductVariantPriceUpdateSchema,
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putProductVariantUpdateJsonHandler = defineHandler({
  query: z.object({
    store_id: z.string().exactOptional(),
    id: z.string(),
    product_id: z.string(),
    warehouse_id: z.string().exactOptional(),
    reserve_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    increase_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    reduce_quantity: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    special_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    retail_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    old_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cost_price: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sprice_create: z.string().exactOptional(),
    sprice_expire: z.string().exactOptional(),
    manage_stock: z.stringbool().exactOptional(),
    in_stock: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    sku: z.string().exactOptional(),
    meta_title: z.string().exactOptional(),
    meta_description: z.string().exactOptional(),
    meta_keywords: z.string().exactOptional(),
    short_description: z.string().exactOptional(),
    visible: z.string().exactOptional(),
    status: z.string().exactOptional(),
    backorder_status: z.string().exactOptional(),
    weight: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    barcode: z.string().exactOptional(),
    reindex: z.stringbool().default(true).exactOptional(),
    taxable: z.stringbool().default(true).exactOptional(),
    options: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    harmonized_system_code: z.string().exactOptional(),
    country_of_origin: z.string().exactOptional(),
    width: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    height: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    length: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    gtin: z.string().exactOptional(),
    clear_cache: z.stringbool().default(true).exactOptional(),
    lang_id: z.string().exactOptional(),
    model: z.string().exactOptional(),
    available_for_sale: z.stringbool().default(true).exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getSubscriberListJsonHandler = defineHandler({
  query: z.object({
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    subscribed: z.stringbool().exactOptional(),
    store_id: z.string().exactOptional(),
    email: z.string().exactOptional(),
    params: z.string().default('force_all').exactOptional(),
    exclude: z.string().exactOptional(),
    created_from: z.string().exactOptional(),
    created_to: z.string().exactOptional(),
    modified_from: z.string().exactOptional(),
    modified_to: z.string().exactOptional(),
    page_cursor: z.string().exactOptional(),
    response_fields: z.string().exactOptional(),
  }),
  response: z.object({
    result: z
      .object({
        subscribers: z.array(SubscriberSchema).exactOptional(),
        total_count: z.int().exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getTaxClassInfoJsonHandler = defineHandler({
  query: z.object({
    tax_class_id: z.string(),
    store_id: z.string().exactOptional(),
    lang_id: z.string().exactOptional(),
    params: z.string().default('tax_class_id,name,avail').exactOptional(),
    response_fields: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
  }),
  response: z.object({
    result: TaxClassSchema.exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getWebhookCountJsonHandler = defineHandler({
  query: z.object({
    entity: z.string().exactOptional(),
    action: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
  }),
  response: z.object({
    result: z.object({ webhook_count: z.int().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const postWebhookCreateJsonHandler = defineHandler({
  query: z.object({
    entity: z.string(),
    action: z.string(),
    callback: z.string().exactOptional(),
    label: z.string().exactOptional(),
    fields: z.string().default('force_all').exactOptional(),
    active: z.stringbool().default(true).exactOptional(),
    store_id: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ id: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const deleteWebhookDeleteJsonHandler = defineHandler({
  query: z.object({ id: z.string() }),
  response: z.object({
    result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getWebhookEventsJsonHandler = defineHandler({
  response: z.object({
    result: z
      .object({
        events: z
          .array(
            z.object({
              action: z.string().exactOptional(),
              entity: z.string().exactOptional(),
              webhook_name: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const getWebhookListJsonHandler = defineHandler({
  query: z.object({
    params: z.string().default('id,entity,action,callback').exactOptional(),
    start: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(0)
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    entity: z.string().exactOptional(),
    action: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    ids: z.string().exactOptional(),
  }),
  response: z.object({
    result: z.object({ webhook: z.array(WebhookSchema).exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})

export const putWebhookUpdateJsonHandler = defineHandler({
  query: z.object({
    id: z.string(),
    callback: z.string().exactOptional(),
    label: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
  }),
  response: z.object({
    result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
    return_code: z.int().exactOptional(),
    return_message: z.string().exactOptional(),
  }),
})
