import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const A2CDateTimeSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    format: v.string(),
    value: v.string(),
  }),
)

export type A2CDateTime = v.InferOutput<typeof A2CDateTimeSchema>

export const AccountCartAddSchema = v.object({
  '3dcart_access_token': v.optional(v.pipe(v.string(), v.description('3DCart Token'))),
  '3dcart_private_key': v.optional(v.pipe(v.string(), v.description('3DCart Private Key'))),
  '3dcartapi_api_key': v.optional(v.pipe(v.string(), v.description('3DCart API Key'))),
  amazon_access_key_id: v.optional(v.pipe(v.string(), v.description('Amazon Secret Key Id'))),
  amazon_access_token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'MWS Auth Token. Access token authorizing the app to access resources on behalf of a user',
      ),
    ),
  ),
  amazon_marketplaces_ids: v.optional(
    v.pipe(v.string(), v.description('Amazon Marketplace IDs comma separated string')),
  ),
  amazon_secret_key: v.optional(v.pipe(v.string(), v.description('Amazon Secret Key'))),
  amazon_seller_id: v.optional(
    v.pipe(v.string(), v.description('Amazon Seller ID (Merchant token)')),
  ),
  amazon_sp_api_environment: v.pipe(
    v.optional(v.string(), 'production'),
    v.description('Amazon SP API environment'),
  ),
  amazon_sp_aws_region: v.pipe(
    v.picklist(['eu-west-1', 'us-east-1', 'us-west-2']),
    v.description('Amazon AWS Region'),
  ),
  amazon_sp_aws_role_arn: v.pipe(v.string(), v.description('Amazon AWS Role ARN')),
  amazon_sp_aws_user_key_id: v.pipe(v.string(), v.description('Amazon AWS user access key ID')),
  amazon_sp_aws_user_secret: v.pipe(v.string(), v.description('Amazon AWS user secret access key')),
  amazon_sp_client_id: v.pipe(v.string(), v.description('Amazon SP API app client id')),
  amazon_sp_client_secret: v.pipe(v.string(), v.description('Amazon SP API app client secret')),
  amazon_sp_refresh_token: v.pipe(v.string(), v.description('Amazon SP API OAuth refresh token')),
  aspdotnetstorefront_api_pass: v.optional(
    v.pipe(v.string(), v.description('AspDotNetStorefront API Password')),
  ),
  aspdotnetstorefront_api_user: v.optional(
    v.pipe(
      v.string(),
      v.description("It's a AspDotNetStorefront account for which API is available"),
    ),
  ),
  bigcommerceapi_access_token: v.optional(
    v.pipe(
      v.string(),
      v.description('Access token authorizing the app to access resources on behalf of a user'),
    ),
  ),
  bigcommerceapi_admin_account: v.optional(
    v.pipe(v.string(), v.description("It's a BigCommerce account for which API is enabled")),
  ),
  bigcommerceapi_api_key: v.optional(v.pipe(v.string(), v.description('Bigcommerce API Key'))),
  bigcommerceapi_api_path: v.optional(v.pipe(v.string(), v.description('BigCommerce API URL'))),
  bigcommerceapi_client_id: v.optional(
    v.pipe(v.string(), v.description('Client ID of the requesting app')),
  ),
  bigcommerceapi_context: v.optional(
    v.pipe(v.string(), v.description('API Path section unique to the store')),
  ),
  bridge_url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This parameter allows to set up store with custom bridge url (also you must use store_root parameter if a bridge folder is not in the root folder of the store)',
      ),
    ),
  ),
  cart_id: v.pipe(
    v.picklist([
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
    v.description('Store’s identifier which you can get from cart_list method'),
  ),
  commercehq_api_key: v.optional(v.pipe(v.string(), v.description('CommerceHQ api key'))),
  commercehq_api_password: v.optional(v.pipe(v.string(), v.description('CommerceHQ api password'))),
  db_tables_prefix: v.optional(v.pipe(v.string(), v.description('DB tables prefix'))),
  demandware_api_password: v.optional(v.pipe(v.string(), v.description('Demandware api password'))),
  demandware_client_id: v.optional(v.pipe(v.string(), v.description('Demandware client id'))),
  demandware_user_name: v.optional(v.pipe(v.string(), v.description('Demandware user name'))),
  demandware_user_password: v.optional(
    v.pipe(v.string(), v.description('Demandware user password')),
  ),
  ebay_access_token: v.optional(
    v.pipe(v.string(), v.description('Used to authenticate API requests.')),
  ),
  ebay_client_id: v.optional(v.pipe(v.string(), v.description('Application ID (AppID).'))),
  ebay_client_secret: v.optional(
    v.pipe(v.string(), v.description('Shared Secret from eBay application')),
  ),
  ebay_environment: v.pipe(v.optional(v.string(), 'production'), v.description('eBay environment')),
  ebay_refresh_token: v.optional(
    v.pipe(v.string(), v.description('Used to renew the access token.')),
  ),
  ebay_runame: v.optional(
    v.pipe(v.string(), v.description('The RuName value that eBay assigns to your application.')),
  ),
  ebay_site_id: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('eBay global ID'),
  ),
  ecwid_acess_token: v.optional(
    v.pipe(
      v.string(),
      v.description('Access token authorizing the app to access resources on behalf of a user'),
    ),
  ),
  ecwid_store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  etsy_access_token: v.optional(
    v.pipe(
      v.string(),
      v.description('Access token authorizing the app to access resources on behalf of a user'),
    ),
  ),
  etsy_client_id: v.pipe(v.string(), v.description('Etsy Client Id')),
  etsy_keystring: v.optional(v.pipe(v.string(), v.description('Etsy keystring'))),
  etsy_refresh_token: v.pipe(v.string(), v.description('Etsy Refresh token')),
  etsy_shared_secret: v.optional(v.pipe(v.string(), v.description('Etsy shared secret'))),
  etsy_token_secret: v.optional(
    v.pipe(
      v.string(),
      v.description('Secret token authorizing the app to access resources on behalf of a user'),
    ),
  ),
  ftp_host: v.optional(v.pipe(v.string(), v.description('FTP connection host'))),
  ftp_password: v.optional(v.pipe(v.string(), v.description('FTP Password'))),
  ftp_port: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description('FTP Port'))),
  ftp_store_dir: v.optional(v.pipe(v.string(), v.description('FTP Store dir'))),
  ftp_user: v.optional(v.pipe(v.string(), v.description('FTP User'))),
  hybris_client_id: v.optional(
    v.pipe(v.string(), v.description('Omni Commerce Connector Client ID')),
  ),
  hybris_client_secret: v.optional(
    v.pipe(v.string(), v.description('Omni Commerce Connector Client Secret')),
  ),
  hybris_password: v.optional(v.pipe(v.string(), v.description('User password'))),
  hybris_username: v.optional(v.pipe(v.string(), v.description('User Name'))),
  hybris_websites: v.optional(
    v.pipe(
      v.pipe(
        v.array(
          v.object({
            storeIds: v.pipe(v.array(v.string()), v.minLength(1)),
            uid: v.string(),
            url: v.string(),
          }),
        ),
        v.minLength(1),
      ),
      v.description('Websites to stores mapping data'),
    ),
  ),
  lightspeed_api_key: v.optional(v.pipe(v.string(), v.description('LightSpeed api key'))),
  lightspeed_api_secret: v.optional(v.pipe(v.string(), v.description('LightSpeed api secret'))),
  magento_access_token: v.optional(v.pipe(v.string(), v.description('Magento Access Token'))),
  magento_consumer_key: v.optional(v.pipe(v.string(), v.description('Magento Consumer Key'))),
  magento_consumer_secret: v.optional(v.pipe(v.string(), v.description('Magento Consumer Secret'))),
  magento_token_secret: v.optional(v.pipe(v.string(), v.description('Magento Token Secret'))),
  mercado_libre_app_id: v.optional(v.pipe(v.string(), v.description('Mercado Libre App ID'))),
  mercado_libre_app_secret_key: v.optional(
    v.pipe(v.string(), v.description('Mercado Libre App Secret Key')),
  ),
  mercado_libre_refresh_token: v.optional(
    v.pipe(v.string(), v.description('Mercado Libre Refresh Token')),
  ),
  neto_api_key: v.optional(v.pipe(v.string(), v.description('Neto API Key'))),
  neto_api_username: v.optional(v.pipe(v.string(), v.description('Neto User Name'))),
  prestashop_webservice_key: v.optional(
    v.pipe(v.string(), v.description('Prestashop webservice key')),
  ),
  shopify_access_token: v.optional(
    v.pipe(
      v.string(),
      v.description('Access token authorizing the app to access resources on behalf of a user'),
    ),
  ),
  shopify_api_key: v.optional(v.pipe(v.string(), v.description('Shopify API Key'))),
  shopify_api_password: v.optional(v.pipe(v.string(), v.description('Shopify API Password'))),
  shopify_shared_secret: v.optional(v.pipe(v.string(), v.description('Shared secret'))),
  shopware_access_key: v.optional(v.pipe(v.string(), v.description('Shopware access key'))),
  shopware_api_key: v.optional(v.pipe(v.string(), v.description('Shopware api key'))),
  shopware_api_secret: v.optional(
    v.pipe(v.string(), v.description('Shopware client secret access key')),
  ),
  squarespace_api_key: v.optional(v.pipe(v.string(), v.description('Squarespace API Key'))),
  store_key: v.optional(
    v.pipe(v.string(), v.description('Set this parameter if bridge is already uploaded to store')),
  ),
  store_root: v.optional(
    v.pipe(
      v.string(),
      v.description('Absolute path to the store root directory (used with "bridge_url" parameter)'),
    ),
  ),
  store_url: v.pipe(
    v.string(),
    v.description('A web address of a store that you would like to connect to API2Cart'),
  ),
  validate_version: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Specify if api2cart should validate cart version'),
  ),
  verify: v.pipe(
    v.optional(v.boolean(), true),
    v.description("Enables or disables cart's verification"),
  ),
  volusion_login: v.optional(
    v.pipe(v.string(), v.description("It's a Volusion account for which API is enabled")),
  ),
  volusion_password: v.optional(v.pipe(v.string(), v.description('Volusion API Password'))),
  walmart_channel_type: v.optional(
    v.pipe(v.string(), v.description('Walmart WM_CONSUMER.CHANNEL.TYPE header')),
  ),
  walmart_client_id: v.optional(v.pipe(v.string(), v.description('Walmart client ID'))),
  walmart_client_secret: v.optional(v.pipe(v.string(), v.description('Walmart client secret'))),
  walmart_environment: v.pipe(
    v.optional(v.string(), 'production'),
    v.description('Walmart environment'),
  ),
  wc_consumer_key: v.optional(v.pipe(v.string(), v.description('Woocommerce consumer key'))),
  wc_consumer_secret: v.optional(v.pipe(v.string(), v.description('Woocommerce consumer secret'))),
  wix_app_id: v.optional(v.pipe(v.string(), v.description('Wix App ID'))),
  wix_app_secret_key: v.optional(v.pipe(v.string(), v.description('Wix App Secret Key'))),
  wix_refresh_token: v.optional(v.pipe(v.string(), v.description('Wix refresh token'))),
  zid_access_token: v.optional(v.pipe(v.string(), v.description('Zid Access Token'))),
  zid_authorization: v.optional(v.pipe(v.string(), v.description('Zid Authorization'))),
  zid_client_id: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Zid Client ID')),
  ),
  zid_client_secret: v.optional(v.pipe(v.string(), v.description('Zid Client Secret'))),
  zid_refresh_token: v.optional(v.pipe(v.string(), v.description('Zid refresh token'))),
})

export type AccountCartAdd = v.InferOutput<typeof AccountCartAddSchema>

export const BaseCustomerSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    email: v.string(),
    first_name: v.string(),
    id: v.string(),
    last_name: v.string(),
    phone: v.string(),
  }),
)

export type BaseCustomer = v.InferOutput<typeof BaseCustomerSchema>

export const BasketItemOptionSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    used_in_combination: v.boolean(),
    value: v.string(),
    value_id: v.string(),
  }),
)

export type BasketItemOption = v.InferOutput<typeof BasketItemOptionSchema>

export const BasketItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    options: v.array(BasketItemOptionSchema),
    parent_id: v.string(),
    price: v.number(),
    product_id: v.string(),
    quantity: v.number(),
    sku: v.string(),
    tax: v.number(),
    variant_id: v.string(),
    weight: v.number(),
    weight_unit: v.string(),
  }),
)

export type BasketItem = v.InferOutput<typeof BasketItemSchema>

export const CurrencySchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    avail: v.boolean(),
    custom_fields: v.object({}),
    default: v.boolean(),
    id: v.string(),
    iso3: v.string(),
    name: v.string(),
    rate: v.number(),
    symbol_left: v.string(),
    symbol_right: v.string(),
  }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const BasketSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    basket_products: v.array(BasketItemSchema),
    basket_url: v.string(),
    created_at: A2CDateTimeSchema,
    currency: CurrencySchema,
    custom_fields: v.object({}),
    customer: BaseCustomerSchema,
    id: v.string(),
    modified_at: A2CDateTimeSchema,
  }),
)

export type Basket = v.InferOutput<typeof BasketSchema>

export const BasketLiveShippingServiceSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    callback: v.string(),
    callback_err_cnt: v.pipe(v.number(), v.integer()),
    custom_fields: v.object({}),
    enabled_on_store: v.boolean(),
    id: v.string(),
    name: v.string(),
  }),
)

export type BasketLiveShippingService = v.InferOutput<typeof BasketLiveShippingServiceSchema>

export const ImageSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    alt: v.string(),
    avail: v.boolean(),
    create_at: A2CDateTimeSchema,
    custom_fields: v.object({}),
    file_name: v.string(),
    http_path: v.string(),
    id: v.string(),
    'mime-type': v.string(),
    modified_at: A2CDateTimeSchema,
    size: v.pipe(v.number(), v.integer()),
    sort_order: v.pipe(v.number(), v.integer()),
    type: v.string(),
  }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const BrandSchema = v.partial(
  v.object({
    active: v.boolean(),
    additional_fields: v.object({}),
    created_time: v.string(),
    custom_fields: v.object({}),
    full_description: v.string(),
    id: v.string(),
    images: v.array(ImageSchema),
    meta_description: v.string(),
    meta_keywords: v.string(),
    meta_title: v.string(),
    modified_time: v.string(),
    name: v.string(),
    short_description: v.string(),
    stores_ids: v.array(v.string()),
    url: v.string(),
  }),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const OrderShippingMethodSchema = v.partial(
  v.object({ additional_fields: v.object({}), custom_fields: v.object({}), name: v.string() }),
)

export type OrderShippingMethod = v.InferOutput<typeof OrderShippingMethodSchema>

export const CarrierSchema = v.partial(
  v.object({
    active: v.boolean(),
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    shipping_methods: v.array(OrderShippingMethodSchema),
  }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const CartShippingZoneSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    country: v.string(),
    country_iso2_codes: v.array(v.string()),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
  }),
)

export type CartShippingZone = v.InferOutput<typeof CartShippingZoneSchema>

export const CartChannelSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    is_enabled: v.boolean(),
    name: v.string(),
    platform: v.string(),
  }),
)

export type CartChannel = v.InferOutput<typeof CartChannelSchema>

export const LanguageSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    iso_code: v.string(),
    name: v.string(),
  }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const InfoSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    city: v.string(),
    country: v.string(),
    custom_fields: v.object({}),
    email: v.string(),
    owner: v.string(),
    phone: v.string(),
    state: v.string(),
    state_code: v.string(),
    street_address: v.string(),
    street_address_line_2: v.string(),
    zip_code: v.string(),
  }),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const CartStoreInfoSchema = v.partial(
  v.object({
    active: v.boolean(),
    additional_fields: v.object({}),
    carrier_info: v.array(CarrierSchema),
    channels: v.array(CartChannelSchema),
    country: v.string(),
    currency: CurrencySchema,
    custom_fields: v.object({}),
    default_warehouse_id: v.string(),
    dimension_unit: v.string(),
    language: v.string(),
    multi_store_url: v.string(),
    name: v.string(),
    prices_include_tax: v.boolean(),
    root_category_id: v.string(),
    store_currencies: v.array(CurrencySchema),
    store_id: v.string(),
    store_languages: v.array(LanguageSchema),
    store_owner_info: InfoSchema,
    timezone: v.string(),
    weight_unit: v.string(),
  }),
)

export type CartStoreInfo = v.InferOutput<typeof CartStoreInfoSchema>

export const CountrySchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code2: v.string(),
    code3: v.string(),
    custom_fields: v.object({}),
    name: v.string(),
  }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const StateSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    custom_fields: v.object({}),
    name: v.string(),
  }),
)

export type State = v.InferOutput<typeof StateSchema>

export const CustomerAddressSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    address1: v.string(),
    address2: v.string(),
    city: v.string(),
    company: v.string(),
    country: CountrySchema,
    custom_fields: v.object({}),
    default: v.boolean(),
    fax: v.string(),
    first_name: v.string(),
    gender: v.string(),
    id: v.string(),
    last_name: v.string(),
    phone: v.string(),
    postcode: v.string(),
    region: v.string(),
    state: StateSchema,
    type: v.string(),
    website: v.string(),
  }),
)

export type CustomerAddress = v.InferOutput<typeof CustomerAddressSchema>

export const CartWarehouseSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    address: CustomerAddressSchema,
    avail: v.boolean(),
    carriers_ids: v.array(v.string()),
    custom_fields: v.object({}),
    description: v.string(),
    id: v.string(),
    name: v.string(),
    stores_ids: v.array(v.string()),
  }),
)

export type CartWarehouse = v.InferOutput<typeof CartWarehouseSchema>

export const CartSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    db_prefix: v.string(),
    name: v.string(),
    shipping_zones: v.array(CartShippingZoneSchema),
    stores_info: v.array(CartStoreInfoSchema),
    url: v.string(),
    version: v.string(),
    warehouses: v.array(CartWarehouseSchema),
  }),
)

export type Cart = v.InferOutput<typeof CartSchema>

export const CartConfigUpdateSchema = v.partial(
  v.object({
    custom_fields: v.pipe(
      v.object({}),
      v.description('This parameter sets the list of params to the shopping cart.'),
    ),
    db_tables_prefix: v.pipe(
      v.string(),
      v.description(
        'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
      ),
    ),
    store_id: v.pipe(v.string(), v.description('Store Id')),
  }),
)

export type CartConfigUpdate = v.InferOutput<typeof CartConfigUpdateSchema>

export const CartCouponAddSchema = v.object({
  action_amount: v.pipe(v.number(), v.description('Defines the discount amount value.')),
  action_apply_to: v.pipe(
    v.picklist(['order_total', 'item_price', 'shipping']),
    v.description('Defines where discount should be applied'),
  ),
  action_condition_entity: v.optional(
    v.pipe(v.string(), v.description('Defines entity for action condition.')),
  ),
  action_condition_key: v.optional(
    v.pipe(v.string(), v.description('Defines entity attribute code for action condition.')),
  ),
  action_condition_operator: v.optional(
    v.pipe(v.string(), v.description('Defines condition operator.')),
  ),
  action_condition_value: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines condition attribute value/s. Can be comma separated string.'),
    ),
  ),
  action_scope: v.pipe(
    v.picklist(['order', 'matching_items']),
    v.description(
      'Specify how discount should be applied. If scope=matching_items, then discount will be applied to each of the items that match action conditions. Scope order means that discount will be applied once.',
    ),
  ),
  action_type: v.pipe(v.picklist(['percent', 'fixed']), v.description('Coupon discount type')),
  code: v.pipe(v.string(), v.description('Coupon code')),
  codes: v.optional(v.pipe(v.array(v.string()), v.description('Entity codes'))),
  date_end: v.optional(
    v.pipe(v.string(), v.description('Defines when discount code will be expired.')),
  ),
  date_start: v.pipe(
    v.optional(v.string(), 'now'),
    v.description('Defines when discount code will be available.'),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Coupon name'))),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  usage_limit: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Usage limit for coupon.')),
  ),
  usage_limit_per_customer: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Usage limit per customer.')),
  ),
})

export type CartCouponAdd = v.InferOutput<typeof CartCouponAddSchema>

export const CartMetaDataSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    key: v.string(),
    namespace: v.string(),
    value: v.string(),
  }),
)

export type CartMetaData = v.InferOutput<typeof CartMetaDataSchema>

type CouponConditionType = {
  additional_fields?: { [key: string]: unknown } | undefined
  custom_fields?: { [key: string]: unknown } | undefined
  entity?: string | undefined
  id?: string | undefined
  key?: string | undefined
  logic_operator?: string | undefined
  match_items?: string | undefined
  operator?: string | undefined
  'sub-conditions'?: CouponConditionType[] | undefined
  value?: string | undefined
}

export const CouponConditionSchema: v.GenericSchema<CouponConditionType> = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    entity: v.string(),
    id: v.string(),
    key: v.string(),
    logic_operator: v.string(),
    match_items: v.string(),
    operator: v.string(),
    'sub-conditions': v.array(v.lazy(() => CouponConditionSchema)),
    value: v.string(),
  }),
)

export type CouponCondition = v.InferOutput<typeof CouponConditionSchema>

export const CatalogPriceRuleActionSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    apply_to: v.string(),
    conditions: v.array(CouponConditionSchema),
    currency_code: v.string(),
    custom_fields: v.object({}),
    include_tax: v.boolean(),
    quantity: v.number(),
    scope: v.string(),
    type: v.string(),
    value: v.number(),
  }),
)

export type CatalogPriceRuleAction = v.InferOutput<typeof CatalogPriceRuleActionSchema>

export const CatalogPriceRuleSchema = v.partial(
  v.object({
    actions: v.array(CatalogPriceRuleActionSchema),
    additional_fields: v.object({}),
    avail: v.boolean(),
    conditions: v.array(CouponConditionSchema),
    created_time: A2CDateTimeSchema,
    custom_fields: v.object({}),
    date_end: A2CDateTimeSchema,
    date_start: A2CDateTimeSchema,
    description: v.string(),
    gid: v.string(),
    id: v.string(),
    name: v.string(),
    short_description: v.string(),
    type: v.string(),
    usage_count: v.number(),
    uses_per_order_limit: v.pipe(v.number(), v.integer()),
  }),
)

export type CatalogPriceRule = v.InferOutput<typeof CatalogPriceRuleSchema>

export const CategorySchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    avail: v.boolean(),
    created_at: A2CDateTimeSchema,
    custom_fields: v.object({}),
    description: v.string(),
    id: v.string(),
    images: v.array(ImageSchema),
    keywords: v.string(),
    meta_description: v.string(),
    meta_title: v.string(),
    modified_at: A2CDateTimeSchema,
    name: v.string(),
    parent_id: v.string(),
    path: v.string(),
    seo_url: v.string(),
    short_description: v.string(),
    sort_order: v.pipe(v.number(), v.integer()),
    stores_ids: v.array(v.string()),
  }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ProductAdvancedPriceSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    avail: v.boolean(),
    custom_fields: v.object({}),
    expire_time: A2CDateTimeSchema,
    group_id: v.string(),
    id: v.string(),
    quantity_from: v.number(),
    start_time: A2CDateTimeSchema,
    value: v.number(),
  }),
)

export type ProductAdvancedPrice = v.InferOutput<typeof ProductAdvancedPriceSchema>

export const ProductChildItemCombinationSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    option_id: v.string(),
    option_value_id: v.string(),
  }),
)

export type ProductChildItemCombination = v.InferOutput<typeof ProductChildItemCombinationSchema>

export const ProductInventorySchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    in_stock: v.boolean(),
    priority: v.pipe(v.number(), v.integer()),
    quantity: v.number(),
    warehouse_id: v.string(),
  }),
)

export type ProductInventory = v.InferOutput<typeof ProductInventorySchema>

export const ChildSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    advanced_price: v.array(ProductAdvancedPriceSchema),
    allow_backorders: v.boolean(),
    avail_for_sale: v.boolean(),
    combination: v.array(ProductChildItemCombinationSchema),
    cost_price: v.number(),
    created_time: A2CDateTimeSchema,
    custom_fields: v.object({}),
    default_price: v.number(),
    default_qty_in_pack: v.number(),
    dimensions_unit: v.string(),
    ean: v.string(),
    full_description: v.string(),
    gtin: v.string(),
    height: v.number(),
    id: v.string(),
    images: v.array(ImageSchema),
    in_stock: v.boolean(),
    inventory: v.array(ProductInventorySchema),
    inventory_level: v.number(),
    is_qty_in_pack_fixed: v.boolean(),
    isbn: v.string(),
    length: v.number(),
    list_price: v.number(),
    manage_stock: v.boolean(),
    meta_description: v.string(),
    meta_keywords: v.string(),
    meta_title: v.string(),
    min_quantity: v.number(),
    modified_time: A2CDateTimeSchema,
    mpn: v.string(),
    name: v.string(),
    parent_id: v.string(),
    short_description: v.string(),
    sku: v.string(),
    sort_order: v.pipe(v.number(), v.integer()),
    tax_class_id: v.string(),
    upc: v.string(),
    weight: v.number(),
    weight_unit: v.string(),
    wholesale_price: v.number(),
    width: v.number(),
  }),
)

export type Child = v.InferOutput<typeof ChildSchema>

export const CouponActionSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    amount: v.number(),
    apply_to: v.string(),
    conditions: v.array(CouponConditionSchema),
    currency_code: v.string(),
    custom_fields: v.object({}),
    discount_quantity_step: v.pipe(v.number(), v.integer()),
    discounted_quantity: v.number(),
    include_tax: v.boolean(),
    logic_operator: v.string(),
    scope: v.string(),
    type: v.string(),
  }),
)

export type CouponAction = v.InferOutput<typeof CouponActionSchema>

export const CouponCodeSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    custom_fields: v.object({}),
    id: v.string(),
    used_times: v.pipe(v.number(), v.integer()),
  }),
)

export type CouponCode = v.InferOutput<typeof CouponCodeSchema>

export const CouponHistorySchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    amount: v.number(),
    custom_fields: v.object({}),
    order_id: v.string(),
  }),
)

export type CouponHistory = v.InferOutput<typeof CouponHistorySchema>

export const CouponSchema = v.partial(
  v.object({
    actions: v.array(CouponActionSchema),
    additional_fields: v.object({}),
    avail: v.boolean(),
    code: v.string(),
    codes: v.array(CouponCodeSchema),
    conditions: v.array(CouponConditionSchema),
    custom_fields: v.object({}),
    date_end: A2CDateTimeSchema,
    date_start: A2CDateTimeSchema,
    description: v.string(),
    id: v.string(),
    logic_operator: v.string(),
    name: v.string(),
    priority: v.pipe(v.number(), v.integer()),
    usage_history: v.array(CouponHistorySchema),
    usage_limit: v.pipe(v.number(), v.integer()),
    usage_limit_per_customer: v.pipe(v.number(), v.integer()),
    used_times: v.pipe(v.number(), v.integer()),
  }),
)

export type Coupon = v.InferOutput<typeof CouponSchema>

export const CustomerGroupSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
  }),
)

export type CustomerGroup = v.InferOutput<typeof CustomerGroupSchema>

export const CustomerSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    address_book: v.array(CustomerAddressSchema),
    birth_day: A2CDateTimeSchema,
    company: v.string(),
    created_time: A2CDateTimeSchema,
    custom_fields: v.object({}),
    email: v.string(),
    fax: v.string(),
    first_name: v.string(),
    gender: v.string(),
    group: v.array(CustomerGroupSchema),
    id: v.string(),
    ip_address: v.string(),
    last_login: A2CDateTimeSchema,
    last_name: v.string(),
    last_order_id: v.string(),
    login: v.string(),
    modified_time: A2CDateTimeSchema,
    news_letter_subscription: v.boolean(),
    orders_count: v.pipe(v.number(), v.integer()),
    phone: v.string(),
    status: v.string(),
    stores_ids: v.array(v.string()),
    website: v.string(),
  }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CustomerAddSchema = v.object({
  address: v.optional(
    v.array(
      v.partial(
        v.object({
          address_book_address1: v.pipe(
            v.string(),
            v.description("Specifies customer's first address in the address book"),
          ),
          address_book_address2: v.pipe(
            v.string(),
            v.description("Specifies customer's second address in the address book"),
          ),
          address_book_city: v.pipe(
            v.string(),
            v.description("Specifies customer's city in the address book"),
          ),
          address_book_company: v.pipe(
            v.string(),
            v.description("Specifies customer's company name in the address book"),
          ),
          address_book_country: v.pipe(v.string(), v.description('ISO code or name of country')),
          address_book_default: v.pipe(
            v.boolean(),
            v.description('Defines whether the address is used by default'),
          ),
          address_book_fax: v.pipe(
            v.string(),
            v.description("Specifies customer's fax in the address book"),
          ),
          address_book_first_name: v.pipe(
            v.string(),
            v.description("Specifies customer's first name in the address book"),
          ),
          address_book_gender: v.pipe(v.string(), v.description("Specifies customer's gender")),
          address_book_last_name: v.pipe(
            v.string(),
            v.description("Specifies customer's last name in the address book"),
          ),
          address_book_phone: v.pipe(
            v.string(),
            v.description("Specifies customer's phone number in the address book"),
          ),
          address_book_postcode: v.pipe(v.string(), v.description("Specifies customer's postcode")),
          address_book_region: v.pipe(v.string(), v.description("Specifies customer's region")),
          address_book_state: v.pipe(v.string(), v.description('ISO code or name of state.')),
          address_book_type: v.pipe(v.string(), v.description("Specifies customer's address type")),
          address_book_website: v.pipe(
            v.string(),
            v.description("Specifies customer's website in the address book"),
          ),
        }),
      ),
    ),
  ),
  birth_day: v.optional(v.pipe(v.string(), v.description("Defines customer's birthday"))),
  company: v.optional(v.pipe(v.string(), v.description("Defines customer's company"))),
  created_time: v.optional(v.pipe(v.string(), v.description("Entity's date creation"))),
  email: v.pipe(v.string(), v.description("Defines customer's email")),
  fax: v.optional(v.pipe(v.string(), v.description("Defines customer's fax"))),
  first_name: v.pipe(v.string(), v.description("Defines customer's first name")),
  gender: v.optional(v.pipe(v.string(), v.description("Defines customer's gender"))),
  group: v.optional(v.pipe(v.string(), v.description('Defines the group where the customer'))),
  last_login: v.optional(v.pipe(v.string(), v.description("Defines customer's last login time"))),
  last_name: v.pipe(v.string(), v.description("Defines customer's last name")),
  login: v.optional(v.pipe(v.string(), v.description("Specifies customer's login name"))),
  modified_time: v.optional(v.pipe(v.string(), v.description("Entity's date modification"))),
  news_letter_subscription: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Defines whether the newsletter subscription is available for the user'),
  ),
  password: v.optional(v.pipe(v.string(), v.description("Defines customer's unique password"))),
  phone: v.optional(v.pipe(v.string(), v.description("Defines customer's phone number"))),
  status: v.pipe(v.optional(v.string(), 'enabled'), v.description("Defines customer's status")),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  website: v.optional(v.pipe(v.string(), v.description('Link to customer website'))),
})

export type CustomerAdd = v.InferOutput<typeof CustomerAddSchema>

export const CustomerAttributeValueSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    value: v.string(),
  }),
)

export type CustomerAttributeValue = v.InferOutput<typeof CustomerAttributeValueSchema>

export const CustomerAttributeSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    attribute_id: v.string(),
    code: v.string(),
    custom_fields: v.object({}),
    name: v.string(),
    type: v.string(),
    values: v.array(CustomerAttributeValueSchema),
  }),
)

export type CustomerAttribute = v.InferOutput<typeof CustomerAttributeSchema>

export const GiftCardSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    amount: v.number(),
    avail_to: v.string(),
    code: v.string(),
    created_at: v.string(),
    currency_code: v.string(),
    custom_fields: v.object({}),
    free_product_ids: v.string(),
    id: v.string(),
    initial_amount: v.number(),
    issuer_email: v.string(),
    issuer_name: v.string(),
    message: v.string(),
    name: v.string(),
    recipient_email: v.string(),
    recipient_name: v.string(),
    status: v.string(),
    type: v.string(),
    usage_history: v.array(CouponHistorySchema),
  }),
)

export type GiftCard = v.InferOutput<typeof GiftCardSchema>

export const PaginationSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    next: v.string(),
    previous: v.string(),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const StoreAttributeSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    custom_fields: v.object({}),
    default_values: v.array(v.string()),
    id: v.string(),
    lang_id: v.string(),
    name: v.string(),
    position: v.pipe(v.number(), v.integer()),
    required: v.boolean(),
    store_id: v.string(),
    system: v.boolean(),
    type: v.string(),
    values: v.array(v.string()),
    visible: v.boolean(),
  }),
)

export type StoreAttribute = v.InferOutput<typeof StoreAttributeSchema>

export const ResponseAttributeListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    attribute: v.array(StoreAttributeSchema),
    attributes_count: v.pipe(v.number(), v.integer()),
    custom_fields: v.object({}),
  }),
)

export type ResponseAttributeListResult = v.InferOutput<typeof ResponseAttributeListResultSchema>

export const ModelResponseAttributeListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseAttributeListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseAttributeList = v.InferOutput<typeof ModelResponseAttributeListSchema>

export const ResponseCartCatalogPriceRulesListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    catalog_price_rules: v.array(CatalogPriceRuleSchema),
    catalog_price_rules_count: v.pipe(v.number(), v.integer()),
    custom_fields: v.object({}),
  }),
)

export type ResponseCartCatalogPriceRulesListResult = v.InferOutput<
  typeof ResponseCartCatalogPriceRulesListResultSchema
>

export const ModelResponseCartCatalogPriceRulesListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCartCatalogPriceRulesListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCartCatalogPriceRulesList = v.InferOutput<
  typeof ModelResponseCartCatalogPriceRulesListSchema
>

export const ResponseCartCouponListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    coupon: v.array(CouponSchema),
    coupon_count: v.pipe(v.number(), v.integer()),
    custom_fields: v.object({}),
  }),
)

export type ResponseCartCouponListResult = v.InferOutput<typeof ResponseCartCouponListResultSchema>

export const ModelResponseCartCouponListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCartCouponListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCartCouponList = v.InferOutput<typeof ModelResponseCartCouponListSchema>

export const ResponseCartGiftcardListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    gift_card: v.array(GiftCardSchema),
  }),
)

export type ResponseCartGiftcardListResult = v.InferOutput<
  typeof ResponseCartGiftcardListResultSchema
>

export const ModelResponseCartGiftCardListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCartGiftcardListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCartGiftCardList = v.InferOutput<
  typeof ModelResponseCartGiftCardListSchema
>

export const ResponseCartMetaDataListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    items: v.array(CartMetaDataSchema),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseCartMetaDataListResult = v.InferOutput<
  typeof ResponseCartMetaDataListResultSchema
>

export const ModelResponseCartMetaDataListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCartMetaDataListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCartMetaDataList = v.InferOutput<
  typeof ModelResponseCartMetaDataListSchema
>

export const ScriptSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    created_time: A2CDateTimeSchema,
    custom_fields: v.object({}),
    description: v.string(),
    event: v.string(),
    html: v.string(),
    id: v.string(),
    load_method: v.string(),
    modified_time: A2CDateTimeSchema,
    name: v.string(),
    scope: v.string(),
    src: v.string(),
  }),
)

export type Script = v.InferOutput<typeof ScriptSchema>

export const ResponseCartScriptListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    scripts: v.array(ScriptSchema),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseCartScriptListResult = v.InferOutput<typeof ResponseCartScriptListResultSchema>

export const ModelResponseCartScriptListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCartScriptListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCartScriptList = v.InferOutput<typeof ModelResponseCartScriptListSchema>

export const ResponseCategoryListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    categories_count: v.pipe(v.number(), v.integer()),
    category: v.array(CategorySchema),
    custom_fields: v.object({}),
  }),
)

export type ResponseCategoryListResult = v.InferOutput<typeof ResponseCategoryListResultSchema>

export const ModelResponseCategoryListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCategoryListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCategoryList = v.InferOutput<typeof ModelResponseCategoryListSchema>

export const ResponseCustomerAttributeListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    items: v.array(CustomerAttributeSchema),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseCustomerAttributeListResult = v.InferOutput<
  typeof ResponseCustomerAttributeListResultSchema
>

export const ModelResponseCustomerAttributeListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCustomerAttributeListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCustomerAttributeList = v.InferOutput<
  typeof ModelResponseCustomerAttributeListSchema
>

export const ResponseCustomerGroupListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    group: v.array(CustomerGroupSchema),
    group_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseCustomerGroupListResult = v.InferOutput<
  typeof ResponseCustomerGroupListResultSchema
>

export const ModelResponseCustomerGroupListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCustomerGroupListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCustomerGroupList = v.InferOutput<
  typeof ModelResponseCustomerGroupListSchema
>

export const ResponseCustomerListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    customer: v.array(CustomerSchema),
    customers_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseCustomerListResult = v.InferOutput<typeof ResponseCustomerListResultSchema>

export const ModelResponseCustomerListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseCustomerListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseCustomerList = v.InferOutput<typeof ModelResponseCustomerListSchema>

export const OrderItemOptionSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    name: v.string(),
    option_id: v.string(),
    price: v.number(),
    product_option_value_id: v.string(),
    type: v.string(),
    value: v.string(),
    weight: v.number(),
  }),
)

export type OrderItemOption = v.InferOutput<typeof OrderItemOptionSchema>

export const OrderItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    barcode: v.string(),
    custom_fields: v.object({}),
    discount_amount: v.number(),
    model: v.string(),
    name: v.string(),
    options: v.array(OrderItemOptionSchema),
    order_product_id: v.string(),
    parent_order_product_id: v.string(),
    price: v.number(),
    price_inc_tax: v.number(),
    product_id: v.string(),
    quantity: v.number(),
    tax_percent: v.number(),
    tax_value: v.number(),
    tax_value_after_discount: v.number(),
    total_price: v.number(),
    variant_id: v.string(),
    weight: v.number(),
    weight_unit: v.string(),
  }),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const OrderTotalsSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    discount: v.number(),
    shipping: v.number(),
    subtotal: v.number(),
    tax: v.number(),
    total: v.number(),
  }),
)

export type OrderTotals = v.InferOutput<typeof OrderTotalsSchema>

export const OrderAbandonedSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    basket_id: v.string(),
    basket_url: v.string(),
    created_at: A2CDateTimeSchema,
    currency: CurrencySchema,
    custom_fields: v.object({}),
    customer: BaseCustomerSchema,
    id: v.string(),
    modified_at: A2CDateTimeSchema,
    order_products: v.array(OrderItemSchema),
    totals: OrderTotalsSchema,
  }),
)

export type OrderAbandoned = v.InferOutput<typeof OrderAbandonedSchema>

export const ResponseOrderAbandonedListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    order: v.array(OrderAbandonedSchema),
  }),
)

export type ResponseOrderAbandonedListResult = v.InferOutput<
  typeof ResponseOrderAbandonedListResultSchema
>

export const ModelResponseOrderAbandonedListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseOrderAbandonedListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseOrderAbandonedList = v.InferOutput<
  typeof ModelResponseOrderAbandonedListSchema
>

export const OrderTotalsNewDiscountSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    custom_fields: v.object({}),
    type: v.string(),
    value: v.number(),
  }),
)

export type OrderTotalsNewDiscount = v.InferOutput<typeof OrderTotalsNewDiscountSchema>

export const OrderPaymentMethodSchema = v.partial(
  v.object({ additional_fields: v.object({}), custom_fields: v.object({}), name: v.string() }),
)

export type OrderPaymentMethod = v.InferOutput<typeof OrderPaymentMethodSchema>

export const OrderStatusRefundItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    order_product_id: v.string(),
    product_id: v.string(),
    qty: v.number(),
    refund: v.number(),
    variant_id: v.string(),
  }),
)

export type OrderStatusRefundItem = v.InferOutput<typeof OrderStatusRefundItemSchema>

export const OrderRefundSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    comment: v.string(),
    custom_fields: v.object({}),
    fee: v.number(),
    id: v.string(),
    items: v.array(OrderStatusRefundItemSchema),
    modified_time: A2CDateTimeSchema,
    shipping: v.number(),
    tax: v.number(),
    total: v.number(),
  }),
)

export type OrderRefund = v.InferOutput<typeof OrderRefundSchema>

export const OrderStatusHistoryItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    comment: v.string(),
    custom_fields: v.object({}),
    id: v.string(),
    modified_time: A2CDateTimeSchema,
    name: v.string(),
    notify: v.boolean(),
  }),
)

export type OrderStatusHistoryItem = v.InferOutput<typeof OrderStatusHistoryItemSchema>

export const OrderStatusRefundSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    comment: v.string(),
    custom_fields: v.object({}),
    fee: v.number(),
    refunded_items: v.array(OrderStatusRefundItemSchema),
    shipping: v.number(),
    tax: v.number(),
    time: A2CDateTimeSchema,
    total_refunded: v.number(),
  }),
)

export type OrderStatusRefund = v.InferOutput<typeof OrderStatusRefundSchema>

export const OrderStatusSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    history: v.array(OrderStatusHistoryItemSchema),
    id: v.string(),
    name: v.string(),
    refund_info: OrderStatusRefundSchema,
  }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const OrderTotalSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    shipping_ex_tax: v.number(),
    subtotal_ex_tax: v.number(),
    total: v.number(),
    total_discount: v.number(),
    total_paid: v.number(),
    total_tax: v.number(),
    wrapping_ex_tax: v.number(),
  }),
)

export type OrderTotal = v.InferOutput<typeof OrderTotalSchema>

export const OrderSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    basket_id: v.string(),
    billing_address: CustomerAddressSchema,
    bundles: v.array(OrderItemSchema),
    channel_id: v.string(),
    comment: v.string(),
    create_at: A2CDateTimeSchema,
    currency: CurrencySchema,
    custom_fields: v.object({}),
    customer: BaseCustomerSchema,
    discounts: v.array(OrderTotalsNewDiscountSchema),
    finished_time: A2CDateTimeSchema,
    gift_message: v.string(),
    id: v.string(),
    modified_at: A2CDateTimeSchema,
    order_details_url: v.string(),
    order_id: v.string(),
    order_products: v.array(OrderItemSchema),
    payment_method: OrderPaymentMethodSchema,
    refunds: v.array(OrderRefundSchema),
    shipping_address: CustomerAddressSchema,
    shipping_method: OrderShippingMethodSchema,
    shipping_methods: v.array(OrderShippingMethodSchema),
    status: OrderStatusSchema,
    store_id: v.string(),
    total: OrderTotalSchema,
    totals: OrderTotalsSchema,
    warehouses_ids: v.array(v.string()),
  }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const ResponseOrderListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    order: v.array(OrderSchema),
    orders_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseOrderListResult = v.InferOutput<typeof ResponseOrderListResultSchema>

export const ModelResponseOrderListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseOrderListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseOrderList = v.InferOutput<typeof ModelResponseOrderListSchema>

export const OrderPreestimateShippingSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    carrier_code: v.string(),
    carrier_name: v.string(),
    custom_fields: v.object({}),
    delivery_time: v.string(),
    description: v.string(),
    method_code: v.string(),
    method_name: v.string(),
    price: v.number(),
    price_inc_tax: v.number(),
  }),
)

export type OrderPreestimateShipping = v.InferOutput<typeof OrderPreestimateShippingSchema>

export const ResponseOrderPreestimateShippingListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    preestimate_shippings: v.array(OrderPreestimateShippingSchema),
    preestimate_shippings_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseOrderPreestimateShippingListResult = v.InferOutput<
  typeof ResponseOrderPreestimateShippingListResultSchema
>

export const ModelResponseOrderPreestimateShippingListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseOrderPreestimateShippingListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseOrderPreestimateShippingList = v.InferOutput<
  typeof ModelResponseOrderPreestimateShippingListSchema
>

export const ShipmentItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    model: v.string(),
    name: v.string(),
    order_product_id: v.string(),
    price: v.number(),
    product_id: v.string(),
    quantity: v.number(),
    variant_id: v.string(),
  }),
)

export type ShipmentItem = v.InferOutput<typeof ShipmentItemSchema>

export const ShipmentTrackingNumberSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    carrier_id: v.string(),
    custom_fields: v.object({}),
    tracking_number: v.string(),
  }),
)

export type ShipmentTrackingNumber = v.InferOutput<typeof ShipmentTrackingNumberSchema>

export const ShipmentSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    created_at: A2CDateTimeSchema,
    custom_fields: v.object({}),
    id: v.string(),
    is_shipped: v.boolean(),
    items: v.array(ShipmentItemSchema),
    modified_time: A2CDateTimeSchema,
    order_id: v.string(),
    shipment_provider: v.string(),
    tracking_numbers: v.array(ShipmentTrackingNumberSchema),
    warehouse_id: v.string(),
  }),
)

export type Shipment = v.InferOutput<typeof ShipmentSchema>

export const ResponseOrderShipmentListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    shipment: v.array(ShipmentSchema),
    shipment_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseOrderShipmentListResult = v.InferOutput<
  typeof ResponseOrderShipmentListResultSchema
>

export const ModelResponseOrderShipmentListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseOrderShipmentListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseOrderShipmentList = v.InferOutput<
  typeof ModelResponseOrderShipmentListSchema
>

export const OrderTransactionSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    amount: v.number(),
    avs_message: v.string(),
    avs_postal_resp_code: v.string(),
    avs_street_resp_code: v.string(),
    card_bin: v.string(),
    card_brand: v.string(),
    card_last_four: v.string(),
    created_time: A2CDateTimeSchema,
    currency: v.string(),
    custom_fields: v.object({}),
    cvv_code: v.string(),
    cvv_message: v.string(),
    description: v.string(),
    gateway: v.string(),
    id: v.string(),
    is_test_mode: v.boolean(),
    order_id: v.string(),
    parent_id: v.string(),
    reference_number: v.string(),
    settlement_amount: v.number(),
    settlement_created_time: A2CDateTimeSchema,
    settlement_currency: v.string(),
    status: v.string(),
    transaction_id: v.string(),
  }),
)

export type OrderTransaction = v.InferOutput<typeof OrderTransactionSchema>

export const ResponseOrderTransactionListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    transactions: v.array(OrderTransactionSchema),
    transactions_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseOrderTransactionListResult = v.InferOutput<
  typeof ResponseOrderTransactionListResultSchema
>

export const ModelResponseOrderTransactionListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseOrderTransactionListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseOrderTransactionList = v.InferOutput<
  typeof ModelResponseOrderTransactionListSchema
>

export const ProductAttributeSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    attribute_group_id: v.string(),
    attribute_id: v.string(),
    code: v.string(),
    custom_fields: v.object({}),
    lang_id: v.string(),
    name: v.string(),
    position: v.pipe(v.number(), v.integer()),
    product_id: v.string(),
    required: v.boolean(),
    store_id: v.string(),
    type: v.string(),
    value: v.string(),
    variant_id: v.string(),
    visible: v.boolean(),
  }),
)

export type ProductAttribute = v.InferOutput<typeof ProductAttributeSchema>

export const ResponseProductAttributeListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    attribute: v.array(ProductAttributeSchema),
    custom_fields: v.object({}),
  }),
)

export type ResponseProductAttributeListResult = v.InferOutput<
  typeof ResponseProductAttributeListResultSchema
>

export const ModelResponseProductAttributeListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseProductAttributeListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseProductAttributeList = v.InferOutput<
  typeof ModelResponseProductAttributeListSchema
>

export const ResponseProductChildItemListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    children: v.array(ChildSchema),
    custom_fields: v.object({}),
    total_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseProductChildItemListResult = v.InferOutput<
  typeof ResponseProductChildItemListResultSchema
>

export const ModelResponseProductChildItemListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseProductChildItemListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseProductChildItemList = v.InferOutput<
  typeof ModelResponseProductChildItemListSchema
>

export const ProductGroupItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    child_item_id: v.string(),
    custom_fields: v.object({}),
    default_qty_in_pack: v.string(),
    is_qty_in_pack_fixed: v.boolean(),
    product_id: v.string(),
  }),
)

export type ProductGroupItem = v.InferOutput<typeof ProductGroupItemSchema>

export const ProductGroupPriceSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    expire_time: v.string(),
    group_id: v.string(),
    id: v.string(),
    price: v.number(),
    quantity: v.number(),
    start_time: v.string(),
    store_id: v.string(),
  }),
)

export type ProductGroupPrice = v.InferOutput<typeof ProductGroupPriceSchema>

export const ProductOptionItemSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    price: v.string(),
    product_option_item_id: v.string(),
    quantity: v.pipe(v.number(), v.integer()),
    sku: v.string(),
    sort_order: v.pipe(v.number(), v.integer()),
    type_price: v.string(),
    weight: v.string(),
  }),
)

export type ProductOptionItem = v.InferOutput<typeof ProductOptionItemSchema>

export const ProductOptionSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    available: v.boolean(),
    custom_fields: v.object({}),
    description: v.string(),
    id: v.string(),
    name: v.string(),
    option_items: v.array(ProductOptionItemSchema),
    product_option_id: v.string(),
    required: v.boolean(),
    sort_order: v.pipe(v.number(), v.integer()),
    type: v.string(),
    used_in_combination: v.boolean(),
  }),
)

export type ProductOption = v.InferOutput<typeof ProductOptionSchema>

export const SpecialPriceSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    avail: v.boolean(),
    created_at: A2CDateTimeSchema,
    custom_fields: v.object({}),
    expired_at: A2CDateTimeSchema,
    modified_at: A2CDateTimeSchema,
    value: v.number(),
  }),
)

export type SpecialPrice = v.InferOutput<typeof SpecialPriceSchema>

export const ProductTierPriceSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    price: v.number(),
    qty: v.number(),
  }),
)

export type ProductTierPrice = v.InferOutput<typeof ProductTierPriceSchema>

export const ProductSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    advanced_price: v.array(ProductAdvancedPriceSchema),
    avail_sale: v.boolean(),
    avail_view: v.boolean(),
    backorders: v.string(),
    categories_ids: v.array(v.string()),
    cost_price: v.number(),
    create_at: A2CDateTimeSchema,
    custom_fields: v.object({}),
    description: v.string(),
    dimensions_unit: v.string(),
    group_items: v.array(ProductGroupItemSchema),
    group_price: v.array(ProductGroupPriceSchema),
    height: v.number(),
    id: v.string(),
    images: v.array(ImageSchema),
    inventory: v.array(ProductInventorySchema),
    is_downloadable: v.boolean(),
    is_stock_managed: v.boolean(),
    is_virtual: v.boolean(),
    length: v.number(),
    manage_stock: v.string(),
    meta_description: v.string(),
    meta_keywords: v.string(),
    meta_title: v.string(),
    modified_at: A2CDateTimeSchema,
    name: v.string(),
    price: v.number(),
    product_options: v.array(ProductOptionSchema),
    quantity: v.number(),
    related_products_ids: v.array(v.string()),
    seo_url: v.string(),
    short_description: v.string(),
    sort_order: v.pipe(v.number(), v.integer()),
    special_price: SpecialPriceSchema,
    stores_ids: v.array(v.string()),
    tax_class_id: v.string(),
    tier_price: v.array(ProductTierPriceSchema),
    type: v.string(),
    u_brand: v.string(),
    u_brand_id: v.string(),
    u_model: v.string(),
    u_mpn: v.string(),
    u_sku: v.string(),
    u_upc: v.string(),
    url: v.string(),
    weight: v.number(),
    weight_unit: v.string(),
    width: v.number(),
  }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ResponseProductListResultSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    product: v.array(ProductSchema),
    products_count: v.pipe(v.number(), v.integer()),
  }),
)

export type ResponseProductListResult = v.InferOutput<typeof ResponseProductListResultSchema>

export const ModelResponseProductListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    pagination: PaginationSchema,
    result: ResponseProductListResultSchema,
    return_code: v.pipe(v.number(), v.integer()),
    return_message: v.string(),
  }),
)

export type ModelResponseProductList = v.InferOutput<typeof ModelResponseProductListSchema>

export const OrderAddSchema = v.object({
  admin_comment: v.optional(v.pipe(v.string(), v.description("Specifies admin's order comment"))),
  admin_private_comment: v.optional(
    v.pipe(v.string(), v.description("Specifies private admin's order comment")),
  ),
  bill_address_1: v.pipe(v.string(), v.description('Specifies first billing address')),
  bill_address_2: v.optional(v.pipe(v.string(), v.description('Specifies second billing address'))),
  bill_city: v.pipe(v.string(), v.description('Specifies billing city')),
  bill_company: v.optional(v.pipe(v.string(), v.description('Specifies billing company'))),
  bill_country: v.pipe(v.string(), v.description('Specifies billing country code')),
  bill_fax: v.optional(v.pipe(v.string(), v.description('Specifies billing fax'))),
  bill_first_name: v.pipe(v.string(), v.description('Specifies billing first name')),
  bill_last_name: v.pipe(v.string(), v.description('Specifies billing last name')),
  bill_phone: v.optional(v.pipe(v.string(), v.description('Specifies billing phone'))),
  bill_postcode: v.pipe(v.string(), v.description('Specifies billing postcode')),
  bill_state: v.pipe(v.string(), v.description('Specifies billing state code')),
  channel_id: v.optional(v.pipe(v.string(), v.description('Channel ID'))),
  clear_cache: v.pipe(v.optional(v.boolean(), true), v.description('Is cache clear required')),
  comment: v.optional(v.pipe(v.string(), v.description('Specifies order comment'))),
  coupon_discount: v.optional(
    v.pipe(v.number(), v.description("Specifies order's coupon discount")),
  ),
  coupons: v.optional(
    v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Coupons that will be applied to order'),
    ),
  ),
  create_invoice: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Defines whether the invoice is created automatically along with the order'),
  ),
  currency: v.optional(v.pipe(v.string(), v.description('Currency code of order'))),
  customer_birthday: v.optional(v.pipe(v.string(), v.description('Specifies customer’s birthday'))),
  customer_email: v.pipe(
    v.string(),
    v.description('Defines the customer specified by email for whom order has to be created'),
  ),
  customer_fax: v.optional(v.pipe(v.string(), v.description('Specifies customer’s fax'))),
  customer_first_name: v.optional(
    v.pipe(v.string(), v.description("Specifies customer's first name")),
  ),
  customer_last_name: v.optional(
    v.pipe(v.string(), v.description('Specifies customer’s last name')),
  ),
  customer_phone: v.optional(v.pipe(v.string(), v.description('Specifies customer’s phone'))),
  date: v.optional(
    v.pipe(v.string(), v.description('Specifies an order creation date in format Y-m-d H:i:s')),
  ),
  date_finished: v.optional(v.pipe(v.string(), v.description("Specifies order's  finished date"))),
  date_modified: v.optional(
    v.pipe(v.string(), v.description("Specifies order's  modification date")),
  ),
  discount: v.optional(v.pipe(v.number(), v.description("Specifies order's discount"))),
  external_source: v.optional(
    v.pipe(v.string(), v.description('Identifying the system used to generate the order')),
  ),
  financial_status: v.optional(
    v.pipe(v.string(), v.description('Create order with financial status')),
  ),
  fulfillment_status: v.optional(
    v.pipe(v.string(), v.description('Create order with fulfillment status')),
  ),
  gift_certificate_discount: v.optional(
    v.pipe(v.number(), v.description('Discounts for order with gift certificates')),
  ),
  id: v.optional(v.pipe(v.string(), v.description("Defines order's id"))),
  inventory_behaviour: v.pipe(
    v.optional(v.string(), 'bypass'),
    v.description(
      'The behaviour to use when updating inventory.<hr><div style="font-style:normal">Values description:<div style="margin-left: 2%; padding-top: 2%"><div style="font-size:85%"><b>bypass</b> = Do not claim inventory </br></br><b>decrement_ignoring_policy</b> = Ignore the product\'s </br> inventory policy and claim amounts</br></br><b>decrement_obeying_policy</b> =  Obey the product\'s </br> inventory policy.</br></br></div></div></div>',
    ),
  ),
  note_attributes: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ name: v.string(), value: v.string() }))),
      v.description('Defines note attributes'),
    ),
  ),
  order_id: v.optional(
    v.pipe(v.string(), v.description('Defines the order id if it is supported by the cart')),
  ),
  order_item: v.array(
    v.object({
      order_item_allow_refund_items_separately: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether subitems of the grouped/bundle product can be refunded separately',
          ),
        ),
      ),
      order_item_allow_ship_items_separately: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether subitems of the grouped/bundle product can be shipped separately',
          ),
        ),
      ),
      order_item_id: v.pipe(v.string(), v.description('Defines orders specified by order item id')),
      order_item_model: v.optional(
        v.pipe(v.string(), v.description('Defines orders specified by order item model')),
      ),
      order_item_name: v.pipe(
        v.string(),
        v.description('Defines orders specified by order item name'),
      ),
      order_item_option: v.optional(
        v.array(
          v.partial(
            v.object({
              order_item_option_name: v.pipe(
                v.string(),
                v.description(
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
                ),
              ),
              order_item_option_price: v.pipe(
                v.number(),
                v.description(
                  'Ordered product option price Where x is order item ID, y - order item option ID',
                ),
              ),
              order_item_option_value: v.pipe(
                v.string(),
                v.description(
                  'Ordered product option value Where x is order item ID, y - order item option ID',
                ),
              ),
            }),
          ),
        ),
      ),
      order_item_parent: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Index of the parent grouped/bundle product'),
        ),
      ),
      order_item_parent_option_name: v.optional(
        v.pipe(v.string(), v.description('Option name of the parent grouped/bundle product')),
      ),
      order_item_price: v.pipe(
        v.number(),
        v.description('Defines orders specified by order item price'),
      ),
      order_item_price_includes_tax: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Defines if item price includes tax'),
      ),
      order_item_property: v.optional(
        v.array(
          v.partial(
            v.object({
              order_item_property_name: v.pipe(
                v.string(),
                v.description(
                  'Ordered product property name. Where x is order item ID, y is order item property ID',
                ),
              ),
              order_item_property_value: v.pipe(
                v.string(),
                v.description(
                  'Ordered product property value. Where x is order item ID, y - order item property ID',
                ),
              ),
            }),
          ),
        ),
      ),
      order_item_quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Defines orders specified by order item quantity'),
      ),
      order_item_tax: v.pipe(
        v.optional(v.number(), 0),
        v.description('Percentage of tax for product order'),
      ),
      order_item_variant_id: v.optional(
        v.pipe(v.string(), v.description('Ordered product variant. Where x is order item ID')),
      ),
      order_item_weight: v.optional(
        v.pipe(v.number(), v.description('Defines orders specified by order item weight')),
      ),
    }),
  ),
  order_payment_method: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Defines order payment method.<br/>Setting order_payment_method on Shopify will also change financial_status field value to 'paid'",
      ),
    ),
  ),
  order_shipping_method: v.optional(
    v.pipe(v.string(), v.description('Defines order shipping method')),
  ),
  order_status: v.pipe(v.string(), v.description('Defines order status.')),
  prices_inc_tax: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Indicates whether prices and subtotal includes tax.'),
  ),
  send_admin_notifications: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Notify admin when new order was created.'),
  ),
  send_notifications: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Send notifications to customer after order was created'),
  ),
  shipp_address_1: v.optional(
    v.pipe(v.string(), v.description('Specifies first shipping address')),
  ),
  shipp_address_2: v.optional(
    v.pipe(v.string(), v.description('Specifies second address line of a shipping street address')),
  ),
  shipp_city: v.optional(v.pipe(v.string(), v.description('Specifies shipping city'))),
  shipp_company: v.optional(v.pipe(v.string(), v.description('Specifies shipping company'))),
  shipp_country: v.optional(v.pipe(v.string(), v.description('Specifies shipping country code'))),
  shipp_fax: v.optional(v.pipe(v.string(), v.description('Specifies shipping fax'))),
  shipp_first_name: v.optional(v.pipe(v.string(), v.description('Specifies shipping first name'))),
  shipp_last_name: v.optional(v.pipe(v.string(), v.description('Specifies shipping last name'))),
  shipp_phone: v.optional(v.pipe(v.string(), v.description('Specifies shipping phone'))),
  shipp_postcode: v.optional(v.pipe(v.string(), v.description('Specifies shipping postcode'))),
  shipp_state: v.optional(v.pipe(v.string(), v.description('Specifies shipping state code'))),
  shipping_price: v.pipe(
    v.optional(v.number(), 0),
    v.description("Specifies order's shipping price"),
  ),
  shipping_tax: v.optional(
    v.pipe(v.number(), v.description("Specifies order's shipping price tax")),
  ),
  store_id: v.optional(
    v.pipe(v.string(), v.description('Defines store id where the order should be assigned')),
  ),
  subtotal_price: v.optional(
    v.pipe(
      v.number(),
      v.description(
        'Total price of all ordered products multiplied by their number, excluding tax, shipping price and discounts',
      ),
    ),
  ),
  tags: v.optional(v.pipe(v.string(), v.description('Order tags'))),
  tax_price: v.pipe(v.optional(v.number(), 0), v.description('The value of tax cost for order')),
  total_paid: v.optional(
    v.pipe(v.number(), v.description('Defines total paid amount for the order')),
  ),
  total_price: v.optional(v.pipe(v.number(), v.description("Defines order's total price"))),
  total_weight: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Defines the sum of all line item weights in grams for the order'),
    ),
  ),
  transaction_id: v.optional(v.pipe(v.string(), v.description('Payment transaction id'))),
})

export type OrderAdd = v.InferOutput<typeof OrderAddSchema>

export const OrderPreestimateShippingListSchema = v.object({
  customer_email: v.optional(
    v.pipe(v.string(), v.description('Retrieves orders specified by customer email')),
  ),
  customer_id: v.optional(
    v.pipe(v.string(), v.description('Retrieves orders specified by customer id')),
  ),
  exclude: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Set this parameter in order to choose which entity fields you want to ignore. Works only if parameter `params` equal force_all',
      ),
    ),
  ),
  order_item: v.array(
    v.object({
      order_item_id: v.pipe(v.string(), v.description('Defines orders specified by order item id')),
      order_item_model: v.optional(
        v.pipe(v.string(), v.description('Defines orders specified by order item model')),
      ),
      order_item_option: v.optional(
        v.array(
          v.partial(
            v.object({
              order_item_option_id: v.pipe(
                v.string(),
                v.description(
                  'Product Option ID. Where x is order item ID, y is order item option ID',
                ),
              ),
              order_item_option_name: v.pipe(
                v.string(),
                v.description(
                  'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
                ),
              ),
              order_item_option_used_in_combinations: v.pipe(
                v.boolean(),
                v.description(
                  'Product option used in combinations flag, where x is order item ID, y - order item option ID',
                ),
              ),
              order_item_option_value: v.pipe(
                v.string(),
                v.description(
                  'Ordered product option value Where x is order item ID, y - order item option ID',
                ),
              ),
              order_item_option_value_id: v.pipe(
                v.string(),
                v.description(
                  'Product option value ID, where x is order item ID, y - order item option ID',
                ),
              ),
            }),
          ),
        ),
      ),
      order_item_quantity: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Defines orders specified by order item quantity'),
      ),
      order_item_variant_id: v.optional(
        v.pipe(v.string(), v.description('Ordered product variant. Where x is order item ID')),
      ),
      order_item_weight: v.optional(
        v.pipe(v.number(), v.description('Defines orders specified by order item weight')),
      ),
    }),
  ),
  params: v.pipe(
    v.optional(v.string(), 'force_all'),
    v.description('Set this parameter in order to choose which entity fields you want to retrieve'),
  ),
  shipp_address_1: v.optional(
    v.pipe(v.string(), v.description('Specifies first shipping address')),
  ),
  shipp_city: v.optional(v.pipe(v.string(), v.description('Specifies shipping city'))),
  shipp_country: v.pipe(v.string(), v.description('Specifies shipping country code')),
  shipp_postcode: v.optional(v.pipe(v.string(), v.description('Specifies shipping postcode'))),
  shipp_state: v.optional(v.pipe(v.string(), v.description('Specifies shipping state code'))),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  warehouse_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      ),
    ),
  ),
})

export type OrderPreestimateShippingList = v.InferOutput<typeof OrderPreestimateShippingListSchema>

export const OrderRefundAddSchema = v.object({
  date: v.optional(
    v.pipe(v.string(), v.description('Specifies an order creation date in format Y-m-d H:i:s')),
  ),
  fee_price: v.optional(v.pipe(v.number(), v.description("Specifies refund's fee price"))),
  is_online: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Indicates whether refund type is online'),
  ),
  item_restock: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Boolean, whether or not to add the line items back to the store inventory.'),
  ),
  items: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            order_product_id: v.string(),
            price: v.number(),
            quantity: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      v.description('Defines items in the order that will be refunded'),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description('Refund reason, or some else message which assigned to refund.'),
    ),
  ),
  order_id: v.optional(
    v.pipe(v.string(), v.description('Defines the order for which the refund will be created.')),
  ),
  send_notifications: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Send notifications to customer after refund was created'),
  ),
  shipping_price: v.optional(v.pipe(v.number(), v.description('Defines refund shipping amount.'))),
  total_price: v.optional(v.pipe(v.number(), v.description('Defines order refund amount.'))),
})

export type OrderRefundAdd = v.InferOutput<typeof OrderRefundAddSchema>

export const OrderShipmentAddSchema = v.object({
  adjust_stock: v.pipe(
    v.optional(v.boolean(), false),
    v.description('This parameter is used for adjust stock.'),
  ),
  enable_cache: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "If the value is 'true' and order exist in our cache, we will use order.info from cache to prepare shipment items.",
    ),
  ),
  is_shipped: v.pipe(v.optional(v.boolean(), true), v.description("Defines shipment's status")),
  items: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ order_product_id: v.string(), quantity: v.number() }))),
      v.description('Defines items in the order that will be shipped'),
    ),
  ),
  order_id: v.optional(
    v.pipe(v.string(), v.description('Defines the order for which the shipment will be created')),
  ),
  send_notifications: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Send notifications to customer after shipment was created'),
  ),
  shipment_provider: v.optional(
    v.pipe(v.string(), v.description('Defines company name that provide tracking of shipment')),
  ),
  shipping_method: v.optional(v.pipe(v.string(), v.description('Define shipping method'))),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  tracking_link: v.optional(v.pipe(v.string(), v.description('Defines custom tracking link'))),
  tracking_numbers: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ carrier_id: v.string(), tracking_number: v.string() }))),
      v.description(
        'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
      ),
    ),
  ),
  warehouse_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      ),
    ),
  ),
})

export type OrderShipmentAdd = v.InferOutput<typeof OrderShipmentAddSchema>

export const OrderShipmentTrackingAddSchema = v.object({
  carrier_id: v.optional(v.pipe(v.string(), v.description('Defines tracking carrier id'))),
  order_id: v.optional(v.pipe(v.string(), v.description('Defines the order id'))),
  send_notifications: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Send notifications to customer after tracking was created'),
  ),
  shipment_id: v.pipe(v.string(), v.description('Shipment id indicates the number of delivery')),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  tracking_link: v.optional(v.pipe(v.string(), v.description('Defines custom tracking link'))),
  tracking_number: v.pipe(v.string(), v.description('Defines tracking number')),
  tracking_provider: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines name of the company which provides shipment tracking'),
    ),
  ),
})

export type OrderShipmentTrackingAdd = v.InferOutput<typeof OrderShipmentTrackingAddSchema>

export const OrderShipmentUpdateSchema = v.object({
  is_shipped: v.pipe(v.optional(v.boolean(), true), v.description("Defines shipment's status")),
  order_id: v.optional(v.pipe(v.string(), v.description('Defines the order that will be updated'))),
  replace: v.pipe(v.optional(v.boolean(), true), v.description('Allows rewrite tracking numbers')),
  shipment_id: v.pipe(v.string(), v.description('Shipment id indicates the number of delivery')),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  tracking_link: v.optional(v.pipe(v.string(), v.description('Defines custom tracking link'))),
  tracking_numbers: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ carrier_id: v.string(), tracking_number: v.string() }))),
      v.description(
        'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
      ),
    ),
  ),
})

export type OrderShipmentUpdate = v.InferOutput<typeof OrderShipmentUpdateSchema>

export const PluginSchema = v.partial(
  v.object({
    active: v.boolean(),
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    name: v.string(),
  }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginListSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    all_plugins: v.pipe(v.number(), v.integer()),
    custom_fields: v.object({}),
    plugins: v.array(PluginSchema),
  }),
)

export type PluginList = v.InferOutput<typeof PluginListSchema>

export const ProductAddSchema = v.object({
  attribute_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines product’s attribute name separated with a comma in Magento'),
    ),
  ),
  attribute_set_name: v.pipe(
    v.optional(v.string(), 'Default'),
    v.description('Defines product’s attribute set name in Magento'),
  ),
  avail_from: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Allows to schedule a time in the future that the item becomes available. The value should be greater than the current date and time.',
      ),
    ),
  ),
  available_for_sale: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Specifies the set of visible/invisible products for sale'),
  ),
  available_for_view: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Specifies the set of visible/invisible products for users'),
  ),
  backorder_status: v.optional(v.pipe(v.string(), v.description('Set backorder status'))),
  barcode: v.optional(
    v.pipe(
      v.string(),
      v.description('A barcode is a unique code composed of numbers used as a product identifier.'),
    ),
  ),
  best_offer: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The price at which Best Offers are automatically accepted.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">best_offer[<b>minimum_offer_price</b>] = decimal</br>best_offer[<b>auto_accept_price</b>] = decimal</br></code></div></div>',
      ),
    ),
  ),
  brand_name: v.optional(
    v.pipe(v.string(), v.description('Retrieves brands specified by brand name')),
  ),
  categories_ids: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines product add that is specified by comma-separated categories id'),
    ),
  ),
  category_id: v.optional(
    v.pipe(v.string(), v.description('Defines product add that is specified by category id')),
  ),
  clear_cache: v.pipe(v.optional(v.boolean(), true), v.description('Is cache clear required')),
  condition: v.optional(
    v.pipe(v.string(), v.description('The human-readable label for the condition (e.g., "New").')),
  ),
  cost_price: v.optional(v.pipe(v.number(), v.description("Defines new product's cost price"))),
  country_of_origin: v.optional(
    v.pipe(v.string(), v.description('The country where the inventory item was made')),
  ),
  created_at: v.optional(v.pipe(v.string(), v.description('Defines the date of entity creation'))),
  description: v.pipe(
    v.string(),
    v.description("Defines product's description that has to be added"),
  ),
  downloadable: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Defines whether the product is downloadable'),
  ),
  ean: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'European Article Number. An EAN is a unique 8 or 13-digit identifier that many industries (such as book publishers) use to identify products.',
      ),
    ),
  ),
  files: v.optional(
    v.pipe(v.array(v.object({ name: v.string(), url: v.string() })), v.description('File Url')),
  ),
  group_prices: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ group_id: v.string(), price: v.number() }))),
      v.description("Defines product's group prices"),
    ),
  ),
  gtin: v.optional(
    v.pipe(
      v.string(),
      v.description('Global Trade Item Number. An GTIN is an identifier for trade items.'),
    ),
  ),
  harmonized_system_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
      ),
    ),
  ),
  height: v.optional(v.pipe(v.number(), v.description("Defines product's height"))),
  image_name: v.optional(v.pipe(v.string(), v.description("Defines image's name"))),
  image_url: v.optional(v.pipe(v.string(), v.description('Image Url'))),
  isbn: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'International Standard Book Number. An ISBN is a unique identifier for books.',
      ),
    ),
  ),
  lang_id: v.optional(v.pipe(v.string(), v.description('Language id'))),
  length: v.optional(v.pipe(v.number(), v.description("Defines product's length"))),
  listing_duration: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Describes the number of days the seller wants the listing to be active. Look at cart.info method response for allowed values.',
      ),
    ),
  ),
  listing_type: v.pipe(
    v.optional(v.string(), 'FixedPrice'),
    v.description('Indicates the selling format of the marketplace listing.'),
  ),
  manage_stock: v.optional(
    v.pipe(v.boolean(), v.description('Defines inventory tracking for product')),
  ),
  manufacturer: v.optional(v.pipe(v.string(), v.description("Defines product's manufacturer"))),
  marketplace_item_properties: v.pipe(
    v.optional(v.string(), 'false'),
    v.description('String containing the JSON representation of the supplied data'),
  ),
  meta_description: v.optional(
    v.pipe(v.string(), v.description('Defines unique meta description of a entity')),
  ),
  meta_keywords: v.optional(
    v.pipe(v.string(), v.description('Defines unique meta keywords for each entity')),
  ),
  meta_title: v.optional(
    v.pipe(v.string(), v.description('Defines unique meta title for each entity')),
  ),
  model: v.pipe(v.string(), v.description("Defines product's model that has to be added")),
  mpn: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Manufacturer Part Number. A MPN is an identifier of a particular part design or material used.',
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description("Defines product's name that has to be added")),
  old_price: v.optional(v.pipe(v.number(), v.description("Defines product's old price"))),
  ordered_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Defines how many times the product was ordered'),
  ),
  package_details: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">package_details[<b>measure_unit</b>] = string</br> Allowed measure_unit values: [English or Metric] </br> Default: Metric</br>package_details[<b>weigh_unit</b>] = string</br> Allowed weigh_unit values: [kg, g, lbs, oz]</br>package_details[<b>package_depth</b>] = decimal</br>package_details[<b>package_length</b>] = decimal</br>package_details[<b>package_width</b>] = decimal</br>package_details[<b>weight_major</b>] = decimal</br>package_details[<b>weight_minor</b>] = decimal</br>package_details[<b>shipping_package</b>] = string</br> See cart.info method, param `eBay_shipping_package_details`</code></div></div>',
      ),
    ),
  ),
  payment_methods: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Identifies the payment method (such as PayPal) that the seller will accept when the buyer pays for the item. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">payment_methods[0] = string</br>payment_methods[1] = string</br></code></div></div>',
      ),
    ),
  ),
  paypal_email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Valid PayPal email address for the PayPal account that the seller will use if they offer PayPal as a payment method for the listing.',
      ),
    ),
  ),
  price: v.pipe(v.number(), v.description("Defines product's price that has to be added")),
  product_class: v.optional(v.pipe(v.string(), v.description('A categorization for the product'))),
  quantity: v.pipe(
    v.optional(v.number(), 0),
    v.description("Defines product's quantity that has to be added"),
  ),
  return_accepted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Indicates whether the seller allows the buyer to return the item.'),
    ),
  ),
  sales_tax: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Percent of an item\'s price to be charged as the sales tax for the order. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">sales_tax[<b>tax_percent</b>] = decimal (##.###)</br>sales_tax[<b>tax_state</b>] = string</br>sales_tax[<b>shipping_inc_in_tax</b>] = bool</br></code></div></div>',
      ),
    ),
  ),
  search_keywords: v.optional(v.pipe(v.string(), v.description('Defines unique search keywords'))),
  seller_profiles: v.optional(
    v.pipe(
      v.partial(
        v.object({
          payment_profile_id: v.string(),
          return_profile_id: v.string(),
          shipping_profile_id: v.string(),
        }),
      ),
      v.description(
        'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">seller_profiles[<b>shipping_profile_id</b>] = integer</br>seller_profiles[<b>payment_profile_id</b>] = integer</br>seller_profiles[<b>return_profile_id</b>] = integer</br></code></div></div>',
      ),
    ),
  ),
  seo_url: v.optional(v.pipe(v.string(), v.description('Defines unique URL for SEO'))),
  shipping_details: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            shipping_cost: v.number(),
            shipping_service: v.string(),
            shipping_type: v.string(),
          }),
        ),
      ),
      v.description(
        'The shipping details, including flat and calculated shipping costs and shipping insurance costs. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">shipping_details[0][<b>shipping_type</b>] = string </br>shipping_details[0][<b>shipping_service</b>] = string</br>shipping_details[0][<b>shipping_cost</b>] = decimal</br>shipping_details[1][<b>shipping_type</b>] = string </br>shipping_details[1][<b>shipping_service</b>] = string</br>shipping_details[1][<b>shipping_cost</b>] = decimal</br></code></div></div>',
      ),
    ),
  ),
  shipping_template_id: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('The numeric ID of the shipping template associated with the products in Etsy.'),
  ),
  short_description: v.optional(v.pipe(v.string(), v.description('Defines short description'))),
  sku: v.optional(v.pipe(v.string(), v.description("Defines product's sku that has to be added"))),
  special_price: v.optional(
    v.pipe(v.number(), v.description("Defines product's model that has to be added")),
  ),
  specifics: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'An array of Item Specific Name/Value pairs used by the seller to provide descriptive details of an item in a structured manner.\n        <hr>\n        <div style="font-style:normal">Param structure:\n          <div style="margin-left: 2%;">\n            <code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">\n              specifics[int][<b>name</b>] = string</br>\n              specifics[int][<b>value</b>] = string</br>\n            </code>\n          </div>\n        </div>',
      ),
    ),
  ),
  sprice_create: v.optional(
    v.pipe(v.string(), v.description('Defines the date of special price creation')),
  ),
  sprice_expire: v.optional(
    v.pipe(v.string(), v.description('Defines the term of special price offer duration')),
  ),
  sprice_modified: v.optional(
    v.pipe(v.string(), v.description('Defines the date of special price modification')),
  ),
  status: v.optional(v.pipe(v.string(), v.description("Defines product's status"))),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  stores_ids: v.pipe(
    v.optional(v.string(), '0'),
    v.description("Assign product to the stores that is specified by comma-separated stores' id"),
  ),
  tags: v.optional(v.pipe(v.string(), v.description('Product tags'))),
  tax_class_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Defines tax classes where entity has to be added'),
    ),
  ),
  taxable: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Specifies whether a tax is charged'),
  ),
  tier_prices: v.optional(
    v.pipe(
      v.array(v.partial(v.object({ price: v.number(), quantity: v.number() }))),
      v.description("Defines product's tier prices"),
    ),
  ),
  type: v.pipe(v.optional(v.string(), 'simple'), v.description("Defines product's type")),
  upc: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Universal Product Code. A UPC (UPC-A) is a commonly used identifer for many different products.',
      ),
    ),
  ),
  url: v.optional(v.pipe(v.string(), v.description("Defines unique product's URL"))),
  viewed_count: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description("Specifies the number of product's reviews"),
  ),
  visible: v.optional(v.pipe(v.string(), v.description('Set visibility status'))),
  warehouse_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      ),
    ),
  ),
  weight: v.pipe(v.optional(v.number(), 0), v.description('Weight')),
  weight_unit: v.optional(v.pipe(v.string(), v.description('Weight Unit'))),
  wholesale_price: v.optional(v.pipe(v.number(), v.description("Defines product's sale price"))),
  width: v.optional(v.pipe(v.number(), v.description("Defines product's width"))),
})

export type ProductAdd = v.InferOutput<typeof ProductAddSchema>

export const ProductImageAddSchema = v.object({
  content: v.optional(
    v.pipe(v.string(), v.description('Content(body) encoded in base64 of image file')),
  ),
  image_name: v.pipe(v.string(), v.description("Defines image's name")),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines alternative text that has to be attached to the picture'),
    ),
  ),
  lang_id: v.optional(
    v.pipe(v.string(), v.description('Add product image on specified language id')),
  ),
  mime: v.optional(
    v.pipe(
      v.string(),
      v.description('Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.'),
    ),
  ),
  position: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Defines image’s position in the list'),
  ),
  product_id: v.optional(
    v.pipe(v.string(), v.description('Defines product id where the image should be added')),
  ),
  product_variant_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Defines product's variants specified by variant id"),
    ),
  ),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  type: v.pipe(
    v.picklist(['small', 'base', 'additional', 'thumbnail']),
    v.description("Defines image's types that are specified by comma-separated list"),
  ),
  url: v.optional(
    v.pipe(v.string(), v.description('Defines URL of the image that has to be added')),
  ),
  variant_ids: v.optional(v.pipe(v.string(), v.description("Defines product's variants ids"))),
})

export type ProductImageAdd = v.InferOutput<typeof ProductImageAddSchema>

export const ProductPriceAddSchema = v.partial(
  v.object({
    group_prices: v.pipe(
      v.array(v.partial(v.object({ group_id: v.string(), price: v.number() }))),
      v.description("Defines product's group prices"),
    ),
    product_id: v.pipe(
      v.string(),
      v.description('Defines the product to which the price has to be added'),
    ),
  }),
)

export type ProductPriceAdd = v.InferOutput<typeof ProductPriceAddSchema>

export const ProductPriceUpdateSchema = v.partial(
  v.object({
    group_prices: v.pipe(
      v.array(
        v.partial(
          v.object({
            group_id: v.string(),
            id: v.pipe(v.number(), v.integer()),
            price: v.number(),
          }),
        ),
      ),
      v.description("Defines product's group prices"),
    ),
    product_id: v.pipe(
      v.string(),
      v.description('Defines the product where the price has to be updated'),
    ),
  }),
)

export type ProductPriceUpdate = v.InferOutput<typeof ProductPriceUpdateSchema>

export const ProductTaxAddSchema = v.object({
  name: v.pipe(v.string(), v.description('Defines tax class name where tax has to be added')),
  product_id: v.optional(
    v.pipe(v.string(), v.description('Defines products specified by product id')),
  ),
  tax_rates: v.pipe(
    v.array(v.partial(v.object({ name: v.string(), type: v.string(), value: v.number() }))),
    v.description('Defines tax rates of specified tax classes'),
  ),
})

export type ProductTaxAdd = v.InferOutput<typeof ProductTaxAddSchema>

export const ProductVariantAddSchema = v.object({
  attributes: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            attribute_name: v.string(),
            attribute_price: v.number(),
            attribute_value: v.string(),
          }),
        ),
      ),
      v.description("Defines variant's attributes list"),
    ),
  ),
  available_for_sale: v.pipe(
    v.optional(v.boolean(), true),
    v.description("Specifies the set of visible/invisible product's variants for sale"),
  ),
  available_for_view: v.pipe(
    v.optional(v.boolean(), true),
    v.description("Specifies the set of visible/invisible product's variants for users"),
  ),
  barcode: v.optional(
    v.pipe(
      v.string(),
      v.description('A barcode is a unique code composed of numbers used as a product identifier.'),
    ),
  ),
  clear_cache: v.pipe(v.optional(v.boolean(), true), v.description('Is cache clear required')),
  cost_price: v.optional(v.pipe(v.number(), v.description("Defines new product's cost price"))),
  country_of_origin: v.optional(
    v.pipe(v.string(), v.description('The country where the inventory item was made')),
  ),
  created_at: v.optional(v.pipe(v.string(), v.description('Defines the date of entity creation'))),
  description: v.optional(v.pipe(v.string(), v.description("Specifies variant's description"))),
  harmonized_system_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
      ),
    ),
  ),
  height: v.optional(v.pipe(v.number(), v.description("Defines product's height"))),
  lang_id: v.optional(v.pipe(v.string(), v.description('Language id'))),
  length: v.optional(v.pipe(v.number(), v.description("Defines product's length"))),
  manage_stock: v.optional(
    v.pipe(v.boolean(), v.description('Defines inventory tracking for product variant')),
  ),
  manufacturer: v.optional(
    v.pipe(v.string(), v.description("Specifies the product variant's manufacturer")),
  ),
  meta_description: v.optional(
    v.pipe(v.string(), v.description('Defines unique meta description of a entity')),
  ),
  meta_keywords: v.optional(
    v.pipe(v.string(), v.description('Defines unique meta keywords for each entity')),
  ),
  meta_title: v.optional(
    v.pipe(v.string(), v.description('Defines unique meta title for each entity')),
  ),
  model: v.pipe(v.string(), v.description("Specifies variant's model that has to be added")),
  name: v.optional(
    v.pipe(v.string(), v.description("Defines variant's name that has to be added")),
  ),
  price: v.optional(v.pipe(v.number(), v.description("Defines new product's variant price"))),
  product_id: v.optional(
    v.pipe(v.string(), v.description("Defines product's id where the variant has to be added")),
  ),
  quantity: v.pipe(
    v.optional(v.number(), 0),
    v.description("Defines product variant's quantity that has to be added"),
  ),
  short_description: v.optional(v.pipe(v.string(), v.description('Defines short description'))),
  sku: v.optional(v.pipe(v.string(), v.description("Defines variant's sku that has to be added"))),
  special_price: v.optional(
    v.pipe(v.number(), v.description("Specifies variant's model that has to be added")),
  ),
  sprice_create: v.optional(
    v.pipe(v.string(), v.description('Defines the date of special price creation')),
  ),
  sprice_expire: v.optional(
    v.pipe(v.string(), v.description('Defines the term of special price offer duration')),
  ),
  sprice_modified: v.optional(
    v.pipe(v.string(), v.description('Defines the date of special price modification')),
  ),
  store_id: v.optional(v.pipe(v.string(), v.description('Add variants specified by store id'))),
  tax_class_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Defines tax classes where entity has to be added'),
    ),
  ),
  taxable: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Specifies whether a tax is charged'),
  ),
  url: v.optional(v.pipe(v.string(), v.description("Defines unique product variant's URL"))),
  warehouse_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      ),
    ),
  ),
  weight: v.pipe(v.optional(v.number(), 0), v.description('Weight')),
  weight_unit: v.optional(v.pipe(v.string(), v.description('Weight Unit'))),
  width: v.optional(v.pipe(v.number(), v.description("Defines product's width"))),
})

export type ProductVariantAdd = v.InferOutput<typeof ProductVariantAddSchema>

export const ProductVariantImageAddSchema = v.object({
  content: v.optional(
    v.pipe(v.string(), v.description('Content(body) encoded in base64 of image file')),
  ),
  image_name: v.pipe(v.string(), v.description("Defines image's name")),
  label: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines alternative text that has to be attached to the picture'),
    ),
  ),
  mime: v.optional(
    v.pipe(
      v.string(),
      v.description('Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.'),
    ),
  ),
  option_id: v.optional(
    v.pipe(
      v.string(),
      v.description('Defines option id of the product variant for which the image will be added'),
    ),
  ),
  position: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Defines image’s position in the list'),
  ),
  product_id: v.optional(
    v.pipe(v.string(), v.description('Defines product id where the variant image has to be added')),
  ),
  product_variant_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description("Defines product's variants specified by variant id"),
  ),
  store_id: v.optional(v.pipe(v.string(), v.description('Store Id'))),
  type: v.pipe(
    v.optional(v.picklist(['small', 'base', 'additional', 'thumbnail']), 'base'),
    v.description("Defines image's types that are specified by comma-separated list"),
  ),
  url: v.optional(
    v.pipe(v.string(), v.description('Defines URL of the image that has to be added')),
  ),
})

export type ProductVariantImageAdd = v.InferOutput<typeof ProductVariantImageAddSchema>

export const ProductVariantPriceAddSchema = v.partial(
  v.object({
    group_prices: v.pipe(
      v.array(v.partial(v.object({ group_id: v.string(), price: v.number() }))),
      v.description("Defines variants's group prices"),
    ),
    id: v.pipe(v.string(), v.description('Defines the variant to which the price has to be added')),
  }),
)

export type ProductVariantPriceAdd = v.InferOutput<typeof ProductVariantPriceAddSchema>

export const ProductVariantPriceUpdateSchema = v.partial(
  v.object({
    group_prices: v.pipe(
      v.array(
        v.partial(
          v.object({
            group_id: v.string(),
            id: v.pipe(v.number(), v.integer()),
            price: v.number(),
          }),
        ),
      ),
      v.description("Defines variants's group prices"),
    ),
    id: v.pipe(v.string(), v.description('Defines the variant where the price has to be updated')),
  }),
)

export type ProductVariantPriceUpdate = v.InferOutput<typeof ProductVariantPriceUpdateSchema>

export const ProductReviewRatingSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    value: v.pipe(v.number(), v.integer()),
  }),
)

export type ProductReviewRating = v.InferOutput<typeof ProductReviewRatingSchema>

export const ProductReviewSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    created_time: A2CDateTimeSchema,
    custom_fields: v.object({}),
    customer_id: v.string(),
    email: v.string(),
    id: v.string(),
    message: v.string(),
    nick_name: v.string(),
    product_id: v.string(),
    rating: v.number(),
    ratings: v.array(ProductReviewRatingSchema),
    status: v.string(),
    summary: v.string(),
  }),
)

export type ProductReview = v.InferOutput<typeof ProductReviewSchema>

export const StoreAttributeGroupSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    assigned_attribute_ids: v.array(v.string()),
    attribute_set_id: v.string(),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    position: v.pipe(v.number(), v.integer()),
  }),
)

export type StoreAttributeGroup = v.InferOutput<typeof StoreAttributeGroupSchema>

export const SubscriberSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    created_time: v.string(),
    custom_fields: v.object({}),
    customer_id: v.string(),
    email: v.string(),
    first_name: v.string(),
    id: v.string(),
    last_name: v.string(),
    modified_time: v.string(),
    subscribed: v.boolean(),
  }),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const TaxClassZipCodesRangeSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    from: v.string(),
    to: v.string(),
  }),
)

export type TaxClassZipCodesRange = v.InferOutput<typeof TaxClassZipCodesRangeSchema>

export const TaxClassZipCodesSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    custom_fields: v.object({}),
    fields: v.array(TaxClassZipCodesRangeSchema),
    is_range: v.boolean(),
    range: v.array(v.string()),
  }),
)

export type TaxClassZipCodes = v.InferOutput<typeof TaxClassZipCodesSchema>

export const TaxClassStatesSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    tax: v.number(),
    tax_type: v.pipe(v.number(), v.integer()),
    zip_codes: v.array(TaxClassZipCodesSchema),
  }),
)

export type TaxClassStates = v.InferOutput<typeof TaxClassStatesSchema>

export const TaxClassCountriesSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    code: v.string(),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    states: v.array(TaxClassStatesSchema),
    tax: v.number(),
    tax_type: v.pipe(v.number(), v.integer()),
  }),
)

export type TaxClassCountries = v.InferOutput<typeof TaxClassCountriesSchema>

export const TaxClassRateSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    address: v.array(v.string()),
    cities: v.array(v.string()),
    countries: v.array(TaxClassCountriesSchema),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    tax: v.number(),
    tax_based_on: v.string(),
    tax_type: v.pipe(v.number(), v.integer()),
    zip_codes: v.array(TaxClassZipCodesSchema),
  }),
)

export type TaxClassRate = v.InferOutput<typeof TaxClassRateSchema>

export const TaxClassSchema = v.partial(
  v.object({
    additional_fields: v.object({}),
    avail: v.boolean(),
    custom_fields: v.object({}),
    id: v.string(),
    name: v.string(),
    tax: v.number(),
    tax_rates: v.array(TaxClassRateSchema),
    tax_type: v.pipe(v.number(), v.integer()),
  }),
)

export type TaxClass = v.InferOutput<typeof TaxClassSchema>

export const WebhookSchema = v.partial(
  v.object({
    action: v.string(),
    active: v.boolean(),
    additional_fields: v.object({}),
    callback: v.string(),
    created_at: v.string(),
    custom_fields: v.object({}),
    entity: v.string(),
    fields: v.string(),
    id: v.pipe(v.number(), v.integer()),
    label: v.string(),
    store_id: v.string(),
    updated_at: v.string(),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }

export const postAccountCartAddJsonHandler = defineHandler({
  json: AccountCartAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ store_key: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAccountCartListJsonHandler = defineHandler({
  query: v.object({
    params: v.optional(v.string(), 'force_all'),
    exclude: v.optional(v.string()),
    request_from_date: v.optional(v.string()),
    request_to_date: v.optional(v.string()),
    store_url: v.optional(v.string()),
    store_key: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          carts: v.array(
            v.partial(
              v.object({
                cart_id: v.string(),
                id: v.string(),
                store_key: v.string(),
                total_calls: v.string(),
                url: v.string(),
              }),
            ),
          ),
          carts_count: v.pipe(v.number(), v.integer()),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putAccountConfigUpdateJsonHandler = defineHandler({
  query: v.object({
    new_store_key: v.optional(v.string()),
    bridge_url: v.optional(v.string()),
    store_root: v.optional(v.string()),
    db_tables_prefix: v.optional(v.string()),
    '3dcart_private_key': v.optional(v.string()),
    '3dcart_access_token': v.optional(v.string()),
    '3dcartapi_api_key': v.optional(v.string()),
    amazon_sp_client_id: v.optional(v.string()),
    amazon_sp_client_secret: v.optional(v.string()),
    amazon_sp_aws_user_key_id: v.optional(v.string()),
    amazon_sp_aws_user_secret: v.optional(v.string()),
    amazon_sp_aws_region: v.optional(v.string()),
    amazon_sp_aws_role_arn: v.optional(v.string()),
    amazon_sp_refresh_token: v.optional(v.string()),
    amazon_sp_api_environment: v.optional(v.string(), 'production'),
    amazon_access_token: v.optional(v.string()),
    amazon_seller_id: v.optional(v.string()),
    amazon_marketplaces_ids: v.optional(v.string()),
    amazon_secret_key: v.optional(v.string()),
    amazon_access_key_id: v.optional(v.string()),
    aspdotnetstorefront_api_user: v.optional(v.string()),
    aspdotnetstorefront_api_pass: v.optional(v.string()),
    bigcommerceapi_admin_account: v.optional(v.string()),
    bigcommerceapi_api_path: v.optional(v.string()),
    bigcommerceapi_api_key: v.optional(v.string()),
    bigcommerceapi_client_id: v.optional(v.string()),
    bigcommerceapi_access_token: v.optional(v.string()),
    bigcommerceapi_context: v.optional(v.string()),
    demandware_client_id: v.optional(v.string()),
    demandware_api_password: v.optional(v.string()),
    demandware_user_name: v.optional(v.string()),
    demandware_user_password: v.optional(v.string()),
    ebay_client_id: v.optional(v.string()),
    ebay_client_secret: v.optional(v.string()),
    ebay_runame: v.optional(v.string()),
    ebay_access_token: v.optional(v.string()),
    ebay_refresh_token: v.optional(v.string()),
    ebay_environment: v.optional(v.string()),
    ebay_site_id: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    ecwid_acess_token: v.optional(v.string()),
    ecwid_store_id: v.optional(v.string()),
    etsy_keystring: v.optional(v.string()),
    etsy_shared_secret: v.optional(v.string()),
    etsy_access_token: v.optional(v.string()),
    etsy_token_secret: v.optional(v.string()),
    etsy_client_id: v.optional(v.string()),
    etsy_refresh_token: v.optional(v.string()),
    neto_api_key: v.optional(v.string()),
    neto_api_username: v.optional(v.string()),
    shopify_api_key: v.optional(v.string()),
    shopify_api_password: v.optional(v.string()),
    shopify_shared_secret: v.optional(v.string()),
    shopify_access_token: v.optional(v.string()),
    shopware_access_key: v.optional(v.string()),
    shopware_api_key: v.optional(v.string()),
    shopware_api_secret: v.optional(v.string()),
    volusion_login: v.optional(v.string()),
    volusion_password: v.optional(v.string()),
    walmart_client_id: v.optional(v.string()),
    walmart_client_secret: v.optional(v.string()),
    walmart_environment: v.optional(v.string(), 'production'),
    walmart_channel_type: v.optional(v.string()),
    squarespace_api_key: v.optional(v.string()),
    hybris_client_id: v.optional(v.string()),
    hybris_client_secret: v.optional(v.string()),
    hybris_username: v.optional(v.string()),
    hybris_password: v.optional(v.string()),
    hybris_websites: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    lightspeed_api_key: v.optional(v.string()),
    lightspeed_api_secret: v.optional(v.string()),
    commercehq_api_key: v.optional(v.string()),
    commercehq_api_password: v.optional(v.string()),
    wc_consumer_key: v.optional(v.string()),
    wc_consumer_secret: v.optional(v.string()),
    magento_consumer_key: v.optional(v.string()),
    magento_consumer_secret: v.optional(v.string()),
    magento_access_token: v.optional(v.string()),
    magento_token_secret: v.optional(v.string()),
    prestashop_webservice_key: v.optional(v.string()),
    wix_app_id: v.optional(v.string()),
    wix_app_secret_key: v.optional(v.string()),
    wix_refresh_token: v.optional(v.string()),
    mercado_libre_app_id: v.optional(v.string()),
    mercado_libre_app_secret_key: v.optional(v.string()),
    mercado_libre_refresh_token: v.optional(v.string()),
    zid_client_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    zid_client_secret: v.optional(v.string()),
    zid_access_token: v.optional(v.string()),
    zid_authorization: v.optional(v.string()),
    zid_refresh_token: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAccountFailedWebhooksJsonHandler = defineHandler({
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    ids: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          all_failed_webhook: v.string(),
          webhook: v.array(
            v.partial(
              v.object({
                entity_id: v.string(),
                time: A2CDateTimeSchema,
                webhook_id: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAccountSupportedPlatformsJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          supported_platforms: v.array(
            v.partial(
              v.object({
                cart_id: v.string(),
                cart_method: v.string(),
                cart_name: v.string(),
                cart_versions: v.string(),
                params: v.partial(
                  v.object({
                    additional: v.array(
                      v.partial(v.object({ description: v.string(), name: v.string() })),
                    ),
                    required: v.array(
                      v.array(v.partial(v.object({ description: v.string(), name: v.string() }))),
                    ),
                  }),
                ),
              }),
            ),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postAttributeAddJsonHandler = defineHandler({
  query: v.object({
    type: v.picklist(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean']),
    code: v.optional(v.string()),
    name: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    visible: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    required: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    position: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    attribute_group_id: v.optional(v.string()),
    is_global: v.optional(v.string(), 'Store'),
    is_searchable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_filterable: v.optional(v.string(), 'No'),
    is_comparable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_html_allowed_on_front: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_filterable_in_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_configurable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_visible_in_advanced_search: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    is_used_for_promo_rules: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    used_in_product_listing: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    used_for_sort_by: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    apply_to: v.optional(v.string(), 'all_types'),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postAttributeAssignGroupJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    group_id: v.string(),
    attribute_set_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ assigned: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postAttributeAssignSetJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    group_id: v.optional(v.string()),
    attribute_set_id: v.string(),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ assigned: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAttributeAttributesetListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,name'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.array(StoreAttributeGroupSchema),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAttributeCountJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      type: v.string(),
      store_id: v.string(),
      lang_id: v.string(),
      visible: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      required: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      system: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ attributes_count: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteAttributeDeleteJsonHandler = defineHandler({
  query: v.object({ store_id: v.optional(v.string()), id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAttributeGroupListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    lang_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,name'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
    attribute_set_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.array(StoreAttributeGroupSchema),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAttributeInfoJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    params: v.optional(v.string(), 'force_all'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: StoreAttributeSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getAttributeListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    type: v.optional(v.string()),
    attribute_ids: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,name,code,type'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
    visible: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    required: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    system: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: ModelResponseAttributeListSchema,
})

export const getAttributeTypeListJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(v.object({ attribute_type: v.array(v.string()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postAttributeUnassignGroupJsonHandler = defineHandler({
  query: v.object({ id: v.string(), group_id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ unassigned: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postAttributeUnassignSetJsonHandler = defineHandler({
  query: v.object({ id: v.string(), attribute_set_id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ unassigned: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postAttributeUpdateJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    name: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getBasketInfoJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    store_id: v.optional(v.string()),
    params: v.optional(v.string(), 'force_all'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: BasketSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postBasketItemAddJsonHandler = defineHandler({
  query: v.object({
    customer_id: v.string(),
    product_id: v.string(),
    variant_id: v.optional(v.string()),
    quantity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ added: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postBasketLiveShippingServiceCreateJsonHandler = defineHandler({
  query: v.object({ store_id: v.optional(v.string()), name: v.string(), callback: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteBasketLiveShippingServiceDeleteJsonHandler = defineHandler({
  query: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getBasketLiveShippingServiceListJsonHandler = defineHandler({
  query: v.object({
    store_id: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({ live_shipping_services: v.array(BasketLiveShippingServiceSchema) }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postBridgeDeleteJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getBridgeDownloadFileHandler = defineHandler({
  query: v.object({
    whitelabel: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const postBridgeUpdateJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartBridgeJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(v.object({ bridge: v.string(), store_key: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartCatalogPriceRulesCountJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(v.object({ catalog_price_rules_count: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartCatalogPriceRulesListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    ids: v.optional(v.string()),
    params: v.optional(v.string(), 'id,name,description'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseCartCatalogPriceRulesListSchema,
})

export const postCartClearCacheJsonHandler = defineHandler({
  query: v.object({ cache_type: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ cache_cleared: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartConfigJsonHandler = defineHandler({
  query: v.object({
    params: v.optional(v.string(), 'store_name,store_url,db_prefix'),
    exclude: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({ db_prefix: v.string(), store_name: v.string(), store_url: v.string() }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putCartConfigUpdateJsonHandler = defineHandler({
  json: CartConfigUpdateSchema,
  response: v.partial(
    v.object({
      result: v.object({}),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCartCouponAddJsonHandler = defineHandler({
  json: CartCouponAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ coupon_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCartCouponConditionAddJsonHandler = defineHandler({
  query: v.object({
    store_id: v.optional(v.string()),
    coupon_id: v.string(),
    target: v.optional(v.string(), 'coupon_prerequisite'),
    entity: v.picklist(['order', 'order_shipping_address', 'product', 'customer']),
    key: v.picklist([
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
    operator: v.picklist(['==', '<', '<=', '>', '>=', 'ONE_OF']),
    value: v.string(),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartCouponCountJsonHandler = defineHandler({
  query: v.object({
    store_id: v.optional(v.string()),
    date_start_from: v.optional(v.string()),
    date_start_to: v.optional(v.string()),
    date_end_from: v.optional(v.string()),
    date_end_to: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ coupons_count: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteCartCouponDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string(), store_id: v.optional(v.string()) }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartCouponListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    coupons_ids: v.optional(v.string()),
    store_id: v.optional(v.string()),
    date_start_from: v.optional(v.string()),
    date_start_to: v.optional(v.string()),
    date_end_from: v.optional(v.string()),
    date_end_to: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    lang_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,code,name,description'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseCartCouponListSchema,
})

export const postCartCreateJsonHandler = defineHandler({
  query: v.object({
    cart_id: v.picklist([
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
    store_url: v.string(),
    bridge_url: v.optional(v.string()),
    store_root: v.optional(v.string()),
    store_key: v.optional(v.string()),
    shared_secret: v.optional(v.string()),
    validate_version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    verify: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    db_tables_prefix: v.optional(v.string()),
    ftp_host: v.optional(v.string()),
    ftp_user: v.optional(v.string()),
    ftp_password: v.optional(v.string()),
    ftp_port: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    ftp_store_dir: v.optional(v.string()),
    apiKey_3dcart: v.optional(v.string()),
    AdminAccount: v.optional(v.string()),
    ApiPath: v.optional(v.string()),
    ApiKey: v.optional(v.string()),
    client_id: v.optional(v.string()),
    accessToken: v.optional(v.string()),
    context: v.optional(v.string()),
    access_token: v.optional(v.string()),
    apiKey_shopify: v.optional(v.string()),
    apiPassword: v.optional(v.string()),
    accessToken_shopify: v.optional(v.string()),
    apiKey: v.optional(v.string()),
    apiUsername: v.optional(v.string()),
    EncryptedPassword: v.optional(v.string()),
    Login: v.optional(v.string()),
    apiUser_adnsf: v.optional(v.string()),
    apiPass: v.optional(v.string()),
    accessKey_scelite: v.optional(v.string()),
    apiKey_scelite: v.optional(v.string()),
    apiSecretKey_scelite: v.optional(v.string()),
    privateKey: v.optional(v.string()),
    appToken: v.optional(v.string()),
    etsy_keystring: v.optional(v.string()),
    etsy_shared_secret: v.optional(v.string()),
    tokenSecret: v.optional(v.string()),
    etsy_client_id: v.string(),
    etsy_refresh_token: v.string(),
    ebay_client_id: v.optional(v.string()),
    ebay_client_secret: v.optional(v.string()),
    ebay_runame: v.optional(v.string()),
    ebay_access_token: v.optional(v.string()),
    ebay_refresh_token: v.optional(v.string()),
    ebay_environment: v.optional(v.string(), 'production'),
    ebay_site_id: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    dw_client_id: v.optional(v.string()),
    dw_api_pass: v.optional(v.string()),
    demandware_user_name: v.optional(v.string()),
    demandware_user_password: v.optional(v.string()),
    store_id: v.string(),
    seller_id: v.optional(v.string()),
    amazon_secret_key: v.optional(v.string()),
    amazon_access_key_id: v.optional(v.string()),
    marketplaces_ids: v.optional(v.string()),
    environment: v.optional(v.string(), 'production'),
    hybris_client_id: v.optional(v.string()),
    hybris_client_secret: v.optional(v.string()),
    hybris_username: v.optional(v.string()),
    hybris_password: v.optional(v.string()),
    hybris_websites: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    walmart_client_id: v.optional(v.string()),
    walmart_client_secret: v.optional(v.string()),
    walmart_environment: v.optional(v.string(), 'production'),
    walmart_channel_type: v.optional(v.string()),
    lightspeed_api_key: v.optional(v.string()),
    lightspeed_api_secret: v.optional(v.string()),
    shopware_access_key: v.optional(v.string()),
    shopware_api_key: v.optional(v.string()),
    shopware_api_secret: v.optional(v.string()),
    commercehq_api_key: v.optional(v.string()),
    commercehq_api_password: v.optional(v.string()),
    '3dcart_private_key': v.optional(v.string()),
    '3dcart_access_token': v.optional(v.string()),
    wc_consumer_key: v.optional(v.string()),
    wc_consumer_secret: v.optional(v.string()),
    magento_consumer_key: v.optional(v.string()),
    magento_consumer_secret: v.optional(v.string()),
    magento_access_token: v.optional(v.string()),
    magento_token_secret: v.optional(v.string()),
    prestashop_webservice_key: v.optional(v.string()),
    wix_app_id: v.optional(v.string()),
    wix_app_secret_key: v.optional(v.string()),
    wix_refresh_token: v.optional(v.string()),
    mercado_libre_app_id: v.optional(v.string()),
    mercado_libre_app_secret_key: v.optional(v.string()),
    mercado_libre_refresh_token: v.optional(v.string()),
    zid_client_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    zid_client_secret: v.optional(v.string()),
    zid_access_token: v.optional(v.string()),
    zid_authorization: v.optional(v.string()),
    zid_refresh_token: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ store_key: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteCartDeleteJsonHandler = defineHandler({
  query: v.object({
    delete_bridge: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ store: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartDisconnectJsonHandler = defineHandler({
  query: v.object({
    delete_bridge: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ connection: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCartGiftcardAddJsonHandler = defineHandler({
  query: v.object({
    amount: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    code: v.optional(v.string()),
    owner_email: v.optional(v.string()),
    recipient_email: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ code: v.string(), id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartGiftcardCountJsonHandler = defineHandler({
  query: v.partial(v.object({ store_id: v.string() })),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ gift_cards_count: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartGiftcardListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    store_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,code,name'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseCartGiftCardListSchema,
})

export const getCartInfoJsonHandler = defineHandler({
  query: v.object({
    params: v.optional(v.string(), 'store_name,store_url,db_prefix'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: CartSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartListJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          supported_carts: v.array(
            v.partial(
              v.object({
                cart_id: v.string(),
                cart_name: v.string(),
                cart_versions: v.string(),
                params: v.array(v.string()),
              }),
            ),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartMetaDataListJsonHandler = defineHandler({
  query: v.object({
    entity_id: v.string(),
    entity: v.optional(v.string(), 'product'),
    store_id: v.optional(v.string()),
    key: v.optional(v.string()),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page_cursor: v.optional(v.string()),
    params: v.optional(v.string(), 'key,value'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseCartMetaDataListSchema,
})

export const postCartMetaDataSetJsonHandler = defineHandler({
  query: v.object({
    entity_id: v.string(),
    entity: v.optional(v.string(), 'product'),
    store_id: v.optional(v.string()),
    key: v.string(),
    value: v.string(),
    namespace: v.string(),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteCartMetaDataUnsetJsonHandler = defineHandler({
  query: v.object({
    entity_id: v.string(),
    entity: v.optional(v.string(), 'product'),
    store_id: v.optional(v.string()),
    key: v.string(),
    id: v.string(),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartMethodsJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(v.object({ method: v.array(v.string()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartPluginListJsonHandler = defineHandler({
  query: v.object({
    store_key: v.optional(v.string()),
    store_id: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          all_plugins: v.pipe(v.number(), v.integer()),
          plugins: v.array(PluginListSchema),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCartScriptAddJsonHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    html: v.optional(v.string()),
    src: v.optional(v.string()),
    load_method: v.optional(v.string()),
    scope: v.optional(v.string(), 'storefront'),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ script_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteCartScriptDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string(), store_id: v.optional(v.string()) }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartScriptListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    script_ids: v.optional(v.string()),
    store_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,name,description'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseCartScriptListSchema,
})

export const getCartShippingZonesListJsonHandler = defineHandler({
  query: v.object({
    store_id: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,name,enabled'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: CartShippingZoneSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCartValidateJsonHandler = defineHandler({
  query: v.object({
    validate_version: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCategoryAddJsonHandler = defineHandler({
  query: v.object({
    name: v.string(),
    parent_id: v.optional(v.string()),
    stores_ids: v.optional(v.string(), '0'),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort_order: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    created_time: v.optional(v.string()),
    modified_time: v.optional(v.string()),
    description: v.optional(v.string()),
    meta_title: v.optional(v.string()),
    meta_description: v.optional(v.string()),
    meta_keywords: v.optional(v.string()),
    seo_url: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ category_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCategoryAssignJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    category_id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.object({}),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCategoryCountJsonHandler = defineHandler({
  query: v.object({
    parent_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ categories_count: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteCategoryDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.boolean() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCategoryFindJsonHandler = defineHandler({
  query: v.object({
    find_value: v.string(),
    find_where: v.optional(v.string(), 'name'),
    find_params: v.optional(v.string(), 'whole_words'),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          category: v.array(
            v.partial(v.object({ description: v.string(), id: v.string(), name: v.string() })),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCategoryImageAddJsonHandler = defineHandler({
  query: v.object({
    category_id: v.string(),
    image_name: v.string(),
    url: v.string(),
    label: v.optional(v.string()),
    mime: v.optional(v.string()),
    type: v.picklist(['base', 'thumbnail']),
    position: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ image_path: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteCategoryImageDeleteJsonHandler = defineHandler({
  query: v.object({
    category_id: v.string(),
    image_id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCategoryInfoJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    params: v.optional(v.string(), 'id,parent_id,name,description'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: CategorySchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCategoryListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page_cursor: v.optional(v.string()),
    parent_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,parent_id,name,description'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ModelResponseCategoryListSchema,
})

export const postCategoryUnassignJsonHandler = defineHandler({
  query: v.object({
    category_id: v.string(),
    product_id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.object({}),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putCategoryUpdateJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    name: v.optional(v.string()),
    parent_id: v.optional(v.string()),
    stores_ids: v.optional(v.string(), '0'),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    sort_order: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    modified_time: v.optional(v.string()),
    description: v.optional(v.string()),
    meta_title: v.optional(v.string()),
    meta_description: v.optional(v.string()),
    meta_keywords: v.optional(v.string()),
    seo_url: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCustomerAddJsonHandler = defineHandler({
  json: CustomerAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ customer_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCustomerAttributeListJsonHandler = defineHandler({
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page_cursor: v.optional(v.string()),
    customer_id: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    params: v.optional(v.string(), 'force_all'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: ModelResponseCustomerAttributeListSchema,
})

export const getCustomerCountJsonHandler = defineHandler({
  query: v.object({
    group_id: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    store_id: v.optional(v.string()),
    customer_list_id: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ customers_count: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCustomerFindJsonHandler = defineHandler({
  query: v.object({
    find_value: v.string(),
    find_where: v.optional(v.string(), 'email'),
    find_params: v.optional(v.string(), 'whole_words'),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          email: v.string(),
          first_name: v.string(),
          id: v.string(),
          last_name: v.string(),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postCustomerGroupAddJsonHandler = defineHandler({
  query: v.object({
    name: v.string(),
    store_id: v.optional(v.string()),
    stores_ids: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.object({}),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCustomerGroupListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    group_ids: v.optional(v.string()),
    params: v.optional(v.string(), 'id,name,additional_fields'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: ModelResponseCustomerGroupListSchema,
})

export const getCustomerInfoJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    params: v.optional(v.string(), 'id,email,first_name,last_name'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: CustomerSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getCustomerListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    params: v.optional(v.string(), 'id,email,first_name,last_name'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    group_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
    customer_list_id: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ModelResponseCustomerListSchema,
})

export const putCustomerUpdateJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    group_id: v.optional(v.string()),
    group_ids: v.optional(v.string()),
    first_name: v.optional(v.string()),
    last_name: v.optional(v.string()),
    news_letter_subscription: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    tags: v.optional(v.string()),
    'address_book_id_{x}': v.optional(v.string()),
    'address_book_first_name_{x}': v.optional(v.string()),
    'address_book_last_name_{x}': v.optional(v.string()),
    'address_book_company_{x}': v.optional(v.string()),
    'address_book_phone_{x}': v.optional(v.string()),
    'address_book_address1_{x}': v.optional(v.string()),
    'address_book_address2_{x}': v.optional(v.string()),
    'address_book_city_{x}': v.optional(v.string()),
    'address_book_country_{x}': v.optional(v.string()),
    'address_book_state_{x}': v.optional(v.string()),
    'address_book_postcode_{x}': v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderAbandonedListJsonHandler = defineHandler({
  query: v.object({
    customer_id: v.optional(v.string()),
    customer_email: v.optional(v.string()),
    created_to: v.optional(v.string()),
    created_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    skip_empty_email: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    store_id: v.optional(v.string()),
    page_cursor: v.optional(v.string()),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    params: v.optional(v.string(), 'customer,totals,items'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseOrderAbandonedListSchema,
})

export const postOrderAddJsonHandler = defineHandler({
  json: OrderAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ order_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderCountJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      customer_id: v.string(),
      customer_email: v.string(),
      order_status: v.string(),
      order_status_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      created_to: v.string(),
      created_from: v.string(),
      modified_to: v.string(),
      modified_from: v.string(),
      store_id: v.string(),
      ids: v.string(),
      order_ids: v.string(),
      ebay_order_status: v.string(),
      financial_status: v.string(),
      fulfillment_status: v.string(),
      shipping_method: v.string(),
      delivery_method: v.string(),
      ship_node_type: v.string(),
    }),
  ),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ orders_count: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderFinancialStatusListJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          order_financial_statuses: v.array(
            v.partial(v.object({ id: v.string(), name: v.string() })),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderFindJsonHandler = defineHandler({
  query: v.object({
    customer_id: v.optional(v.string()),
    customer_email: v.optional(v.string()),
    order_status: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
    exclude: v.optional(v.string()),
    created_to: v.optional(v.string()),
    created_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    financial_status: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ order: v.array(OrderSchema) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderFulfillmentStatusListJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          order_fulfillment_statuses: v.array(
            v.partial(v.object({ id: v.string(), name: v.string() })),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderInfoJsonHandler = defineHandler({
  query: v.object({
    order_id: v.optional(v.string()),
    id: v.optional(v.string()),
    params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
    enable_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: OrderSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderListJsonHandler = defineHandler({
  query: v.object({
    customer_id: v.optional(v.string()),
    customer_email: v.optional(v.string()),
    phone: v.optional(v.string()),
    order_status: v.optional(v.string()),
    order_status_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page_cursor: v.optional(v.string()),
    sort_by: v.optional(v.string(), 'order_id'),
    sort_direction: v.optional(v.string(), 'asc'),
    params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    created_to: v.optional(v.string()),
    created_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    store_id: v.optional(v.string()),
    ids: v.optional(v.string()),
    order_ids: v.optional(v.string()),
    ebay_order_status: v.optional(v.string()),
    basket_id: v.optional(v.string()),
    financial_status: v.optional(v.string()),
    fulfillment_status: v.optional(v.string()),
    shipping_method: v.optional(v.string()),
    skip_order_ids: v.optional(v.string()),
    since_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    is_deleted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    shipping_country_iso3: v.optional(v.string()),
    enable_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    delivery_method: v.optional(v.string()),
    ship_node_type: v.optional(v.string()),
    currency_id: v.optional(v.string()),
  }),
  response: ModelResponseOrderListSchema,
})

export const postOrderPreestimateShippingListJsonHandler = defineHandler({
  json: OrderPreestimateShippingListSchema,
  response: ModelResponseOrderPreestimateShippingListSchema,
})

export const postOrderRefundAddJsonHandler = defineHandler({
  json: OrderRefundAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ refund_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postOrderShipmentAddJsonHandler = defineHandler({
  json: OrderShipmentAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ shipment_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteOrderShipmentDeleteJsonHandler = defineHandler({
  query: v.object({
    shipment_id: v.string(),
    order_id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderShipmentInfoJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    order_id: v.string(),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    params: v.optional(v.string(), 'id,order_id,items,tracking_numbers'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: ModelResponseOrderShipmentListSchema,
})

export const getOrderShipmentListJsonHandler = defineHandler({
  query: v.object({
    order_id: v.string(),
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,order_id,items,tracking_numbers'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: ModelResponseOrderShipmentListSchema,
})

export const postOrderShipmentTrackingAddJsonHandler = defineHandler({
  json: OrderShipmentTrackingAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ tracking_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putOrderShipmentUpdateJsonHandler = defineHandler({
  json: OrderShipmentUpdateSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderStatusListJsonHandler = defineHandler({
  query: v.partial(v.object({ store_id: v.string() })),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          cart_order_statuses: v.array(v.partial(v.object({ id: v.string(), name: v.string() }))),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getOrderTransactionListJsonHandler = defineHandler({
  query: v.object({
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    order_ids: v.string(),
    store_id: v.optional(v.string()),
    params: v.optional(v.string(), 'id,order_id,amount,description'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    page_cursor: v.optional(v.string()),
  }),
  response: ModelResponseOrderTransactionListSchema,
})

export const putOrderUpdateJsonHandler = defineHandler({
  query: v.object({
    order_id: v.string(),
    store_id: v.optional(v.string()),
    order_status: v.optional(v.string()),
    comment: v.optional(v.string()),
    admin_comment: v.optional(v.string()),
    admin_private_comment: v.optional(v.string()),
    date_modified: v.optional(v.string()),
    date_finished: v.optional(v.string()),
    financial_status: v.optional(v.string()),
    fulfillment_status: v.optional(v.string()),
    order_payment_method: v.optional(v.string()),
    send_notifications: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductAddJsonHandler = defineHandler({
  json: ProductAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ product_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductAttributeListJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    attribute_id: v.optional(v.string()),
    variant_id: v.optional(v.string()),
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    attribute_group_id: v.optional(v.string()),
    set_name: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
    sort_by: v.optional(v.string(), 'attribute_id'),
    sort_direction: v.optional(v.string(), 'asc'),
    params: v.optional(v.string(), 'attribute_id,name'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: ModelResponseProductAttributeListSchema,
})

export const postProductAttributeValueSetJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    attribute_id: v.optional(v.string()),
    attribute_group_id: v.optional(v.string()),
    attribute_name: v.optional(v.string()),
    value: v.optional(v.string()),
    value_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    lang_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({ attribute_id: v.string(), product_id: v.string(), value_id: v.string() }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductAttributeValueUnsetJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    attribute_id: v.string(),
    store_id: v.optional(v.string()),
    include_default: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    reindex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ success: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductBrandListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,name,short_description,active,url'),
    brand_ids: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ product: v.array(BrandSchema) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductChildItemFindJsonHandler = defineHandler({
  query: v.object({
    find_value: v.string(),
    find_where: v.optional(v.string(), 'name'),
    find_params: v.optional(v.string(), 'whole_words'),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ children: v.any() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductChildItemInfoJsonHandler = defineHandler({
  query: v.object({
    params: v.optional(v.string(), 'force_all'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    product_id: v.string(),
    id: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    currency_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: ChildSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductChildItemListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'force_all'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    product_id: v.optional(v.string()),
    product_ids: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    currency_id: v.optional(v.string()),
    avail_sale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    report_request_id: v.optional(v.string()),
    disable_report_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: ModelResponseProductChildItemListSchema,
})

export const getProductCountJsonHandler = defineHandler({
  query: v.object({
    category_id: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    avail_view: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    avail_sale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    product_ids: v.optional(v.string()),
    report_request_id: v.optional(v.string()),
    disable_report_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    brand_name: v.optional(v.string()),
    product_attributes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    status: v.optional(v.string()),
    type: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ products_count: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductCurrencyAddJsonHandler = defineHandler({
  query: v.object({
    iso3: v.string(),
    rate: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    name: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    symbol_left: v.optional(v.string()),
    symbol_right: v.optional(v.string()),
    default: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ currency_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductCurrencyListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'name,iso3,default,avail'),
    page_cursor: v.optional(v.string()),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
    default: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ currency: v.array(CurrencySchema) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteProductDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ delete_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductFieldsJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.object({}),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductFindJsonHandler = defineHandler({
  query: v.object({
    find_value: v.string(),
    find_where: v.optional(v.string(), 'name'),
    find_params: v.optional(v.string(), 'whole_words'),
    find_what: v.optional(v.string(), 'product'),
    lang_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          product: v.array(
            v.partial(
              v.object({
                description: v.string(),
                id: v.string(),
                name: v.string(),
                price: v.number(),
              }),
            ),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductImageAddJsonHandler = defineHandler({
  json: ProductImageAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteProductImageDeleteJsonHandler = defineHandler({
  query: v.object({ product_id: v.string(), id: v.string(), store_id: v.optional(v.string()) }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putProductImageUpdateJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    image_name: v.optional(v.string()),
    type: v.optional(v.string(), 'additional'),
    label: v.optional(v.string()),
    position: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    id: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    hidden: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductInfoJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    params: v.optional(v.string(), 'id,name,description,price,categories_ids'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    currency_id: v.optional(v.string()),
    report_request_id: v.optional(v.string()),
    disable_report_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      result: ProductSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductListJsonHandler = defineHandler({
  query: v.object({
    page_cursor: v.optional(v.string()),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,name,description,price,categories_ids'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
    category_id: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    avail_view: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    avail_sale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    currency_id: v.optional(v.string()),
    product_ids: v.optional(v.string()),
    since_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    report_request_id: v.optional(v.string()),
    disable_report_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_by: v.optional(v.string(), 'id'),
    sort_direction: v.optional(v.string(), 'asc'),
    sku: v.optional(v.string()),
    disable_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    brand_name: v.optional(v.string()),
    product_attributes: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    status: v.optional(v.string()),
    type: v.optional(v.string()),
  }),
  response: ModelResponseProductListSchema,
})

export const postProductManufacturerAddJsonHandler = defineHandler({
  query: v.object({ product_id: v.string(), manufacturer: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ manufacturer_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductOptionAddJsonHandler = defineHandler({
  query: v.object({
    name: v.string(),
    type: v.picklist([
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
    product_id: v.optional(v.string()),
    default_option_value: v.optional(v.string()),
    option_values: v.optional(v.string()),
    description: v.optional(v.string()),
    avail: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    sort_order: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    required: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ option_id: v.string(), product_option_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductOptionAssignJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    option_id: v.string(),
    required: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sort_order: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    option_values: v.optional(v.string()),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ product_option_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductOptionListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,name,description'),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
    product_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ option: v.array(ProductOptionSchema) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductOptionValueAddJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    option_id: v.string(),
    option_value: v.string(),
    sort_order: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ option_value_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductOptionValueAssignJsonHandler = defineHandler({
  query: v.object({
    product_option_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    option_value_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ product_option_value_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putProductOptionValueUpdateJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    option_id: v.string(),
    option_value_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    option_value: v.string(),
    price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductPriceAddJsonHandler = defineHandler({
  json: ProductPriceAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteProductPriceDeleteJsonHandler = defineHandler({
  query: v.object({ product_id: v.string(), group_prices: v.optional(v.string()) }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putProductPriceUpdateJsonHandler = defineHandler({
  json: ProductPriceUpdateSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductReviewListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    page_cursor: v.optional(v.string()),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    product_id: v.string(),
    ids: v.optional(v.string()),
    store_id: v.optional(v.string()),
    status: v.optional(v.string()),
    params: v.optional(
      v.string(),
      'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
    ),
    exclude: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          reviews: v.array(ProductReviewSchema),
          total_count: v.pipe(v.number(), v.integer()),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductStoreAssignJsonHandler = defineHandler({
  query: v.object({ product_id: v.string(), store_id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductTaxAddJsonHandler = defineHandler({
  json: ProductTaxAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ tax_class_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putProductUpdateJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    model: v.optional(v.string()),
    old_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    special_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    sprice_create: v.optional(v.string()),
    sprice_expire: v.optional(v.string()),
    cost_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    retail_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    weight: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    increase_quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    reduce_quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    warehouse_id: v.optional(v.string()),
    reserve_quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    manage_stock: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    backorder_status: v.optional(v.string()),
    name: v.optional(v.string()),
    sku: v.optional(v.string()),
    visible: v.optional(v.string()),
    manufacturer: v.optional(v.string()),
    manufacturer_id: v.optional(v.string()),
    categories_ids: v.optional(v.string()),
    description: v.optional(v.string()),
    short_description: v.optional(v.string()),
    meta_title: v.optional(v.string()),
    meta_keywords: v.optional(v.string()),
    meta_description: v.optional(v.string()),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    in_stock: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    status: v.optional(v.string()),
    seo_url: v.optional(v.string()),
    report_request_id: v.optional(v.string()),
    disable_report_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    reindex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    tags: v.optional(v.string()),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    gtin: v.optional(v.string()),
    taxable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    product_class: v.optional(v.string()),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    length: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    harmonized_system_code: v.optional(v.string()),
    country_of_origin: v.optional(v.string()),
    search_keywords: v.optional(v.string()),
    barcode: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductVariantAddJsonHandler = defineHandler({
  json: ProductVariantAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ product_variant_id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductVariantCountJsonHandler = defineHandler({
  query: v.object({
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    category_id: v.optional(v.string()),
    product_id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ variants_count: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteProductVariantDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string(), product_id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductVariantImageAddJsonHandler = defineHandler({
  json: ProductVariantImageAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteProductVariantImageDeleteJsonHandler = defineHandler({
  query: v.object({
    product_id: v.string(),
    product_variant_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductVariantInfoJsonHandler = defineHandler({
  query: v.object({
    params: v.optional(v.string(), 'id,name,description,price'),
    exclude: v.optional(v.string()),
    id: v.string(),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: ProductSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getProductVariantListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    params: v.optional(v.string(), 'id,name,description,price'),
    exclude: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    category_id: v.optional(v.string()),
    product_id: v.optional(v.string()),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ variant: v.array(ProductSchema) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postProductVariantPriceAddJsonHandler = defineHandler({
  json: ProductVariantPriceAddSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ status: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteProductVariantPriceDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string(), group_prices: v.optional(v.string()) }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putProductVariantPriceUpdateJsonHandler = defineHandler({
  json: ProductVariantPriceUpdateSchema,
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putProductVariantUpdateJsonHandler = defineHandler({
  query: v.object({
    store_id: v.optional(v.string()),
    id: v.string(),
    product_id: v.string(),
    warehouse_id: v.optional(v.string()),
    reserve_quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    quantity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    increase_quantity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    reduce_quantity: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    special_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    retail_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    old_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cost_price: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    sprice_create: v.optional(v.string()),
    sprice_expire: v.optional(v.string()),
    manage_stock: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    in_stock: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    sku: v.optional(v.string()),
    meta_title: v.optional(v.string()),
    meta_description: v.optional(v.string()),
    meta_keywords: v.optional(v.string()),
    short_description: v.optional(v.string()),
    visible: v.optional(v.string()),
    status: v.optional(v.string()),
    backorder_status: v.optional(v.string()),
    weight: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    barcode: v.optional(v.string()),
    reindex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    taxable: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    options: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    harmonized_system_code: v.optional(v.string()),
    country_of_origin: v.optional(v.string()),
    width: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    height: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    length: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    gtin: v.optional(v.string()),
    clear_cache: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    lang_id: v.optional(v.string()),
    model: v.optional(v.string()),
    available_for_sale: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getSubscriberListJsonHandler = defineHandler({
  query: v.object({
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    subscribed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    store_id: v.optional(v.string()),
    email: v.optional(v.string()),
    params: v.optional(v.string(), 'force_all'),
    exclude: v.optional(v.string()),
    created_from: v.optional(v.string()),
    created_to: v.optional(v.string()),
    modified_from: v.optional(v.string()),
    modified_to: v.optional(v.string()),
    page_cursor: v.optional(v.string()),
    response_fields: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          subscribers: v.array(SubscriberSchema),
          total_count: v.pipe(v.number(), v.integer()),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getTaxClassInfoJsonHandler = defineHandler({
  query: v.object({
    tax_class_id: v.string(),
    store_id: v.optional(v.string()),
    lang_id: v.optional(v.string()),
    params: v.optional(v.string(), 'tax_class_id,name,avail'),
    response_fields: v.optional(v.string()),
    exclude: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: TaxClassSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getWebhookCountJsonHandler = defineHandler({
  query: v.partial(
    v.object({
      entity: v.string(),
      action: v.string(),
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ webhook_count: v.pipe(v.number(), v.integer()) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const postWebhookCreateJsonHandler = defineHandler({
  query: v.object({
    entity: v.string(),
    action: v.string(),
    callback: v.optional(v.string()),
    label: v.optional(v.string()),
    fields: v.optional(v.string(), 'force_all'),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    store_id: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ id: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const deleteWebhookDeleteJsonHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ deleted: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getWebhookEventsJsonHandler = defineHandler({
  response: v.partial(
    v.object({
      result: v.partial(
        v.object({
          events: v.array(
            v.partial(
              v.object({ action: v.string(), entity: v.string(), webhook_name: v.string() }),
            ),
          ),
        }),
      ),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const getWebhookListJsonHandler = defineHandler({
  query: v.object({
    params: v.optional(v.string(), 'id,entity,action,callback'),
    start: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    entity: v.optional(v.string()),
    action: v.optional(v.string()),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    ids: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ webhook: v.array(WebhookSchema) })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})

export const putWebhookUpdateJsonHandler = defineHandler({
  query: v.object({
    id: v.string(),
    callback: v.optional(v.string()),
    label: v.optional(v.string()),
    fields: v.optional(v.string()),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      result: v.partial(v.object({ updated: v.string() })),
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
})
