import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const A2CDateTimeSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'format?': 'string',
  'value?': 'string',
})

export type A2CDateTime = typeof A2CDateTimeSchema.infer

export const AccountCartAddSchema = type({
  '3dcart_access_token?': type('string').describe('3DCart Token'),
  '3dcart_private_key?': type('string').describe('3DCart Private Key'),
  '3dcartapi_api_key?': type('string').describe('3DCart API Key'),
  'amazon_access_key_id?': type('string').describe('Amazon Secret Key Id'),
  'amazon_access_token?': type('string').describe(
    'MWS Auth Token. Access token authorizing the app to access resources on behalf of a user',
  ),
  'amazon_marketplaces_ids?': type('string').describe(
    'Amazon Marketplace IDs comma separated string',
  ),
  'amazon_secret_key?': type('string').describe('Amazon Secret Key'),
  'amazon_seller_id?': type('string').describe('Amazon Seller ID (Merchant token)'),
  'amazon_sp_api_environment?': type('string').describe('Amazon SP API environment'),
  amazon_sp_aws_region: type("'eu-west-1' | 'us-east-1' | 'us-west-2'").describe(
    'Amazon AWS Region',
  ),
  amazon_sp_aws_role_arn: type('string').describe('Amazon AWS Role ARN'),
  amazon_sp_aws_user_key_id: type('string').describe('Amazon AWS user access key ID'),
  amazon_sp_aws_user_secret: type('string').describe('Amazon AWS user secret access key'),
  amazon_sp_client_id: type('string').describe('Amazon SP API app client id'),
  amazon_sp_client_secret: type('string').describe('Amazon SP API app client secret'),
  amazon_sp_refresh_token: type('string').describe('Amazon SP API OAuth refresh token'),
  'aspdotnetstorefront_api_pass?': type('string').describe('AspDotNetStorefront API Password'),
  'aspdotnetstorefront_api_user?': type('string').describe(
    "It's a AspDotNetStorefront account for which API is available",
  ),
  'bigcommerceapi_access_token?': type('string').describe(
    'Access token authorizing the app to access resources on behalf of a user',
  ),
  'bigcommerceapi_admin_account?': type('string').describe(
    "It's a BigCommerce account for which API is enabled",
  ),
  'bigcommerceapi_api_key?': type('string').describe('Bigcommerce API Key'),
  'bigcommerceapi_api_path?': type('string').describe('BigCommerce API URL'),
  'bigcommerceapi_client_id?': type('string').describe('Client ID of the requesting app'),
  'bigcommerceapi_context?': type('string').describe('API Path section unique to the store'),
  'bridge_url?': type('string').describe(
    'This parameter allows to set up store with custom bridge url (also you must use store_root parameter if a bridge folder is not in the root folder of the store)',
  ),
  cart_id: type
    .enumerated(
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
    )
    .describe('Store’s identifier which you can get from cart_list method'),
  'commercehq_api_key?': type('string').describe('CommerceHQ api key'),
  'commercehq_api_password?': type('string').describe('CommerceHQ api password'),
  'db_tables_prefix?': type('string').describe('DB tables prefix'),
  'demandware_api_password?': type('string').describe('Demandware api password'),
  'demandware_client_id?': type('string').describe('Demandware client id'),
  'demandware_user_name?': type('string').describe('Demandware user name'),
  'demandware_user_password?': type('string').describe('Demandware user password'),
  'ebay_access_token?': type('string').describe('Used to authenticate API requests.'),
  'ebay_client_id?': type('string').describe('Application ID (AppID).'),
  'ebay_client_secret?': type('string').describe('Shared Secret from eBay application'),
  'ebay_environment?': type('string').describe('eBay environment'),
  'ebay_refresh_token?': type('string').describe('Used to renew the access token.'),
  'ebay_runame?': type('string').describe(
    'The RuName value that eBay assigns to your application.',
  ),
  'ebay_site_id?': type('number.integer').describe('eBay global ID'),
  'ecwid_acess_token?': type('string').describe(
    'Access token authorizing the app to access resources on behalf of a user',
  ),
  'ecwid_store_id?': type('string').describe('Store Id'),
  'etsy_access_token?': type('string').describe(
    'Access token authorizing the app to access resources on behalf of a user',
  ),
  etsy_client_id: type('string').describe('Etsy Client Id'),
  'etsy_keystring?': type('string').describe('Etsy keystring'),
  etsy_refresh_token: type('string').describe('Etsy Refresh token'),
  'etsy_shared_secret?': type('string').describe('Etsy shared secret'),
  'etsy_token_secret?': type('string').describe(
    'Secret token authorizing the app to access resources on behalf of a user',
  ),
  'ftp_host?': type('string').describe('FTP connection host'),
  'ftp_password?': type('string').describe('FTP Password'),
  'ftp_port?': type('number.integer').describe('FTP Port'),
  'ftp_store_dir?': type('string').describe('FTP Store dir'),
  'ftp_user?': type('string').describe('FTP User'),
  'hybris_client_id?': type('string').describe('Omni Commerce Connector Client ID'),
  'hybris_client_secret?': type('string').describe('Omni Commerce Connector Client Secret'),
  'hybris_password?': type('string').describe('User password'),
  'hybris_username?': type('string').describe('User Name'),
  'hybris_websites?': type(
    type(
      type({
        storeIds: type('string[]').and(type('unknown[] >= 1')),
        uid: 'string',
        url: 'string',
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('Websites to stores mapping data'),
  'lightspeed_api_key?': type('string').describe('LightSpeed api key'),
  'lightspeed_api_secret?': type('string').describe('LightSpeed api secret'),
  'magento_access_token?': type('string').describe('Magento Access Token'),
  'magento_consumer_key?': type('string').describe('Magento Consumer Key'),
  'magento_consumer_secret?': type('string').describe('Magento Consumer Secret'),
  'magento_token_secret?': type('string').describe('Magento Token Secret'),
  'mercado_libre_app_id?': type('string').describe('Mercado Libre App ID'),
  'mercado_libre_app_secret_key?': type('string').describe('Mercado Libre App Secret Key'),
  'mercado_libre_refresh_token?': type('string').describe('Mercado Libre Refresh Token'),
  'neto_api_key?': type('string').describe('Neto API Key'),
  'neto_api_username?': type('string').describe('Neto User Name'),
  'prestashop_webservice_key?': type('string').describe('Prestashop webservice key'),
  'shopify_access_token?': type('string').describe(
    'Access token authorizing the app to access resources on behalf of a user',
  ),
  'shopify_api_key?': type('string').describe('Shopify API Key'),
  'shopify_api_password?': type('string').describe('Shopify API Password'),
  'shopify_shared_secret?': type('string').describe('Shared secret'),
  'shopware_access_key?': type('string').describe('Shopware access key'),
  'shopware_api_key?': type('string').describe('Shopware api key'),
  'shopware_api_secret?': type('string').describe('Shopware client secret access key'),
  'squarespace_api_key?': type('string').describe('Squarespace API Key'),
  'store_key?': type('string').describe(
    'Set this parameter if bridge is already uploaded to store',
  ),
  'store_root?': type('string').describe(
    'Absolute path to the store root directory (used with "bridge_url" parameter)',
  ),
  store_url: type('string').describe(
    'A web address of a store that you would like to connect to API2Cart',
  ),
  'validate_version?': type('boolean').describe('Specify if api2cart should validate cart version'),
  'verify?': type('boolean').describe("Enables or disables cart's verification"),
  'volusion_login?': type('string').describe("It's a Volusion account for which API is enabled"),
  'volusion_password?': type('string').describe('Volusion API Password'),
  'walmart_channel_type?': type('string').describe('Walmart WM_CONSUMER.CHANNEL.TYPE header'),
  'walmart_client_id?': type('string').describe('Walmart client ID'),
  'walmart_client_secret?': type('string').describe('Walmart client secret'),
  'walmart_environment?': type('string').describe('Walmart environment'),
  'wc_consumer_key?': type('string').describe('Woocommerce consumer key'),
  'wc_consumer_secret?': type('string').describe('Woocommerce consumer secret'),
  'wix_app_id?': type('string').describe('Wix App ID'),
  'wix_app_secret_key?': type('string').describe('Wix App Secret Key'),
  'wix_refresh_token?': type('string').describe('Wix refresh token'),
  'zid_access_token?': type('string').describe('Zid Access Token'),
  'zid_authorization?': type('string').describe('Zid Authorization'),
  'zid_client_id?': type('number.integer').describe('Zid Client ID'),
  'zid_client_secret?': type('string').describe('Zid Client Secret'),
  'zid_refresh_token?': type('string').describe('Zid refresh token'),
})

export type AccountCartAdd = typeof AccountCartAddSchema.infer

export const BaseCustomerSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'email?': 'string',
  'first_name?': 'string',
  'id?': 'string',
  'last_name?': 'string',
  'phone?': 'string',
})

export type BaseCustomer = typeof BaseCustomerSchema.infer

export const BasketItemOptionSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'used_in_combination?': 'boolean',
  'value?': 'string',
  'value_id?': 'string',
})

export type BasketItemOption = typeof BasketItemOptionSchema.infer

export const BasketItemSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'options?': type(BasketItemOptionSchema).array(),
  'parent_id?': 'string',
  'price?': 'number',
  'product_id?': 'string',
  'quantity?': 'number',
  'sku?': 'string',
  'tax?': 'number',
  'variant_id?': 'string',
  'weight?': 'number',
  'weight_unit?': 'string',
})

export type BasketItem = typeof BasketItemSchema.infer

export const CurrencySchema = type({
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'custom_fields?': type({}),
  'default?': 'boolean',
  'id?': 'string',
  'iso3?': 'string',
  'name?': 'string',
  'rate?': 'number',
  'symbol_left?': 'string',
  'symbol_right?': 'string',
})

export type Currency = typeof CurrencySchema.infer

export const BasketSchema = type({
  'additional_fields?': type({}),
  'basket_products?': type(BasketItemSchema).array(),
  'basket_url?': 'string',
  'created_at?': A2CDateTimeSchema,
  'currency?': CurrencySchema,
  'custom_fields?': type({}),
  'customer?': BaseCustomerSchema,
  'id?': 'string',
  'modified_at?': A2CDateTimeSchema,
})

export type Basket = typeof BasketSchema.infer

export const BasketLiveShippingServiceSchema = type({
  'additional_fields?': type({}),
  'callback?': 'string',
  'callback_err_cnt?': 'number.integer',
  'custom_fields?': type({}),
  'enabled_on_store?': 'boolean',
  'id?': 'string',
  'name?': 'string',
})

export type BasketLiveShippingService = typeof BasketLiveShippingServiceSchema.infer

export const ImageSchema = type({
  'additional_fields?': type({}),
  'alt?': 'string',
  'avail?': 'boolean',
  'create_at?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'file_name?': 'string',
  'http_path?': 'string',
  'id?': 'string',
  'mime-type?': 'string',
  'modified_at?': A2CDateTimeSchema,
  'size?': 'number.integer',
  'sort_order?': 'number.integer',
  'type?': 'string',
})

export type Image = typeof ImageSchema.infer

export const BrandSchema = type({
  'active?': 'boolean',
  'additional_fields?': type({}),
  'created_time?': 'string',
  'custom_fields?': type({}),
  'full_description?': 'string',
  'id?': 'string',
  'images?': type(ImageSchema).array(),
  'meta_description?': 'string',
  'meta_keywords?': 'string',
  'meta_title?': 'string',
  'modified_time?': 'string',
  'name?': 'string',
  'short_description?': 'string',
  'stores_ids?': 'string[]',
  'url?': 'string',
})

export type Brand = typeof BrandSchema.infer

export const OrderShippingMethodSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
})

export type OrderShippingMethod = typeof OrderShippingMethodSchema.infer

export const CarrierSchema = type({
  'active?': 'boolean',
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'shipping_methods?': type(OrderShippingMethodSchema).array(),
})

export type Carrier = typeof CarrierSchema.infer

export const CartShippingZoneSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'country?': 'string',
  'country_iso2_codes?': 'string[]',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
})

export type CartShippingZone = typeof CartShippingZoneSchema.infer

export const CartChannelSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'is_enabled?': 'boolean',
  'name?': 'string',
  'platform?': 'string',
})

export type CartChannel = typeof CartChannelSchema.infer

export const LanguageSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'iso_code?': 'string',
  'name?': 'string',
})

export type Language = typeof LanguageSchema.infer

export const InfoSchema = type({
  'additional_fields?': type({}),
  'city?': 'string',
  'country?': 'string',
  'custom_fields?': type({}),
  'email?': 'string',
  'owner?': 'string',
  'phone?': 'string',
  'state?': 'string',
  'state_code?': 'string',
  'street_address?': 'string',
  'street_address_line_2?': 'string',
  'zip_code?': 'string',
})

export type Info = typeof InfoSchema.infer

export const CartStoreInfoSchema = type({
  'active?': 'boolean',
  'additional_fields?': type({}),
  'carrier_info?': type(CarrierSchema).array(),
  'channels?': type(CartChannelSchema).array(),
  'country?': 'string',
  'currency?': CurrencySchema,
  'custom_fields?': type({}),
  'default_warehouse_id?': 'string',
  'dimension_unit?': 'string',
  'language?': 'string',
  'multi_store_url?': 'string',
  'name?': 'string',
  'prices_include_tax?': 'boolean',
  'root_category_id?': 'string',
  'store_currencies?': type(CurrencySchema).array(),
  'store_id?': 'string',
  'store_languages?': type(LanguageSchema).array(),
  'store_owner_info?': InfoSchema,
  'timezone?': 'string',
  'weight_unit?': 'string',
})

export type CartStoreInfo = typeof CartStoreInfoSchema.infer

export const CountrySchema = type({
  'additional_fields?': type({}),
  'code2?': 'string',
  'code3?': 'string',
  'custom_fields?': type({}),
  'name?': 'string',
})

export type Country = typeof CountrySchema.infer

export const StateSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'name?': 'string',
})

export type State = typeof StateSchema.infer

export const CustomerAddressSchema = type({
  'additional_fields?': type({}),
  'address1?': 'string',
  'address2?': 'string',
  'city?': 'string',
  'company?': 'string',
  'country?': CountrySchema,
  'custom_fields?': type({}),
  'default?': 'boolean',
  'fax?': 'string',
  'first_name?': 'string',
  'gender?': 'string',
  'id?': 'string',
  'last_name?': 'string',
  'phone?': 'string',
  'postcode?': 'string',
  'region?': 'string',
  'state?': StateSchema,
  'type?': 'string',
  'website?': 'string',
})

export type CustomerAddress = typeof CustomerAddressSchema.infer

export const CartWarehouseSchema = type({
  'additional_fields?': type({}),
  'address?': CustomerAddressSchema,
  'avail?': 'boolean',
  'carriers_ids?': 'string[]',
  'custom_fields?': type({}),
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
  'stores_ids?': 'string[]',
})

export type CartWarehouse = typeof CartWarehouseSchema.infer

export const CartSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'db_prefix?': 'string',
  'name?': 'string',
  'shipping_zones?': type(CartShippingZoneSchema).array(),
  'stores_info?': type(CartStoreInfoSchema).array(),
  'url?': 'string',
  'version?': 'string',
  'warehouses?': type(CartWarehouseSchema).array(),
})

export type Cart = typeof CartSchema.infer

export const CartConfigUpdateSchema = type({
  'custom_fields?': type({}).describe(
    'This parameter sets the list of params to the shopping cart.',
  ),
  'db_tables_prefix?': type('string').describe(
    'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
  ),
  'store_id?': type('string').describe('Store Id'),
})

export type CartConfigUpdate = typeof CartConfigUpdateSchema.infer

export const CartCouponAddSchema = type({
  action_amount: type('number').describe('Defines the discount amount value.'),
  action_apply_to: type("'order_total' | 'item_price' | 'shipping'").describe(
    'Defines where discount should be applied',
  ),
  'action_condition_entity?': type('string').describe('Defines entity for action condition.'),
  'action_condition_key?': type('string').describe(
    'Defines entity attribute code for action condition.',
  ),
  'action_condition_operator?': type('string').describe('Defines condition operator.'),
  'action_condition_value?': type('string').describe(
    'Defines condition attribute value/s. Can be comma separated string.',
  ),
  action_scope: type("'order' | 'matching_items'").describe(
    'Specify how discount should be applied. If scope=matching_items, then discount will be applied to each of the items that match action conditions. Scope order means that discount will be applied once.',
  ),
  action_type: type("'percent' | 'fixed'").describe('Coupon discount type'),
  code: type('string').describe('Coupon code'),
  'codes?': type('string[]').describe('Entity codes'),
  'date_end?': type('string').describe('Defines when discount code will be expired.'),
  'date_start?': type('string').describe('Defines when discount code will be available.'),
  'name?': type('string').describe('Coupon name'),
  'store_id?': type('string').describe('Store Id'),
  'usage_limit?': type('number.integer').describe('Usage limit for coupon.'),
  'usage_limit_per_customer?': type('number.integer').describe('Usage limit per customer.'),
})

export type CartCouponAdd = typeof CartCouponAddSchema.infer

export const CartMetaDataSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'key?': 'string',
  'namespace?': 'string',
  'value?': 'string',
})

export type CartMetaData = typeof CartMetaDataSchema.infer

export const CouponConditionSchema = scope({
  CouponConditionSchema: {
    'additional_fields?': {},
    'custom_fields?': {},
    'entity?': 'string',
    'id?': 'string',
    'key?': 'string',
    'logic_operator?': 'string',
    'match_items?': 'string',
    'operator?': 'string',
    'sub-conditions?': 'CouponConditionSchema[]',
    'value?': 'string',
  },
}).export().CouponConditionSchema

export type CouponCondition = typeof CouponConditionSchema.infer

export const CatalogPriceRuleActionSchema = type({
  'additional_fields?': type({}),
  'apply_to?': 'string',
  'conditions?': type(CouponConditionSchema).array(),
  'currency_code?': 'string',
  'custom_fields?': type({}),
  'include_tax?': 'boolean',
  'quantity?': 'number',
  'scope?': 'string',
  'type?': 'string',
  'value?': 'number',
})

export type CatalogPriceRuleAction = typeof CatalogPriceRuleActionSchema.infer

export const CatalogPriceRuleSchema = type({
  'actions?': type(CatalogPriceRuleActionSchema).array(),
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'conditions?': type(CouponConditionSchema).array(),
  'created_time?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'date_end?': A2CDateTimeSchema,
  'date_start?': A2CDateTimeSchema,
  'description?': 'string',
  'gid?': 'string',
  'id?': 'string',
  'name?': 'string',
  'short_description?': 'string',
  'type?': 'string',
  'usage_count?': 'number',
  'uses_per_order_limit?': 'number.integer',
})

export type CatalogPriceRule = typeof CatalogPriceRuleSchema.infer

export const CategorySchema = type({
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'created_at?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'description?': 'string',
  'id?': 'string',
  'images?': type(ImageSchema).array(),
  'keywords?': 'string',
  'meta_description?': 'string',
  'meta_title?': 'string',
  'modified_at?': A2CDateTimeSchema,
  'name?': 'string',
  'parent_id?': 'string',
  'path?': 'string',
  'seo_url?': 'string',
  'short_description?': 'string',
  'sort_order?': 'number.integer',
  'stores_ids?': 'string[]',
})

export type Category = typeof CategorySchema.infer

export const ProductAdvancedPriceSchema = type({
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'custom_fields?': type({}),
  'expire_time?': A2CDateTimeSchema,
  'group_id?': 'string',
  'id?': 'string',
  'quantity_from?': 'number',
  'start_time?': A2CDateTimeSchema,
  'value?': 'number',
})

export type ProductAdvancedPrice = typeof ProductAdvancedPriceSchema.infer

export const ProductChildItemCombinationSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'option_id?': 'string',
  'option_value_id?': 'string',
})

export type ProductChildItemCombination = typeof ProductChildItemCombinationSchema.infer

export const ProductInventorySchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'in_stock?': 'boolean',
  'priority?': 'number.integer',
  'quantity?': 'number',
  'warehouse_id?': 'string',
})

export type ProductInventory = typeof ProductInventorySchema.infer

export const ChildSchema = type({
  'additional_fields?': type({}),
  'advanced_price?': type(ProductAdvancedPriceSchema).array(),
  'allow_backorders?': 'boolean',
  'avail_for_sale?': 'boolean',
  'combination?': type(ProductChildItemCombinationSchema).array(),
  'cost_price?': 'number',
  'created_time?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'default_price?': 'number',
  'default_qty_in_pack?': 'number',
  'dimensions_unit?': 'string',
  'ean?': 'string',
  'full_description?': 'string',
  'gtin?': 'string',
  'height?': 'number',
  'id?': 'string',
  'images?': type(ImageSchema).array(),
  'in_stock?': 'boolean',
  'inventory?': type(ProductInventorySchema).array(),
  'inventory_level?': 'number',
  'is_qty_in_pack_fixed?': 'boolean',
  'isbn?': 'string',
  'length?': 'number',
  'list_price?': 'number',
  'manage_stock?': 'boolean',
  'meta_description?': 'string',
  'meta_keywords?': 'string',
  'meta_title?': 'string',
  'min_quantity?': 'number',
  'modified_time?': A2CDateTimeSchema,
  'mpn?': 'string',
  'name?': 'string',
  'parent_id?': 'string',
  'short_description?': 'string',
  'sku?': 'string',
  'sort_order?': 'number.integer',
  'tax_class_id?': 'string',
  'upc?': 'string',
  'weight?': 'number',
  'weight_unit?': 'string',
  'wholesale_price?': 'number',
  'width?': 'number',
})

export type Child = typeof ChildSchema.infer

export const CouponActionSchema = type({
  'additional_fields?': type({}),
  'amount?': 'number',
  'apply_to?': 'string',
  'conditions?': type(CouponConditionSchema).array(),
  'currency_code?': 'string',
  'custom_fields?': type({}),
  'discount_quantity_step?': 'number.integer',
  'discounted_quantity?': 'number',
  'include_tax?': 'boolean',
  'logic_operator?': 'string',
  'scope?': 'string',
  'type?': 'string',
})

export type CouponAction = typeof CouponActionSchema.infer

export const CouponCodeSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'used_times?': 'number.integer',
})

export type CouponCode = typeof CouponCodeSchema.infer

export const CouponHistorySchema = type({
  'additional_fields?': type({}),
  'amount?': 'number',
  'custom_fields?': type({}),
  'order_id?': 'string',
})

export type CouponHistory = typeof CouponHistorySchema.infer

export const CouponSchema = type({
  'actions?': type(CouponActionSchema).array(),
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'code?': 'string',
  'codes?': type(CouponCodeSchema).array(),
  'conditions?': type(CouponConditionSchema).array(),
  'custom_fields?': type({}),
  'date_end?': A2CDateTimeSchema,
  'date_start?': A2CDateTimeSchema,
  'description?': 'string',
  'id?': 'string',
  'logic_operator?': 'string',
  'name?': 'string',
  'priority?': 'number.integer',
  'usage_history?': type(CouponHistorySchema).array(),
  'usage_limit?': 'number.integer',
  'usage_limit_per_customer?': 'number.integer',
  'used_times?': 'number.integer',
})

export type Coupon = typeof CouponSchema.infer

export const CustomerGroupSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
})

export type CustomerGroup = typeof CustomerGroupSchema.infer

export const CustomerSchema = type({
  'additional_fields?': type({}),
  'address_book?': type(CustomerAddressSchema).array(),
  'birth_day?': A2CDateTimeSchema,
  'company?': 'string',
  'created_time?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'email?': 'string',
  'fax?': 'string',
  'first_name?': 'string',
  'gender?': 'string',
  'group?': type(CustomerGroupSchema).array(),
  'id?': 'string',
  'ip_address?': 'string',
  'last_login?': A2CDateTimeSchema,
  'last_name?': 'string',
  'last_order_id?': 'string',
  'login?': 'string',
  'modified_time?': A2CDateTimeSchema,
  'news_letter_subscription?': 'boolean',
  'orders_count?': 'number.integer',
  'phone?': 'string',
  'status?': 'string',
  'stores_ids?': 'string[]',
  'website?': 'string',
})

export type Customer = typeof CustomerSchema.infer

export const CustomerAddSchema = type({
  'address?': type(
    type({
      'address_book_address1?': type('string').describe(
        "Specifies customer's first address in the address book",
      ),
      'address_book_address2?': type('string').describe(
        "Specifies customer's second address in the address book",
      ),
      'address_book_city?': type('string').describe(
        "Specifies customer's city in the address book",
      ),
      'address_book_company?': type('string').describe(
        "Specifies customer's company name in the address book",
      ),
      'address_book_country?': type('string').describe('ISO code or name of country'),
      'address_book_default?': type('boolean').describe(
        'Defines whether the address is used by default',
      ),
      'address_book_fax?': type('string').describe("Specifies customer's fax in the address book"),
      'address_book_first_name?': type('string').describe(
        "Specifies customer's first name in the address book",
      ),
      'address_book_gender?': type('string').describe("Specifies customer's gender"),
      'address_book_last_name?': type('string').describe(
        "Specifies customer's last name in the address book",
      ),
      'address_book_phone?': type('string').describe(
        "Specifies customer's phone number in the address book",
      ),
      'address_book_postcode?': type('string').describe("Specifies customer's postcode"),
      'address_book_region?': type('string').describe("Specifies customer's region"),
      'address_book_state?': type('string').describe('ISO code or name of state.'),
      'address_book_type?': type('string').describe("Specifies customer's address type"),
      'address_book_website?': type('string').describe(
        "Specifies customer's website in the address book",
      ),
    }),
  ).array(),
  'birth_day?': type('string').describe("Defines customer's birthday"),
  'company?': type('string').describe("Defines customer's company"),
  'created_time?': type('string').describe("Entity's date creation"),
  email: type('string').describe("Defines customer's email"),
  'fax?': type('string').describe("Defines customer's fax"),
  first_name: type('string').describe("Defines customer's first name"),
  'gender?': type('string').describe("Defines customer's gender"),
  'group?': type('string').describe('Defines the group where the customer'),
  'last_login?': type('string').describe("Defines customer's last login time"),
  last_name: type('string').describe("Defines customer's last name"),
  'login?': type('string').describe("Specifies customer's login name"),
  'modified_time?': type('string').describe("Entity's date modification"),
  'news_letter_subscription?': type('boolean').describe(
    'Defines whether the newsletter subscription is available for the user',
  ),
  'password?': type('string').describe("Defines customer's unique password"),
  'phone?': type('string').describe("Defines customer's phone number"),
  'status?': type('string').describe("Defines customer's status"),
  'store_id?': type('string').describe('Store Id'),
  'website?': type('string').describe('Link to customer website'),
})

export type CustomerAdd = typeof CustomerAddSchema.infer

export const CustomerAttributeValueSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'value?': 'string',
})

export type CustomerAttributeValue = typeof CustomerAttributeValueSchema.infer

export const CustomerAttributeSchema = type({
  'additional_fields?': type({}),
  'attribute_id?': 'string',
  'code?': 'string',
  'custom_fields?': type({}),
  'name?': 'string',
  'type?': 'string',
  'values?': type(CustomerAttributeValueSchema).array(),
})

export type CustomerAttribute = typeof CustomerAttributeSchema.infer

export const GiftCardSchema = type({
  'additional_fields?': type({}),
  'amount?': 'number',
  'avail_to?': 'string',
  'code?': 'string',
  'created_at?': 'string',
  'currency_code?': 'string',
  'custom_fields?': type({}),
  'free_product_ids?': 'string',
  'id?': 'string',
  'initial_amount?': 'number',
  'issuer_email?': 'string',
  'issuer_name?': 'string',
  'message?': 'string',
  'name?': 'string',
  'recipient_email?': 'string',
  'recipient_name?': 'string',
  'status?': 'string',
  'type?': 'string',
  'usage_history?': type(CouponHistorySchema).array(),
})

export type GiftCard = typeof GiftCardSchema.infer

export const PaginationSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'next?': 'string',
  'previous?': 'string',
})

export type Pagination = typeof PaginationSchema.infer

export const StoreAttributeSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'default_values?': 'string[]',
  'id?': 'string',
  'lang_id?': 'string',
  'name?': 'string',
  'position?': 'number.integer',
  'required?': 'boolean',
  'store_id?': 'string',
  'system?': 'boolean',
  'type?': 'string',
  'values?': 'string[]',
  'visible?': 'boolean',
})

export type StoreAttribute = typeof StoreAttributeSchema.infer

export const ResponseAttributeListResultSchema = type({
  'additional_fields?': type({}),
  'attribute?': type(StoreAttributeSchema).array(),
  'attributes_count?': 'number.integer',
  'custom_fields?': type({}),
})

export type ResponseAttributeListResult = typeof ResponseAttributeListResultSchema.infer

export const ModelResponseAttributeListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseAttributeListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseAttributeList = typeof ModelResponseAttributeListSchema.infer

export const ResponseCartCatalogPriceRulesListResultSchema = type({
  'additional_fields?': type({}),
  'catalog_price_rules?': type(CatalogPriceRuleSchema).array(),
  'catalog_price_rules_count?': 'number.integer',
  'custom_fields?': type({}),
})

export type ResponseCartCatalogPriceRulesListResult =
  typeof ResponseCartCatalogPriceRulesListResultSchema.infer

export const ModelResponseCartCatalogPriceRulesListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartCatalogPriceRulesListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCartCatalogPriceRulesList =
  typeof ModelResponseCartCatalogPriceRulesListSchema.infer

export const ResponseCartCouponListResultSchema = type({
  'additional_fields?': type({}),
  'coupon?': type(CouponSchema).array(),
  'coupon_count?': 'number.integer',
  'custom_fields?': type({}),
})

export type ResponseCartCouponListResult = typeof ResponseCartCouponListResultSchema.infer

export const ModelResponseCartCouponListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartCouponListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCartCouponList = typeof ModelResponseCartCouponListSchema.infer

export const ResponseCartGiftcardListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'gift_card?': type(GiftCardSchema).array(),
})

export type ResponseCartGiftcardListResult = typeof ResponseCartGiftcardListResultSchema.infer

export const ModelResponseCartGiftCardListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartGiftcardListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCartGiftCardList = typeof ModelResponseCartGiftCardListSchema.infer

export const ResponseCartMetaDataListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'items?': type(CartMetaDataSchema).array(),
  'total_count?': 'number.integer',
})

export type ResponseCartMetaDataListResult = typeof ResponseCartMetaDataListResultSchema.infer

export const ModelResponseCartMetaDataListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartMetaDataListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCartMetaDataList = typeof ModelResponseCartMetaDataListSchema.infer

export const ScriptSchema = type({
  'additional_fields?': type({}),
  'created_time?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'description?': 'string',
  'event?': 'string',
  'html?': 'string',
  'id?': 'string',
  'load_method?': 'string',
  'modified_time?': A2CDateTimeSchema,
  'name?': 'string',
  'scope?': 'string',
  'src?': 'string',
})

export type Script = typeof ScriptSchema.infer

export const ResponseCartScriptListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'scripts?': type(ScriptSchema).array(),
  'total_count?': 'number.integer',
})

export type ResponseCartScriptListResult = typeof ResponseCartScriptListResultSchema.infer

export const ModelResponseCartScriptListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartScriptListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCartScriptList = typeof ModelResponseCartScriptListSchema.infer

export const ResponseCategoryListResultSchema = type({
  'additional_fields?': type({}),
  'categories_count?': 'number.integer',
  'category?': type(CategorySchema).array(),
  'custom_fields?': type({}),
})

export type ResponseCategoryListResult = typeof ResponseCategoryListResultSchema.infer

export const ModelResponseCategoryListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCategoryListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCategoryList = typeof ModelResponseCategoryListSchema.infer

export const ResponseCustomerAttributeListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'items?': type(CustomerAttributeSchema).array(),
  'total_count?': 'number.integer',
})

export type ResponseCustomerAttributeListResult =
  typeof ResponseCustomerAttributeListResultSchema.infer

export const ModelResponseCustomerAttributeListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCustomerAttributeListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCustomerAttributeList =
  typeof ModelResponseCustomerAttributeListSchema.infer

export const ResponseCustomerGroupListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'group?': type(CustomerGroupSchema).array(),
  'group_count?': 'number.integer',
})

export type ResponseCustomerGroupListResult = typeof ResponseCustomerGroupListResultSchema.infer

export const ModelResponseCustomerGroupListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCustomerGroupListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCustomerGroupList = typeof ModelResponseCustomerGroupListSchema.infer

export const ResponseCustomerListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'customer?': type(CustomerSchema).array(),
  'customers_count?': 'number.integer',
})

export type ResponseCustomerListResult = typeof ResponseCustomerListResultSchema.infer

export const ModelResponseCustomerListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCustomerListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseCustomerList = typeof ModelResponseCustomerListSchema.infer

export const OrderItemOptionSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
  'option_id?': 'string',
  'price?': 'number',
  'product_option_value_id?': 'string',
  'type?': 'string',
  'value?': 'string',
  'weight?': 'number',
})

export type OrderItemOption = typeof OrderItemOptionSchema.infer

export const OrderItemSchema = type({
  'additional_fields?': type({}),
  'barcode?': 'string',
  'custom_fields?': type({}),
  'discount_amount?': 'number',
  'model?': 'string',
  'name?': 'string',
  'options?': type(OrderItemOptionSchema).array(),
  'order_product_id?': 'string',
  'parent_order_product_id?': 'string',
  'price?': 'number',
  'price_inc_tax?': 'number',
  'product_id?': 'string',
  'quantity?': 'number',
  'tax_percent?': 'number',
  'tax_value?': 'number',
  'tax_value_after_discount?': 'number',
  'total_price?': 'number',
  'variant_id?': 'string',
  'weight?': 'number',
  'weight_unit?': 'string',
})

export type OrderItem = typeof OrderItemSchema.infer

export const OrderTotalsSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'discount?': 'number',
  'shipping?': 'number',
  'subtotal?': 'number',
  'tax?': 'number',
  'total?': 'number',
})

export type OrderTotals = typeof OrderTotalsSchema.infer

export const OrderAbandonedSchema = type({
  'additional_fields?': type({}),
  'basket_id?': 'string',
  'basket_url?': 'string',
  'created_at?': A2CDateTimeSchema,
  'currency?': CurrencySchema,
  'custom_fields?': type({}),
  'customer?': BaseCustomerSchema,
  'id?': 'string',
  'modified_at?': A2CDateTimeSchema,
  'order_products?': type(OrderItemSchema).array(),
  'totals?': OrderTotalsSchema,
})

export type OrderAbandoned = typeof OrderAbandonedSchema.infer

export const ResponseOrderAbandonedListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'order?': type(OrderAbandonedSchema).array(),
})

export type ResponseOrderAbandonedListResult = typeof ResponseOrderAbandonedListResultSchema.infer

export const ModelResponseOrderAbandonedListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderAbandonedListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseOrderAbandonedList = typeof ModelResponseOrderAbandonedListSchema.infer

export const OrderTotalsNewDiscountSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'type?': 'string',
  'value?': 'number',
})

export type OrderTotalsNewDiscount = typeof OrderTotalsNewDiscountSchema.infer

export const OrderPaymentMethodSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
})

export type OrderPaymentMethod = typeof OrderPaymentMethodSchema.infer

export const OrderStatusRefundItemSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'order_product_id?': 'string',
  'product_id?': 'string',
  'qty?': 'number',
  'refund?': 'number',
  'variant_id?': 'string',
})

export type OrderStatusRefundItem = typeof OrderStatusRefundItemSchema.infer

export const OrderRefundSchema = type({
  'additional_fields?': type({}),
  'comment?': 'string',
  'custom_fields?': type({}),
  'fee?': 'number',
  'id?': 'string',
  'items?': type(OrderStatusRefundItemSchema).array(),
  'modified_time?': A2CDateTimeSchema,
  'shipping?': 'number',
  'tax?': 'number',
  'total?': 'number',
})

export type OrderRefund = typeof OrderRefundSchema.infer

export const OrderStatusHistoryItemSchema = type({
  'additional_fields?': type({}),
  'comment?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'modified_time?': A2CDateTimeSchema,
  'name?': 'string',
  'notify?': 'boolean',
})

export type OrderStatusHistoryItem = typeof OrderStatusHistoryItemSchema.infer

export const OrderStatusRefundSchema = type({
  'additional_fields?': type({}),
  'comment?': 'string',
  'custom_fields?': type({}),
  'fee?': 'number',
  'refunded_items?': type(OrderStatusRefundItemSchema).array(),
  'shipping?': 'number',
  'tax?': 'number',
  'time?': A2CDateTimeSchema,
  'total_refunded?': 'number',
})

export type OrderStatusRefund = typeof OrderStatusRefundSchema.infer

export const OrderStatusSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'history?': type(OrderStatusHistoryItemSchema).array(),
  'id?': 'string',
  'name?': 'string',
  'refund_info?': OrderStatusRefundSchema,
})

export type OrderStatus = typeof OrderStatusSchema.infer

export const OrderTotalSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'shipping_ex_tax?': 'number',
  'subtotal_ex_tax?': 'number',
  'total?': 'number',
  'total_discount?': 'number',
  'total_paid?': 'number',
  'total_tax?': 'number',
  'wrapping_ex_tax?': 'number',
})

export type OrderTotal = typeof OrderTotalSchema.infer

export const OrderSchema = type({
  'additional_fields?': type({}),
  'basket_id?': 'string',
  'billing_address?': CustomerAddressSchema,
  'bundles?': type(OrderItemSchema).array(),
  'channel_id?': 'string',
  'comment?': 'string',
  'create_at?': A2CDateTimeSchema,
  'currency?': CurrencySchema,
  'custom_fields?': type({}),
  'customer?': BaseCustomerSchema,
  'discounts?': type(OrderTotalsNewDiscountSchema).array(),
  'finished_time?': A2CDateTimeSchema,
  'gift_message?': 'string',
  'id?': 'string',
  'modified_at?': A2CDateTimeSchema,
  'order_details_url?': 'string',
  'order_id?': 'string',
  'order_products?': type(OrderItemSchema).array(),
  'payment_method?': OrderPaymentMethodSchema,
  'refunds?': type(OrderRefundSchema).array(),
  'shipping_address?': CustomerAddressSchema,
  'shipping_method?': OrderShippingMethodSchema,
  'shipping_methods?': type(OrderShippingMethodSchema).array(),
  'status?': OrderStatusSchema,
  'store_id?': 'string',
  'total?': OrderTotalSchema,
  'totals?': OrderTotalsSchema,
  'warehouses_ids?': 'string[]',
})

export type Order = typeof OrderSchema.infer

export const ResponseOrderListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'order?': type(OrderSchema).array(),
  'orders_count?': 'number.integer',
})

export type ResponseOrderListResult = typeof ResponseOrderListResultSchema.infer

export const ModelResponseOrderListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseOrderList = typeof ModelResponseOrderListSchema.infer

export const OrderPreestimateShippingSchema = type({
  'additional_fields?': type({}),
  'carrier_code?': 'string',
  'carrier_name?': 'string',
  'custom_fields?': type({}),
  'delivery_time?': 'string',
  'description?': 'string',
  'method_code?': 'string',
  'method_name?': 'string',
  'price?': 'number',
  'price_inc_tax?': 'number',
})

export type OrderPreestimateShipping = typeof OrderPreestimateShippingSchema.infer

export const ResponseOrderPreestimateShippingListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'preestimate_shippings?': type(OrderPreestimateShippingSchema).array(),
  'preestimate_shippings_count?': 'number.integer',
})

export type ResponseOrderPreestimateShippingListResult =
  typeof ResponseOrderPreestimateShippingListResultSchema.infer

export const ModelResponseOrderPreestimateShippingListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderPreestimateShippingListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseOrderPreestimateShippingList =
  typeof ModelResponseOrderPreestimateShippingListSchema.infer

export const ShipmentItemSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'model?': 'string',
  'name?': 'string',
  'order_product_id?': 'string',
  'price?': 'number',
  'product_id?': 'string',
  'quantity?': 'number',
  'variant_id?': 'string',
})

export type ShipmentItem = typeof ShipmentItemSchema.infer

export const ShipmentTrackingNumberSchema = type({
  'additional_fields?': type({}),
  'carrier_id?': 'string',
  'custom_fields?': type({}),
  'tracking_number?': 'string',
})

export type ShipmentTrackingNumber = typeof ShipmentTrackingNumberSchema.infer

export const ShipmentSchema = type({
  'additional_fields?': type({}),
  'created_at?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'id?': 'string',
  'is_shipped?': 'boolean',
  'items?': type(ShipmentItemSchema).array(),
  'modified_time?': A2CDateTimeSchema,
  'order_id?': 'string',
  'shipment_provider?': 'string',
  'tracking_numbers?': type(ShipmentTrackingNumberSchema).array(),
  'warehouse_id?': 'string',
})

export type Shipment = typeof ShipmentSchema.infer

export const ResponseOrderShipmentListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'shipment?': type(ShipmentSchema).array(),
  'shipment_count?': 'number.integer',
})

export type ResponseOrderShipmentListResult = typeof ResponseOrderShipmentListResultSchema.infer

export const ModelResponseOrderShipmentListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderShipmentListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseOrderShipmentList = typeof ModelResponseOrderShipmentListSchema.infer

export const OrderTransactionSchema = type({
  'additional_fields?': type({}),
  'amount?': 'number',
  'avs_message?': 'string',
  'avs_postal_resp_code?': 'string',
  'avs_street_resp_code?': 'string',
  'card_bin?': 'string',
  'card_brand?': 'string',
  'card_last_four?': 'string',
  'created_time?': A2CDateTimeSchema,
  'currency?': 'string',
  'custom_fields?': type({}),
  'cvv_code?': 'string',
  'cvv_message?': 'string',
  'description?': 'string',
  'gateway?': 'string',
  'id?': 'string',
  'is_test_mode?': 'boolean',
  'order_id?': 'string',
  'parent_id?': 'string',
  'reference_number?': 'string',
  'settlement_amount?': 'number',
  'settlement_created_time?': A2CDateTimeSchema,
  'settlement_currency?': 'string',
  'status?': 'string',
  'transaction_id?': 'string',
})

export type OrderTransaction = typeof OrderTransactionSchema.infer

export const ResponseOrderTransactionListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'transactions?': type(OrderTransactionSchema).array(),
  'transactions_count?': 'number.integer',
})

export type ResponseOrderTransactionListResult =
  typeof ResponseOrderTransactionListResultSchema.infer

export const ModelResponseOrderTransactionListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderTransactionListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseOrderTransactionList = typeof ModelResponseOrderTransactionListSchema.infer

export const ProductAttributeSchema = type({
  'additional_fields?': type({}),
  'attribute_group_id?': 'string',
  'attribute_id?': 'string',
  'code?': 'string',
  'custom_fields?': type({}),
  'lang_id?': 'string',
  'name?': 'string',
  'position?': 'number.integer',
  'product_id?': 'string',
  'required?': 'boolean',
  'store_id?': 'string',
  'type?': 'string',
  'value?': 'string',
  'variant_id?': 'string',
  'visible?': 'boolean',
})

export type ProductAttribute = typeof ProductAttributeSchema.infer

export const ResponseProductAttributeListResultSchema = type({
  'additional_fields?': type({}),
  'attribute?': type(ProductAttributeSchema).array(),
  'custom_fields?': type({}),
})

export type ResponseProductAttributeListResult =
  typeof ResponseProductAttributeListResultSchema.infer

export const ModelResponseProductAttributeListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseProductAttributeListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseProductAttributeList = typeof ModelResponseProductAttributeListSchema.infer

export const ResponseProductChildItemListResultSchema = type({
  'additional_fields?': type({}),
  'children?': type(ChildSchema).array(),
  'custom_fields?': type({}),
  'total_count?': 'number.integer',
})

export type ResponseProductChildItemListResult =
  typeof ResponseProductChildItemListResultSchema.infer

export const ModelResponseProductChildItemListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseProductChildItemListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseProductChildItemList = typeof ModelResponseProductChildItemListSchema.infer

export const ProductGroupItemSchema = type({
  'additional_fields?': type({}),
  'child_item_id?': 'string',
  'custom_fields?': type({}),
  'default_qty_in_pack?': 'string',
  'is_qty_in_pack_fixed?': 'boolean',
  'product_id?': 'string',
})

export type ProductGroupItem = typeof ProductGroupItemSchema.infer

export const ProductGroupPriceSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'expire_time?': 'string',
  'group_id?': 'string',
  'id?': 'string',
  'price?': 'number',
  'quantity?': 'number',
  'start_time?': 'string',
  'store_id?': 'string',
})

export type ProductGroupPrice = typeof ProductGroupPriceSchema.infer

export const ProductOptionItemSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'price?': 'string',
  'product_option_item_id?': 'string',
  'quantity?': 'number.integer',
  'sku?': 'string',
  'sort_order?': 'number.integer',
  'type_price?': 'string',
  'weight?': 'string',
})

export type ProductOptionItem = typeof ProductOptionItemSchema.infer

export const ProductOptionSchema = type({
  'additional_fields?': type({}),
  'available?': 'boolean',
  'custom_fields?': type({}),
  'description?': 'string',
  'id?': 'string',
  'name?': 'string',
  'option_items?': type(ProductOptionItemSchema).array(),
  'product_option_id?': 'string',
  'required?': 'boolean',
  'sort_order?': 'number.integer',
  'type?': 'string',
  'used_in_combination?': 'boolean',
})

export type ProductOption = typeof ProductOptionSchema.infer

export const SpecialPriceSchema = type({
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'created_at?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'expired_at?': A2CDateTimeSchema,
  'modified_at?': A2CDateTimeSchema,
  'value?': 'number',
})

export type SpecialPrice = typeof SpecialPriceSchema.infer

export const ProductTierPriceSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'price?': 'number',
  'qty?': 'number',
})

export type ProductTierPrice = typeof ProductTierPriceSchema.infer

export const ProductSchema = type({
  'additional_fields?': type({}),
  'advanced_price?': type(ProductAdvancedPriceSchema).array(),
  'avail_sale?': 'boolean',
  'avail_view?': 'boolean',
  'backorders?': 'string',
  'categories_ids?': 'string[]',
  'cost_price?': 'number',
  'create_at?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'description?': 'string',
  'dimensions_unit?': 'string',
  'group_items?': type(ProductGroupItemSchema).array(),
  'group_price?': type(ProductGroupPriceSchema).array(),
  'height?': 'number',
  'id?': 'string',
  'images?': type(ImageSchema).array(),
  'inventory?': type(ProductInventorySchema).array(),
  'is_downloadable?': 'boolean',
  'is_stock_managed?': 'boolean',
  'is_virtual?': 'boolean',
  'length?': 'number',
  'manage_stock?': 'string',
  'meta_description?': 'string',
  'meta_keywords?': 'string',
  'meta_title?': 'string',
  'modified_at?': A2CDateTimeSchema,
  'name?': 'string',
  'price?': 'number',
  'product_options?': type(ProductOptionSchema).array(),
  'quantity?': 'number',
  'related_products_ids?': 'string[]',
  'seo_url?': 'string',
  'short_description?': 'string',
  'sort_order?': 'number.integer',
  'special_price?': SpecialPriceSchema,
  'stores_ids?': 'string[]',
  'tax_class_id?': 'string',
  'tier_price?': type(ProductTierPriceSchema).array(),
  'type?': 'string',
  'u_brand?': 'string',
  'u_brand_id?': 'string',
  'u_model?': 'string',
  'u_mpn?': 'string',
  'u_sku?': 'string',
  'u_upc?': 'string',
  'url?': 'string',
  'weight?': 'number',
  'weight_unit?': 'string',
  'width?': 'number',
})

export type Product = typeof ProductSchema.infer

export const ResponseProductListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'product?': type(ProductSchema).array(),
  'products_count?': 'number.integer',
})

export type ResponseProductListResult = typeof ResponseProductListResultSchema.infer

export const ModelResponseProductListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseProductListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
})

export type ModelResponseProductList = typeof ModelResponseProductListSchema.infer

export const OrderAddSchema = type({
  'admin_comment?': type('string').describe("Specifies admin's order comment"),
  'admin_private_comment?': type('string').describe("Specifies private admin's order comment"),
  bill_address_1: type('string').describe('Specifies first billing address'),
  'bill_address_2?': type('string').describe('Specifies second billing address'),
  bill_city: type('string').describe('Specifies billing city'),
  'bill_company?': type('string').describe('Specifies billing company'),
  bill_country: type('string').describe('Specifies billing country code'),
  'bill_fax?': type('string').describe('Specifies billing fax'),
  bill_first_name: type('string').describe('Specifies billing first name'),
  bill_last_name: type('string').describe('Specifies billing last name'),
  'bill_phone?': type('string').describe('Specifies billing phone'),
  bill_postcode: type('string').describe('Specifies billing postcode'),
  bill_state: type('string').describe('Specifies billing state code'),
  'channel_id?': type('string').describe('Channel ID'),
  'clear_cache?': type('boolean').describe('Is cache clear required'),
  'comment?': type('string').describe('Specifies order comment'),
  'coupon_discount?': type('number').describe("Specifies order's coupon discount"),
  'coupons?': type('string[]')
    .and(type('unknown[] >= 1'))
    .describe('Coupons that will be applied to order'),
  'create_invoice?': type('boolean').describe(
    'Defines whether the invoice is created automatically along with the order',
  ),
  'currency?': type('string').describe('Currency code of order'),
  'customer_birthday?': type('string').describe('Specifies customer’s birthday'),
  customer_email: type('string').describe(
    'Defines the customer specified by email for whom order has to be created',
  ),
  'customer_fax?': type('string').describe('Specifies customer’s fax'),
  'customer_first_name?': type('string').describe("Specifies customer's first name"),
  'customer_last_name?': type('string').describe('Specifies customer’s last name'),
  'customer_phone?': type('string').describe('Specifies customer’s phone'),
  'date?': type('string').describe('Specifies an order creation date in format Y-m-d H:i:s'),
  'date_finished?': type('string').describe("Specifies order's  finished date"),
  'date_modified?': type('string').describe("Specifies order's  modification date"),
  'discount?': type('number').describe("Specifies order's discount"),
  'external_source?': type('string').describe('Identifying the system used to generate the order'),
  'financial_status?': type('string').describe('Create order with financial status'),
  'fulfillment_status?': type('string').describe('Create order with fulfillment status'),
  'gift_certificate_discount?': type('number').describe(
    'Discounts for order with gift certificates',
  ),
  'id?': type('string').describe("Defines order's id"),
  'inventory_behaviour?': type('string').describe(
    'The behaviour to use when updating inventory.<hr><div style="font-style:normal">Values description:<div style="margin-left: 2%; padding-top: 2%"><div style="font-size:85%"><b>bypass</b> = Do not claim inventory </br></br><b>decrement_ignoring_policy</b> = Ignore the product\'s </br> inventory policy and claim amounts</br></br><b>decrement_obeying_policy</b> =  Obey the product\'s </br> inventory policy.</br></br></div></div></div>',
  ),
  'note_attributes?': type(type({ 'name?': 'string', 'value?': 'string' }))
    .array()
    .describe('Defines note attributes'),
  'order_id?': type('string').describe('Defines the order id if it is supported by the cart'),
  order_item: type(
    type({
      'order_item_allow_refund_items_separately?': type('boolean').describe(
        'Indicates whether subitems of the grouped/bundle product can be refunded separately',
      ),
      'order_item_allow_ship_items_separately?': type('boolean').describe(
        'Indicates whether subitems of the grouped/bundle product can be shipped separately',
      ),
      order_item_id: type('string').describe('Defines orders specified by order item id'),
      'order_item_model?': type('string').describe('Defines orders specified by order item model'),
      order_item_name: type('string').describe('Defines orders specified by order item name'),
      'order_item_option?': type(
        type({
          'order_item_option_name?': type('string').describe(
            'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
          ),
          'order_item_option_price?': type('number').describe(
            'Ordered product option price Where x is order item ID, y - order item option ID',
          ),
          'order_item_option_value?': type('string').describe(
            'Ordered product option value Where x is order item ID, y - order item option ID',
          ),
        }),
      ).array(),
      'order_item_parent?': type('number.integer').describe(
        'Index of the parent grouped/bundle product',
      ),
      'order_item_parent_option_name?': type('string').describe(
        'Option name of the parent grouped/bundle product',
      ),
      order_item_price: type('number').describe('Defines orders specified by order item price'),
      'order_item_price_includes_tax?': type('boolean').describe(
        'Defines if item price includes tax',
      ),
      'order_item_property?': type(
        type({
          'order_item_property_name?': type('string').describe(
            'Ordered product property name. Where x is order item ID, y is order item property ID',
          ),
          'order_item_property_value?': type('string').describe(
            'Ordered product property value. Where x is order item ID, y - order item property ID',
          ),
        }),
      ).array(),
      order_item_quantity: type('number.integer').describe(
        'Defines orders specified by order item quantity',
      ),
      'order_item_tax?': type('number').describe('Percentage of tax for product order'),
      'order_item_variant_id?': type('string').describe(
        'Ordered product variant. Where x is order item ID',
      ),
      'order_item_weight?': type('number').describe(
        'Defines orders specified by order item weight',
      ),
    }),
  ).array(),
  'order_payment_method?': type('string').describe(
    "Defines order payment method.<br/>Setting order_payment_method on Shopify will also change financial_status field value to 'paid'",
  ),
  'order_shipping_method?': type('string').describe('Defines order shipping method'),
  order_status: type('string').describe('Defines order status.'),
  'prices_inc_tax?': type('boolean').describe(
    'Indicates whether prices and subtotal includes tax.',
  ),
  'send_admin_notifications?': type('boolean').describe('Notify admin when new order was created.'),
  'send_notifications?': type('boolean').describe(
    'Send notifications to customer after order was created',
  ),
  'shipp_address_1?': type('string').describe('Specifies first shipping address'),
  'shipp_address_2?': type('string').describe(
    'Specifies second address line of a shipping street address',
  ),
  'shipp_city?': type('string').describe('Specifies shipping city'),
  'shipp_company?': type('string').describe('Specifies shipping company'),
  'shipp_country?': type('string').describe('Specifies shipping country code'),
  'shipp_fax?': type('string').describe('Specifies shipping fax'),
  'shipp_first_name?': type('string').describe('Specifies shipping first name'),
  'shipp_last_name?': type('string').describe('Specifies shipping last name'),
  'shipp_phone?': type('string').describe('Specifies shipping phone'),
  'shipp_postcode?': type('string').describe('Specifies shipping postcode'),
  'shipp_state?': type('string').describe('Specifies shipping state code'),
  'shipping_price?': type('number').describe("Specifies order's shipping price"),
  'shipping_tax?': type('number').describe("Specifies order's shipping price tax"),
  'store_id?': type('string').describe('Defines store id where the order should be assigned'),
  'subtotal_price?': type('number').describe(
    'Total price of all ordered products multiplied by their number, excluding tax, shipping price and discounts',
  ),
  'tags?': type('string').describe('Order tags'),
  'tax_price?': type('number').describe('The value of tax cost for order'),
  'total_paid?': type('number').describe('Defines total paid amount for the order'),
  'total_price?': type('number').describe("Defines order's total price"),
  'total_weight?': type('number.integer').describe(
    'Defines the sum of all line item weights in grams for the order',
  ),
  'transaction_id?': type('string').describe('Payment transaction id'),
})

export type OrderAdd = typeof OrderAddSchema.infer

export const OrderPreestimateShippingListSchema = type({
  'customer_email?': type('string').describe('Retrieves orders specified by customer email'),
  'customer_id?': type('string').describe('Retrieves orders specified by customer id'),
  'exclude?': type('string').describe(
    'Set this parameter in order to choose which entity fields you want to ignore. Works only if parameter `params` equal force_all',
  ),
  order_item: type(
    type({
      order_item_id: type('string').describe('Defines orders specified by order item id'),
      'order_item_model?': type('string').describe('Defines orders specified by order item model'),
      'order_item_option?': type(
        type({
          'order_item_option_id?': type('string').describe(
            'Product Option ID. Where x is order item ID, y is order item option ID',
          ),
          'order_item_option_name?': type('string').describe(
            'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
          ),
          'order_item_option_used_in_combinations?': type('boolean').describe(
            'Product option used in combinations flag, where x is order item ID, y - order item option ID',
          ),
          'order_item_option_value?': type('string').describe(
            'Ordered product option value Where x is order item ID, y - order item option ID',
          ),
          'order_item_option_value_id?': type('string').describe(
            'Product option value ID, where x is order item ID, y - order item option ID',
          ),
        }),
      ).array(),
      order_item_quantity: type('number.integer').describe(
        'Defines orders specified by order item quantity',
      ),
      'order_item_variant_id?': type('string').describe(
        'Ordered product variant. Where x is order item ID',
      ),
      'order_item_weight?': type('number').describe(
        'Defines orders specified by order item weight',
      ),
    }),
  ).array(),
  'params?': type('string').describe(
    'Set this parameter in order to choose which entity fields you want to retrieve',
  ),
  'shipp_address_1?': type('string').describe('Specifies first shipping address'),
  'shipp_city?': type('string').describe('Specifies shipping city'),
  shipp_country: type('string').describe('Specifies shipping country code'),
  'shipp_postcode?': type('string').describe('Specifies shipping postcode'),
  'shipp_state?': type('string').describe('Specifies shipping state code'),
  'store_id?': type('string').describe('Store Id'),
  'warehouse_id?': type('string').describe(
    'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
  ),
})

export type OrderPreestimateShippingList = typeof OrderPreestimateShippingListSchema.infer

export const OrderRefundAddSchema = type({
  'date?': type('string').describe('Specifies an order creation date in format Y-m-d H:i:s'),
  'fee_price?': type('number').describe("Specifies refund's fee price"),
  'is_online?': type('boolean').describe('Indicates whether refund type is online'),
  'item_restock?': type('boolean').describe(
    'Boolean, whether or not to add the line items back to the store inventory.',
  ),
  'items?': type(
    type({ 'order_product_id?': 'string', 'price?': 'number', 'quantity?': 'number.integer' }),
  )
    .array()
    .describe('Defines items in the order that will be refunded'),
  'message?': type('string').describe(
    'Refund reason, or some else message which assigned to refund.',
  ),
  'order_id?': type('string').describe('Defines the order for which the refund will be created.'),
  'send_notifications?': type('boolean').describe(
    'Send notifications to customer after refund was created',
  ),
  'shipping_price?': type('number').describe('Defines refund shipping amount.'),
  'total_price?': type('number').describe('Defines order refund amount.'),
})

export type OrderRefundAdd = typeof OrderRefundAddSchema.infer

export const OrderShipmentAddSchema = type({
  'adjust_stock?': type('boolean').describe('This parameter is used for adjust stock.'),
  'enable_cache?': type('boolean').describe(
    "If the value is 'true' and order exist in our cache, we will use order.info from cache to prepare shipment items.",
  ),
  'is_shipped?': type('boolean').describe("Defines shipment's status"),
  'items?': type(type({ 'order_product_id?': 'string', 'quantity?': 'number' }))
    .array()
    .describe('Defines items in the order that will be shipped'),
  'order_id?': type('string').describe('Defines the order for which the shipment will be created'),
  'send_notifications?': type('boolean').describe(
    'Send notifications to customer after shipment was created',
  ),
  'shipment_provider?': type('string').describe(
    'Defines company name that provide tracking of shipment',
  ),
  'shipping_method?': type('string').describe('Define shipping method'),
  'store_id?': type('string').describe('Store Id'),
  'tracking_link?': type('string').describe('Defines custom tracking link'),
  'tracking_numbers?': type(type({ 'carrier_id?': 'string', 'tracking_number?': 'string' }))
    .array()
    .describe(
      'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
    ),
  'warehouse_id?': type('string').describe(
    'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
  ),
})

export type OrderShipmentAdd = typeof OrderShipmentAddSchema.infer

export const OrderShipmentTrackingAddSchema = type({
  'carrier_id?': type('string').describe('Defines tracking carrier id'),
  'order_id?': type('string').describe('Defines the order id'),
  'send_notifications?': type('boolean').describe(
    'Send notifications to customer after tracking was created',
  ),
  shipment_id: type('string').describe('Shipment id indicates the number of delivery'),
  'store_id?': type('string').describe('Store Id'),
  'tracking_link?': type('string').describe('Defines custom tracking link'),
  tracking_number: type('string').describe('Defines tracking number'),
  'tracking_provider?': type('string').describe(
    'Defines name of the company which provides shipment tracking',
  ),
})

export type OrderShipmentTrackingAdd = typeof OrderShipmentTrackingAddSchema.infer

export const OrderShipmentUpdateSchema = type({
  'is_shipped?': type('boolean').describe("Defines shipment's status"),
  'order_id?': type('string').describe('Defines the order that will be updated'),
  'replace?': type('boolean').describe('Allows rewrite tracking numbers'),
  shipment_id: type('string').describe('Shipment id indicates the number of delivery'),
  'store_id?': type('string').describe('Store Id'),
  'tracking_link?': type('string').describe('Defines custom tracking link'),
  'tracking_numbers?': type(type({ 'carrier_id?': 'string', 'tracking_number?': 'string' }))
    .array()
    .describe(
      'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
    ),
})

export type OrderShipmentUpdate = typeof OrderShipmentUpdateSchema.infer

export const PluginSchema = type({
  'active?': 'boolean',
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
})

export type Plugin = typeof PluginSchema.infer

export const PluginListSchema = type({
  'additional_fields?': type({}),
  'all_plugins?': 'number.integer',
  'custom_fields?': type({}),
  'plugins?': type(PluginSchema).array(),
})

export type PluginList = typeof PluginListSchema.infer

export const ProductAddSchema = type({
  'attribute_name?': type('string').describe(
    'Defines product’s attribute name separated with a comma in Magento',
  ),
  'attribute_set_name?': type('string').describe('Defines product’s attribute set name in Magento'),
  'avail_from?': type('string').describe(
    'Allows to schedule a time in the future that the item becomes available. The value should be greater than the current date and time.',
  ),
  'available_for_sale?': type('boolean').describe(
    'Specifies the set of visible/invisible products for sale',
  ),
  'available_for_view?': type('boolean').describe(
    'Specifies the set of visible/invisible products for users',
  ),
  'backorder_status?': type('string').describe('Set backorder status'),
  'barcode?': type('string').describe(
    'A barcode is a unique code composed of numbers used as a product identifier.',
  ),
  'best_offer?': type('string[]').describe(
    'The price at which Best Offers are automatically accepted.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">best_offer[<b>minimum_offer_price</b>] = decimal</br>best_offer[<b>auto_accept_price</b>] = decimal</br></code></div></div>',
  ),
  'brand_name?': type('string').describe('Retrieves brands specified by brand name'),
  'categories_ids?': type('string').describe(
    'Defines product add that is specified by comma-separated categories id',
  ),
  'category_id?': type('string').describe('Defines product add that is specified by category id'),
  'clear_cache?': type('boolean').describe('Is cache clear required'),
  'condition?': type('string').describe(
    'The human-readable label for the condition (e.g., "New").',
  ),
  'cost_price?': type('number').describe("Defines new product's cost price"),
  'country_of_origin?': type('string').describe('The country where the inventory item was made'),
  'created_at?': type('string').describe('Defines the date of entity creation'),
  description: type('string').describe("Defines product's description that has to be added"),
  'downloadable?': type('boolean').describe('Defines whether the product is downloadable'),
  'ean?': type('string').describe(
    'European Article Number. An EAN is a unique 8 or 13-digit identifier that many industries (such as book publishers) use to identify products.',
  ),
  'files?': type(type({ name: 'string', url: 'string' }))
    .array()
    .describe('File Url'),
  'group_prices?': type(type({ 'group_id?': 'string', 'price?': 'number' }))
    .array()
    .describe("Defines product's group prices"),
  'gtin?': type('string').describe(
    'Global Trade Item Number. An GTIN is an identifier for trade items.',
  ),
  'harmonized_system_code?': type('string').describe(
    'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
  ),
  'height?': type('number').describe("Defines product's height"),
  'image_name?': type('string').describe("Defines image's name"),
  'image_url?': type('string').describe('Image Url'),
  'isbn?': type('string').describe(
    'International Standard Book Number. An ISBN is a unique identifier for books.',
  ),
  'lang_id?': type('string').describe('Language id'),
  'length?': type('number').describe("Defines product's length"),
  'listing_duration?': type('string').describe(
    'Describes the number of days the seller wants the listing to be active. Look at cart.info method response for allowed values.',
  ),
  'listing_type?': type('string').describe(
    'Indicates the selling format of the marketplace listing.',
  ),
  'manage_stock?': type('boolean').describe('Defines inventory tracking for product'),
  'manufacturer?': type('string').describe("Defines product's manufacturer"),
  'marketplace_item_properties?': type('string').describe(
    'String containing the JSON representation of the supplied data',
  ),
  'meta_description?': type('string').describe('Defines unique meta description of a entity'),
  'meta_keywords?': type('string').describe('Defines unique meta keywords for each entity'),
  'meta_title?': type('string').describe('Defines unique meta title for each entity'),
  model: type('string').describe("Defines product's model that has to be added"),
  'mpn?': type('string').describe(
    'Manufacturer Part Number. A MPN is an identifier of a particular part design or material used.',
  ),
  name: type('string').describe("Defines product's name that has to be added"),
  'old_price?': type('number').describe("Defines product's old price"),
  'ordered_count?': type('number.integer').describe(
    'Defines how many times the product was ordered',
  ),
  'package_details?': type('string[]').describe(
    'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">package_details[<b>measure_unit</b>] = string</br> Allowed measure_unit values: [English or Metric] </br> Default: Metric</br>package_details[<b>weigh_unit</b>] = string</br> Allowed weigh_unit values: [kg, g, lbs, oz]</br>package_details[<b>package_depth</b>] = decimal</br>package_details[<b>package_length</b>] = decimal</br>package_details[<b>package_width</b>] = decimal</br>package_details[<b>weight_major</b>] = decimal</br>package_details[<b>weight_minor</b>] = decimal</br>package_details[<b>shipping_package</b>] = string</br> See cart.info method, param `eBay_shipping_package_details`</code></div></div>',
  ),
  'payment_methods?': type('string[]').describe(
    'Identifies the payment method (such as PayPal) that the seller will accept when the buyer pays for the item. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">payment_methods[0] = string</br>payment_methods[1] = string</br></code></div></div>',
  ),
  'paypal_email?': type('string').describe(
    'Valid PayPal email address for the PayPal account that the seller will use if they offer PayPal as a payment method for the listing.',
  ),
  price: type('number').describe("Defines product's price that has to be added"),
  'product_class?': type('string').describe('A categorization for the product'),
  'quantity?': type('number').describe("Defines product's quantity that has to be added"),
  'return_accepted?': type('boolean').describe(
    'Indicates whether the seller allows the buyer to return the item.',
  ),
  'sales_tax?': type('string[]').describe(
    'Percent of an item\'s price to be charged as the sales tax for the order. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">sales_tax[<b>tax_percent</b>] = decimal (##.###)</br>sales_tax[<b>tax_state</b>] = string</br>sales_tax[<b>shipping_inc_in_tax</b>] = bool</br></code></div></div>',
  ),
  'search_keywords?': type('string').describe('Defines unique search keywords'),
  'seller_profiles?': type({
    'payment_profile_id?': 'string',
    'return_profile_id?': 'string',
    'shipping_profile_id?': 'string',
  }).describe(
    'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">seller_profiles[<b>shipping_profile_id</b>] = integer</br>seller_profiles[<b>payment_profile_id</b>] = integer</br>seller_profiles[<b>return_profile_id</b>] = integer</br></code></div></div>',
  ),
  'seo_url?': type('string').describe('Defines unique URL for SEO'),
  'shipping_details?': type(
    type({ 'shipping_cost?': 'number', 'shipping_service?': 'string', 'shipping_type?': 'string' }),
  )
    .array()
    .describe(
      'The shipping details, including flat and calculated shipping costs and shipping insurance costs. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">shipping_details[0][<b>shipping_type</b>] = string </br>shipping_details[0][<b>shipping_service</b>] = string</br>shipping_details[0][<b>shipping_cost</b>] = decimal</br>shipping_details[1][<b>shipping_type</b>] = string </br>shipping_details[1][<b>shipping_service</b>] = string</br>shipping_details[1][<b>shipping_cost</b>] = decimal</br></code></div></div>',
    ),
  'shipping_template_id?': type('number.integer').describe(
    'The numeric ID of the shipping template associated with the products in Etsy.',
  ),
  'short_description?': type('string').describe('Defines short description'),
  'sku?': type('string').describe("Defines product's sku that has to be added"),
  'special_price?': type('number').describe("Defines product's model that has to be added"),
  'specifics?': type('string[]').describe(
    'An array of Item Specific Name/Value pairs used by the seller to provide descriptive details of an item in a structured manner.\n        <hr>\n        <div style="font-style:normal">Param structure:\n          <div style="margin-left: 2%;">\n            <code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">\n              specifics[int][<b>name</b>] = string</br>\n              specifics[int][<b>value</b>] = string</br>\n            </code>\n          </div>\n        </div>',
  ),
  'sprice_create?': type('string').describe('Defines the date of special price creation'),
  'sprice_expire?': type('string').describe('Defines the term of special price offer duration'),
  'sprice_modified?': type('string').describe('Defines the date of special price modification'),
  'status?': type('string').describe("Defines product's status"),
  'store_id?': type('string').describe('Store Id'),
  'stores_ids?': type('string').describe(
    "Assign product to the stores that is specified by comma-separated stores' id",
  ),
  'tags?': type('string').describe('Product tags'),
  'tax_class_id?': type('number.integer').describe(
    'Defines tax classes where entity has to be added',
  ),
  'taxable?': type('boolean').describe('Specifies whether a tax is charged'),
  'tier_prices?': type(type({ 'price?': 'number', 'quantity?': 'number' }))
    .array()
    .describe("Defines product's tier prices"),
  'type?': type('string').describe("Defines product's type"),
  'upc?': type('string').describe(
    'Universal Product Code. A UPC (UPC-A) is a commonly used identifer for many different products.',
  ),
  'url?': type('string').describe("Defines unique product's URL"),
  'viewed_count?': type('number.integer').describe("Specifies the number of product's reviews"),
  'visible?': type('string').describe('Set visibility status'),
  'warehouse_id?': type('string').describe(
    'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
  ),
  'weight?': type('number').describe('Weight'),
  'weight_unit?': type('string').describe('Weight Unit'),
  'wholesale_price?': type('number').describe("Defines product's sale price"),
  'width?': type('number').describe("Defines product's width"),
})

export type ProductAdd = typeof ProductAddSchema.infer

export const ProductImageAddSchema = type({
  'content?': type('string').describe('Content(body) encoded in base64 of image file'),
  image_name: type('string').describe("Defines image's name"),
  'label?': type('string').describe(
    'Defines alternative text that has to be attached to the picture',
  ),
  'lang_id?': type('string').describe('Add product image on specified language id'),
  'mime?': type('string').describe(
    'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
  ),
  'position?': type('number.integer').describe('Defines image’s position in the list'),
  'product_id?': type('string').describe('Defines product id where the image should be added'),
  'product_variant_id?': type('number.integer').describe(
    "Defines product's variants specified by variant id",
  ),
  'store_id?': type('string').describe('Store Id'),
  type: type("'small' | 'base' | 'additional' | 'thumbnail'").describe(
    "Defines image's types that are specified by comma-separated list",
  ),
  'url?': type('string').describe('Defines URL of the image that has to be added'),
  'variant_ids?': type('string').describe("Defines product's variants ids"),
})

export type ProductImageAdd = typeof ProductImageAddSchema.infer

export const ProductPriceAddSchema = type({
  'group_prices?': type(type({ 'group_id?': 'string', 'price?': 'number' }))
    .array()
    .describe("Defines product's group prices"),
  'product_id?': type('string').describe('Defines the product to which the price has to be added'),
})

export type ProductPriceAdd = typeof ProductPriceAddSchema.infer

export const ProductPriceUpdateSchema = type({
  'group_prices?': type(
    type({ 'group_id?': 'string', 'id?': 'number.integer', 'price?': 'number' }),
  )
    .array()
    .describe("Defines product's group prices"),
  'product_id?': type('string').describe('Defines the product where the price has to be updated'),
})

export type ProductPriceUpdate = typeof ProductPriceUpdateSchema.infer

export const ProductTaxAddSchema = type({
  name: type('string').describe('Defines tax class name where tax has to be added'),
  'product_id?': type('string').describe('Defines products specified by product id'),
  tax_rates: type(type({ 'name?': 'string', 'type?': 'string', 'value?': 'number' }))
    .array()
    .describe('Defines tax rates of specified tax classes'),
})

export type ProductTaxAdd = typeof ProductTaxAddSchema.infer

export const ProductVariantAddSchema = type({
  'attributes?': type(
    type({
      'attribute_name?': 'string',
      'attribute_price?': 'number',
      'attribute_value?': 'string',
    }),
  )
    .array()
    .describe("Defines variant's attributes list"),
  'available_for_sale?': type('boolean').describe(
    "Specifies the set of visible/invisible product's variants for sale",
  ),
  'available_for_view?': type('boolean').describe(
    "Specifies the set of visible/invisible product's variants for users",
  ),
  'barcode?': type('string').describe(
    'A barcode is a unique code composed of numbers used as a product identifier.',
  ),
  'clear_cache?': type('boolean').describe('Is cache clear required'),
  'cost_price?': type('number').describe("Defines new product's cost price"),
  'country_of_origin?': type('string').describe('The country where the inventory item was made'),
  'created_at?': type('string').describe('Defines the date of entity creation'),
  'description?': type('string').describe("Specifies variant's description"),
  'harmonized_system_code?': type('string').describe(
    'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
  ),
  'height?': type('number').describe("Defines product's height"),
  'lang_id?': type('string').describe('Language id'),
  'length?': type('number').describe("Defines product's length"),
  'manage_stock?': type('boolean').describe('Defines inventory tracking for product variant'),
  'manufacturer?': type('string').describe("Specifies the product variant's manufacturer"),
  'meta_description?': type('string').describe('Defines unique meta description of a entity'),
  'meta_keywords?': type('string').describe('Defines unique meta keywords for each entity'),
  'meta_title?': type('string').describe('Defines unique meta title for each entity'),
  model: type('string').describe("Specifies variant's model that has to be added"),
  'name?': type('string').describe("Defines variant's name that has to be added"),
  'price?': type('number').describe("Defines new product's variant price"),
  'product_id?': type('string').describe("Defines product's id where the variant has to be added"),
  'quantity?': type('number').describe("Defines product variant's quantity that has to be added"),
  'short_description?': type('string').describe('Defines short description'),
  'sku?': type('string').describe("Defines variant's sku that has to be added"),
  'special_price?': type('number').describe("Specifies variant's model that has to be added"),
  'sprice_create?': type('string').describe('Defines the date of special price creation'),
  'sprice_expire?': type('string').describe('Defines the term of special price offer duration'),
  'sprice_modified?': type('string').describe('Defines the date of special price modification'),
  'store_id?': type('string').describe('Add variants specified by store id'),
  'tax_class_id?': type('number.integer').describe(
    'Defines tax classes where entity has to be added',
  ),
  'taxable?': type('boolean').describe('Specifies whether a tax is charged'),
  'url?': type('string').describe("Defines unique product variant's URL"),
  'warehouse_id?': type('string').describe(
    'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
  ),
  'weight?': type('number').describe('Weight'),
  'weight_unit?': type('string').describe('Weight Unit'),
  'width?': type('number').describe("Defines product's width"),
})

export type ProductVariantAdd = typeof ProductVariantAddSchema.infer

export const ProductVariantImageAddSchema = type({
  'content?': type('string').describe('Content(body) encoded in base64 of image file'),
  image_name: type('string').describe("Defines image's name"),
  'label?': type('string').describe(
    'Defines alternative text that has to be attached to the picture',
  ),
  'mime?': type('string').describe(
    'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
  ),
  'option_id?': type('string').describe(
    'Defines option id of the product variant for which the image will be added',
  ),
  'position?': type('number.integer').describe('Defines image’s position in the list'),
  'product_id?': type('string').describe(
    'Defines product id where the variant image has to be added',
  ),
  product_variant_id: type('number.integer').describe(
    "Defines product's variants specified by variant id",
  ),
  'store_id?': type('string').describe('Store Id'),
  type: type("'small' | 'base' | 'additional' | 'thumbnail'").describe(
    "Defines image's types that are specified by comma-separated list",
  ),
  'url?': type('string').describe('Defines URL of the image that has to be added'),
})

export type ProductVariantImageAdd = typeof ProductVariantImageAddSchema.infer

export const ProductVariantPriceAddSchema = type({
  'group_prices?': type(type({ 'group_id?': 'string', 'price?': 'number' }))
    .array()
    .describe("Defines variants's group prices"),
  'id?': type('string').describe('Defines the variant to which the price has to be added'),
})

export type ProductVariantPriceAdd = typeof ProductVariantPriceAddSchema.infer

export const ProductVariantPriceUpdateSchema = type({
  'group_prices?': type(
    type({ 'group_id?': 'string', 'id?': 'number.integer', 'price?': 'number' }),
  )
    .array()
    .describe("Defines variants's group prices"),
  'id?': type('string').describe('Defines the variant where the price has to be updated'),
})

export type ProductVariantPriceUpdate = typeof ProductVariantPriceUpdateSchema.infer

export const ProductReviewRatingSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'value?': 'number.integer',
})

export type ProductReviewRating = typeof ProductReviewRatingSchema.infer

export const ProductReviewSchema = type({
  'additional_fields?': type({}),
  'created_time?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'customer_id?': 'string',
  'email?': 'string',
  'id?': 'string',
  'message?': 'string',
  'nick_name?': 'string',
  'product_id?': 'string',
  'rating?': 'number',
  'ratings?': type(ProductReviewRatingSchema).array(),
  'status?': 'string',
  'summary?': 'string',
})

export type ProductReview = typeof ProductReviewSchema.infer

export const StoreAttributeGroupSchema = type({
  'additional_fields?': type({}),
  'assigned_attribute_ids?': 'string[]',
  'attribute_set_id?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'position?': 'number.integer',
})

export type StoreAttributeGroup = typeof StoreAttributeGroupSchema.infer

export const SubscriberSchema = type({
  'additional_fields?': type({}),
  'created_time?': 'string',
  'custom_fields?': type({}),
  'customer_id?': 'string',
  'email?': 'string',
  'first_name?': 'string',
  'id?': 'string',
  'last_name?': 'string',
  'modified_time?': 'string',
  'subscribed?': 'boolean',
})

export type Subscriber = typeof SubscriberSchema.infer

export const TaxClassZipCodesRangeSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'from?': 'string',
  'to?': 'string',
})

export type TaxClassZipCodesRange = typeof TaxClassZipCodesRangeSchema.infer

export const TaxClassZipCodesSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'fields?': type(TaxClassZipCodesRangeSchema).array(),
  'is_range?': 'boolean',
  'range?': 'string[]',
})

export type TaxClassZipCodes = typeof TaxClassZipCodesSchema.infer

export const TaxClassStatesSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'tax?': 'number',
  'tax_type?': 'number.integer',
  'zip_codes?': type(TaxClassZipCodesSchema).array(),
})

export type TaxClassStates = typeof TaxClassStatesSchema.infer

export const TaxClassCountriesSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'states?': type(TaxClassStatesSchema).array(),
  'tax?': 'number',
  'tax_type?': 'number.integer',
})

export type TaxClassCountries = typeof TaxClassCountriesSchema.infer

export const TaxClassRateSchema = type({
  'additional_fields?': type({}),
  'address?': 'string[]',
  'cities?': 'string[]',
  'countries?': type(TaxClassCountriesSchema).array(),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'tax?': 'number',
  'tax_based_on?': 'string',
  'tax_type?': 'number.integer',
  'zip_codes?': type(TaxClassZipCodesSchema).array(),
})

export type TaxClassRate = typeof TaxClassRateSchema.infer

export const TaxClassSchema = type({
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'tax?': 'number',
  'tax_rates?': type(TaxClassRateSchema).array(),
  'tax_type?': 'number.integer',
})

export type TaxClass = typeof TaxClassSchema.infer

export const WebhookSchema = type({
  'action?': 'string',
  'active?': 'boolean',
  'additional_fields?': type({}),
  'callback?': 'string',
  'created_at?': 'string',
  'custom_fields?': type({}),
  'entity?': 'string',
  'fields?': 'string',
  'id?': 'number.integer',
  'label?': 'string',
  'store_id?': 'string',
  'updated_at?': 'string',
})

export type Webhook = typeof WebhookSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }

export const postAccountCartAddJsonHandler = defineHandler({
  json: { '~standard': AccountCartAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'store_key?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAccountCartListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'params?': 'string',
      'exclude?': 'string',
      'request_from_date?': 'string',
      'request_to_date?': 'string',
      'store_url?': 'string',
      'store_key?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'carts?': type(
          type({
            'cart_id?': 'string',
            'id?': 'string',
            'store_key?': 'string',
            'total_calls?': 'string',
            'url?': 'string',
          }),
        ).array(),
        'carts_count?': 'number.integer',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putAccountConfigUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'new_store_key?': 'string',
      'bridge_url?': 'string',
      'store_root?': 'string',
      'db_tables_prefix?': 'string',
      '3dcart_private_key?': 'string',
      '3dcart_access_token?': 'string',
      '3dcartapi_api_key?': 'string',
      'amazon_sp_client_id?': 'string',
      'amazon_sp_client_secret?': 'string',
      'amazon_sp_aws_user_key_id?': 'string',
      'amazon_sp_aws_user_secret?': 'string',
      'amazon_sp_aws_region?': 'string',
      'amazon_sp_aws_role_arn?': 'string',
      'amazon_sp_refresh_token?': 'string',
      'amazon_sp_api_environment?': 'string',
      'amazon_access_token?': 'string',
      'amazon_seller_id?': 'string',
      'amazon_marketplaces_ids?': 'string',
      'amazon_secret_key?': 'string',
      'amazon_access_key_id?': 'string',
      'aspdotnetstorefront_api_user?': 'string',
      'aspdotnetstorefront_api_pass?': 'string',
      'bigcommerceapi_admin_account?': 'string',
      'bigcommerceapi_api_path?': 'string',
      'bigcommerceapi_api_key?': 'string',
      'bigcommerceapi_client_id?': 'string',
      'bigcommerceapi_access_token?': 'string',
      'bigcommerceapi_context?': 'string',
      'demandware_client_id?': 'string',
      'demandware_api_password?': 'string',
      'demandware_user_name?': 'string',
      'demandware_user_password?': 'string',
      'ebay_client_id?': 'string',
      'ebay_client_secret?': 'string',
      'ebay_runame?': 'string',
      'ebay_access_token?': 'string',
      'ebay_refresh_token?': 'string',
      'ebay_environment?': 'string',
      'ebay_site_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ecwid_acess_token?': 'string',
      'ecwid_store_id?': 'string',
      'etsy_keystring?': 'string',
      'etsy_shared_secret?': 'string',
      'etsy_access_token?': 'string',
      'etsy_token_secret?': 'string',
      'etsy_client_id?': 'string',
      'etsy_refresh_token?': 'string',
      'neto_api_key?': 'string',
      'neto_api_username?': 'string',
      'shopify_api_key?': 'string',
      'shopify_api_password?': 'string',
      'shopify_shared_secret?': 'string',
      'shopify_access_token?': 'string',
      'shopware_access_key?': 'string',
      'shopware_api_key?': 'string',
      'shopware_api_secret?': 'string',
      'volusion_login?': 'string',
      'volusion_password?': 'string',
      'walmart_client_id?': 'string',
      'walmart_client_secret?': 'string',
      'walmart_environment?': 'string',
      'walmart_channel_type?': 'string',
      'squarespace_api_key?': 'string',
      'hybris_client_id?': 'string',
      'hybris_client_secret?': 'string',
      'hybris_username?': 'string',
      'hybris_password?': 'string',
      'hybris_websites?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'lightspeed_api_key?': 'string',
      'lightspeed_api_secret?': 'string',
      'commercehq_api_key?': 'string',
      'commercehq_api_password?': 'string',
      'wc_consumer_key?': 'string',
      'wc_consumer_secret?': 'string',
      'magento_consumer_key?': 'string',
      'magento_consumer_secret?': 'string',
      'magento_access_token?': 'string',
      'magento_token_secret?': 'string',
      'prestashop_webservice_key?': 'string',
      'wix_app_id?': 'string',
      'wix_app_secret_key?': 'string',
      'wix_refresh_token?': 'string',
      'mercado_libre_app_id?': 'string',
      'mercado_libre_app_secret_key?': 'string',
      'mercado_libre_refresh_token?': 'string',
      'zid_client_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'zid_client_secret?': 'string',
      'zid_access_token?': 'string',
      'zid_authorization?': 'string',
      'zid_refresh_token?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAccountFailedWebhooksJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ids?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'all_failed_webhook?': 'string',
        'webhook?': type(
          type({
            'entity_id?': 'string',
            'time?': A2CDateTimeSchema,
            'webhook_id?': 'number.integer',
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAccountSupportedPlatformsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({
        'supported_platforms?': type(
          type({
            'cart_id?': 'string',
            'cart_method?': 'string',
            'cart_name?': 'string',
            'cart_versions?': 'string',
            'params?': type({
              'additional?': type(type({ 'description?': 'string', 'name?': 'string' })).array(),
              'required?': type(
                type(type({ 'description?': 'string', 'name?': 'string' })).array(),
              ).array(),
            }),
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postAttributeAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      type: "'text' | 'select' | 'textarea' | 'date' | 'price' | 'multiselect' | 'boolean'",
      'code?': 'string',
      name: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attribute_group_id?': 'string',
      'is_global?': 'string',
      'is_searchable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_filterable?': 'string',
      'is_comparable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_html_allowed_on_front?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'is_filterable_in_search?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'is_configurable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'is_visible_in_advanced_search?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'is_used_for_promo_rules?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'used_in_product_listing?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'used_for_sort_by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'apply_to?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postAttributeAssignGroupJsonHandler = defineHandler({
  query: {
    '~standard': type({ id: 'string', group_id: 'string', 'attribute_set_id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({ 'assigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postAttributeAssignSetJsonHandler = defineHandler({
  query: {
    '~standard': type({ id: 'string', 'group_id?': 'string', attribute_set_id: 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({ 'assigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAttributeAttributesetListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type(StoreAttributeGroupSchema).array(),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAttributeCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'system?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'attributes_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteAttributeDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ 'store_id?': 'string', id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAttributeGroupListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
      'attribute_set_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type(StoreAttributeGroupSchema).array(),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAttributeInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': StoreAttributeSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getAttributeListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'type?': 'string',
      'attribute_ids?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
      'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'system?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ModelResponseAttributeListSchema['~standard'] },
})

export const getAttributeTypeListJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({ 'attribute_type?': 'string[]' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postAttributeUnassignGroupJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string', group_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'unassigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postAttributeUnassignSetJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string', attribute_set_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'unassigned?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postAttributeUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      name: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getBasketInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'store_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': BasketSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postBasketItemAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      customer_id: 'string',
      product_id: 'string',
      'variant_id?': 'string',
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'added?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postBasketLiveShippingServiceCreateJsonHandler = defineHandler({
  query: {
    '~standard': type({ 'store_id?': 'string', name: 'string', callback: 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'id?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteBasketLiveShippingServiceDeleteJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getBasketLiveShippingServiceListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'store_id?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'live_shipping_services?': type(BasketLiveShippingServiceSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postBridgeDeleteJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getBridgeDownloadFileHandler = defineHandler({
  query: {
    '~standard': type({
      'whitelabel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postBridgeUpdateJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({ 'updated?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartBridgeJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({ 'bridge?': 'string', 'store_key?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartCatalogPriceRulesCountJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({ 'catalog_price_rules_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartCatalogPriceRulesListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ids?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCartCatalogPriceRulesListSchema['~standard'] },
})

export const postCartClearCacheJsonHandler = defineHandler({
  query: { '~standard': type({ cache_type: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'cache_cleared?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartConfigJsonHandler = defineHandler({
  query: { '~standard': type({ 'params?': 'string', 'exclude?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'db_prefix?': 'string', 'store_name?': 'string', 'store_url?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putCartConfigUpdateJsonHandler = defineHandler({
  json: { '~standard': CartConfigUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({}),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCartCouponAddJsonHandler = defineHandler({
  json: { '~standard': CartCouponAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'coupon_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCartCouponConditionAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'store_id?': 'string',
      coupon_id: 'string',
      'target?': 'string',
      entity: "'order' | 'order_shipping_address' | 'product' | 'customer'",
      key: "'total' | 'subtotal' | 'shipping_total' | 'total_quantity' | 'total_weight' | 'country' | 'product_id' | 'variant_id' | 'category_id' | 'customer_id' | 'item_price' | 'item_total_price' | 'item_quantity'",
      operator: "'==' | '<' | '<=' | '>' | '>=' | 'ONE_OF'",
      value: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartCouponCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'store_id?': 'string',
      'date_start_from?': 'string',
      'date_start_to?': 'string',
      'date_end_from?': 'string',
      'date_end_to?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'coupons_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteCartCouponDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string', 'store_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartCouponListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'coupons_ids?': 'string',
      'store_id?': 'string',
      'date_start_from?': 'string',
      'date_start_to?': 'string',
      'date_end_from?': 'string',
      'date_end_to?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCartCouponListSchema['~standard'] },
})

export const postCartCreateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      cart_id: type.enumerated(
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
      ),
      store_url: 'string',
      'bridge_url?': 'string',
      'store_root?': 'string',
      'store_key?': 'string',
      'shared_secret?': 'string',
      'validate_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'verify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'db_tables_prefix?': 'string',
      'ftp_host?': 'string',
      'ftp_user?': 'string',
      'ftp_password?': 'string',
      'ftp_port?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ftp_store_dir?': 'string',
      'apiKey_3dcart?': 'string',
      'AdminAccount?': 'string',
      'ApiPath?': 'string',
      'ApiKey?': 'string',
      'client_id?': 'string',
      'accessToken?': 'string',
      'context?': 'string',
      'access_token?': 'string',
      'apiKey_shopify?': 'string',
      'apiPassword?': 'string',
      'accessToken_shopify?': 'string',
      'apiKey?': 'string',
      'apiUsername?': 'string',
      'EncryptedPassword?': 'string',
      'Login?': 'string',
      'apiUser_adnsf?': 'string',
      'apiPass?': 'string',
      'accessKey_scelite?': 'string',
      'apiKey_scelite?': 'string',
      'apiSecretKey_scelite?': 'string',
      'privateKey?': 'string',
      'appToken?': 'string',
      'etsy_keystring?': 'string',
      'etsy_shared_secret?': 'string',
      'tokenSecret?': 'string',
      etsy_client_id: 'string',
      etsy_refresh_token: 'string',
      'ebay_client_id?': 'string',
      'ebay_client_secret?': 'string',
      'ebay_runame?': 'string',
      'ebay_access_token?': 'string',
      'ebay_refresh_token?': 'string',
      'ebay_environment?': 'string',
      'ebay_site_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dw_client_id?': 'string',
      'dw_api_pass?': 'string',
      'demandware_user_name?': 'string',
      'demandware_user_password?': 'string',
      store_id: 'string',
      'seller_id?': 'string',
      'amazon_secret_key?': 'string',
      'amazon_access_key_id?': 'string',
      'marketplaces_ids?': 'string',
      'environment?': 'string',
      'hybris_client_id?': 'string',
      'hybris_client_secret?': 'string',
      'hybris_username?': 'string',
      'hybris_password?': 'string',
      'hybris_websites?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'walmart_client_id?': 'string',
      'walmart_client_secret?': 'string',
      'walmart_environment?': 'string',
      'walmart_channel_type?': 'string',
      'lightspeed_api_key?': 'string',
      'lightspeed_api_secret?': 'string',
      'shopware_access_key?': 'string',
      'shopware_api_key?': 'string',
      'shopware_api_secret?': 'string',
      'commercehq_api_key?': 'string',
      'commercehq_api_password?': 'string',
      '3dcart_private_key?': 'string',
      '3dcart_access_token?': 'string',
      'wc_consumer_key?': 'string',
      'wc_consumer_secret?': 'string',
      'magento_consumer_key?': 'string',
      'magento_consumer_secret?': 'string',
      'magento_access_token?': 'string',
      'magento_token_secret?': 'string',
      'prestashop_webservice_key?': 'string',
      'wix_app_id?': 'string',
      'wix_app_secret_key?': 'string',
      'wix_refresh_token?': 'string',
      'mercado_libre_app_id?': 'string',
      'mercado_libre_app_secret_key?': 'string',
      'mercado_libre_refresh_token?': 'string',
      'zid_client_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'zid_client_secret?': 'string',
      'zid_access_token?': 'string',
      'zid_authorization?': 'string',
      'zid_refresh_token?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'store_key?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteCartDeleteJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'delete_bridge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'store?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartDisconnectJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'delete_bridge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'connection?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCartGiftcardAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      amount: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'code?': 'string',
      'owner_email?': 'string',
      'recipient_email?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'code?': 'string', 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartGiftcardCountJsonHandler = defineHandler({
  query: { '~standard': type({ 'store_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'gift_cards_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartGiftcardListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCartGiftCardListSchema['~standard'] },
})

export const getCartInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': CartSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartListJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({
        'supported_carts?': type(
          type({
            'cart_id?': 'string',
            'cart_name?': 'string',
            'cart_versions?': 'string',
            'params?': 'string[]',
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartMetaDataListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      'key?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCartMetaDataListSchema['~standard'] },
})

export const postCartMetaDataSetJsonHandler = defineHandler({
  query: {
    '~standard': type({
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      key: 'string',
      value: 'string',
      namespace: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteCartMetaDataUnsetJsonHandler = defineHandler({
  query: {
    '~standard': type({
      entity_id: 'string',
      'entity?': 'string',
      'store_id?': 'string',
      key: 'string',
      id: 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartMethodsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({ 'method?': 'string[]' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartPluginListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'store_key?': 'string',
      'store_id?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'all_plugins?': 'number.integer',
        'plugins?': type(PluginListSchema).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCartScriptAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'description?': 'string',
      'html?': 'string',
      'src?': 'string',
      'load_method?': 'string',
      'scope?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'script_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteCartScriptDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string', 'store_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartScriptListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'script_ids?': 'string',
      'store_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCartScriptListSchema['~standard'] },
})

export const getCartShippingZonesListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'store_id?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': CartShippingZoneSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCartValidateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'validate_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCategoryAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      'parent_id?': 'string',
      'stores_ids?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_time?': 'string',
      'modified_time?': 'string',
      'description?': 'string',
      'meta_title?': 'string',
      'meta_description?': 'string',
      'meta_keywords?': 'string',
      'seo_url?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'category_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCategoryAssignJsonHandler = defineHandler({
  query: {
    '~standard': type({ product_id: 'string', category_id: 'string', 'store_id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({}),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCategoryCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'parent_id?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'categories_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteCategoryDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCategoryFindJsonHandler = defineHandler({
  query: {
    '~standard': type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'category?': type(
          type({ 'description?': 'string', 'id?': 'string', 'name?': 'string' }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCategoryImageAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      category_id: 'string',
      image_name: 'string',
      url: 'string',
      'label?': 'string',
      'mime?': 'string',
      type: "'base' | 'thumbnail'",
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'image_path?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteCategoryImageDeleteJsonHandler = defineHandler({
  query: {
    '~standard': type({ category_id: 'string', image_id: 'string', 'store_id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCategoryInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': CategorySchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCategoryListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'parent_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ModelResponseCategoryListSchema['~standard'] },
})

export const postCategoryUnassignJsonHandler = defineHandler({
  query: {
    '~standard': type({ category_id: 'string', product_id: 'string', 'store_id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({}),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putCategoryUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'name?': 'string',
      'parent_id?': 'string',
      'stores_ids?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'modified_time?': 'string',
      'description?': 'string',
      'meta_title?': 'string',
      'meta_description?': 'string',
      'meta_keywords?': 'string',
      'seo_url?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCustomerAddJsonHandler = defineHandler({
  json: { '~standard': CustomerAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'customer_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCustomerAttributeListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      customer_id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCustomerAttributeListSchema['~standard'] },
})

export const getCustomerCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'group_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'store_id?': 'string',
      'customer_list_id?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'customers_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCustomerFindJsonHandler = defineHandler({
  query: {
    '~standard': type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'email?': 'string',
        'first_name?': 'string',
        'id?': 'string',
        'last_name?': 'string',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postCustomerGroupAddJsonHandler = defineHandler({
  query: {
    '~standard': type({ name: 'string', 'store_id?': 'string', 'stores_ids?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({}),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCustomerGroupListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': 'string',
      'lang_id?': 'string',
      'group_ids?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseCustomerGroupListSchema['~standard'] },
})

export const getCustomerInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': CustomerSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getCustomerListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'group_id?': 'string',
      'store_id?': 'string',
      'customer_list_id?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ModelResponseCustomerListSchema['~standard'] },
})

export const putCustomerUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'group_id?': 'string',
      'group_ids?': 'string',
      'first_name?': 'string',
      'last_name?': 'string',
      'news_letter_subscription?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'tags?': 'string',
      'address_book_id_{x}?': 'string',
      'address_book_first_name_{x}?': 'string',
      'address_book_last_name_{x}?': 'string',
      'address_book_company_{x}?': 'string',
      'address_book_phone_{x}?': 'string',
      'address_book_address1_{x}?': 'string',
      'address_book_address2_{x}?': 'string',
      'address_book_city_{x}?': 'string',
      'address_book_country_{x}?': 'string',
      'address_book_state_{x}?': 'string',
      'address_book_postcode_{x}?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderAbandonedListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'customer_id?': 'string',
      'customer_email?': 'string',
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'skip_empty_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
      'page_cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseOrderAbandonedListSchema['~standard'] },
})

export const postOrderAddJsonHandler = defineHandler({
  json: { '~standard': OrderAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'order_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'customer_id?': 'string',
      'customer_email?': 'string',
      'order_status?': 'string',
      'order_status_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'store_id?': 'string',
      'ids?': 'string',
      'order_ids?': 'string',
      'ebay_order_status?': 'string',
      'financial_status?': 'string',
      'fulfillment_status?': 'string',
      'shipping_method?': 'string',
      'delivery_method?': 'string',
      'ship_node_type?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'orders_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderFinancialStatusListJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({
        'order_financial_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderFindJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'customer_id?': 'string',
      'customer_email?': 'string',
      'order_status?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'exclude?': 'string',
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'financial_status?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'order?': type(OrderSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderFulfillmentStatusListJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({
        'order_fulfillment_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'order_id?': 'string',
      'id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': OrderSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'customer_id?': 'string',
      'customer_email?': 'string',
      'phone?': 'string',
      'order_status?': 'string',
      'order_status_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'sort_by?': 'string',
      'sort_direction?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'created_to?': 'string',
      'created_from?': 'string',
      'modified_to?': 'string',
      'modified_from?': 'string',
      'store_id?': 'string',
      'ids?': 'string',
      'order_ids?': 'string',
      'ebay_order_status?': 'string',
      'basket_id?': 'string',
      'financial_status?': 'string',
      'fulfillment_status?': 'string',
      'shipping_method?': 'string',
      'skip_order_ids?': 'string',
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shipping_country_iso3?': 'string',
      'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'delivery_method?': 'string',
      'ship_node_type?': 'string',
      'currency_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseOrderListSchema['~standard'] },
})

export const postOrderPreestimateShippingListJsonHandler = defineHandler({
  json: { '~standard': OrderPreestimateShippingListSchema['~standard'] },
  response: { '~standard': ModelResponseOrderPreestimateShippingListSchema['~standard'] },
})

export const postOrderRefundAddJsonHandler = defineHandler({
  json: { '~standard': OrderRefundAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'refund_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postOrderShipmentAddJsonHandler = defineHandler({
  json: { '~standard': OrderShipmentAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'shipment_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteOrderShipmentDeleteJsonHandler = defineHandler({
  query: {
    '~standard': type({ shipment_id: 'string', order_id: 'string', 'store_id?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderShipmentInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      order_id: 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseOrderShipmentListSchema['~standard'] },
})

export const getOrderShipmentListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      order_id: 'string',
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseOrderShipmentListSchema['~standard'] },
})

export const postOrderShipmentTrackingAddJsonHandler = defineHandler({
  json: { '~standard': OrderShipmentTrackingAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'tracking_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putOrderShipmentUpdateJsonHandler = defineHandler({
  json: { '~standard': OrderShipmentUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderStatusListJsonHandler = defineHandler({
  query: { '~standard': type({ 'store_id?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({
        'cart_order_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getOrderTransactionListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      order_ids: 'string',
      'store_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'page_cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseOrderTransactionListSchema['~standard'] },
})

export const putOrderUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      order_id: 'string',
      'store_id?': 'string',
      'order_status?': 'string',
      'comment?': 'string',
      'admin_comment?': 'string',
      'admin_private_comment?': 'string',
      'date_modified?': 'string',
      'date_finished?': 'string',
      'financial_status?': 'string',
      'fulfillment_status?': 'string',
      'order_payment_method?': 'string',
      'send_notifications?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductAddJsonHandler = defineHandler({
  json: { '~standard': ProductAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'product_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductAttributeListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      'attribute_id?': 'string',
      'variant_id?': 'string',
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attribute_group_id?': 'string',
      'set_name?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
      'sort_by?': 'string',
      'sort_direction?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseProductAttributeListSchema['~standard'] },
})

export const postProductAttributeValueSetJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      'attribute_id?': 'string',
      'attribute_group_id?': 'string',
      'attribute_name?': 'string',
      'value?': 'string',
      'value_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lang_id?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'attribute_id?': 'string',
        'product_id?': 'string',
        'value_id?': 'string',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductAttributeValueUnsetJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      attribute_id: 'string',
      'store_id?': 'string',
      'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'success?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductBrandListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'brand_ids?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'product?': type(BrandSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductChildItemFindJsonHandler = defineHandler({
  query: {
    '~standard': type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'children?': 'unknown' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductChildItemInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      product_id: 'string',
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': ChildSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductChildItemListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'product_id?': 'string',
      'product_ids?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
      'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': ModelResponseProductChildItemListSchema['~standard'] },
})

export const getProductCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'category_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'avail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
      'lang_id?': 'string',
      'product_ids?': 'string',
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'brand_name?': 'string',
      'product_attributes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'products_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductCurrencyAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      iso3: 'string',
      rate: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'symbol_left?': 'string',
      'symbol_right?': 'string',
      'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'currency_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductCurrencyListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'page_cursor?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
      'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'currency?': type(CurrencySchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteProductDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'delete_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductFieldsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({}),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductFindJsonHandler = defineHandler({
  query: {
    '~standard': type({
      find_value: 'string',
      'find_where?': 'string',
      'find_params?': 'string',
      'find_what?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'product?': type(
          type({
            'description?': 'string',
            'id?': 'string',
            'name?': 'string',
            'price?': 'number',
          }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductImageAddJsonHandler = defineHandler({
  json: { '~standard': ProductImageAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteProductImageDeleteJsonHandler = defineHandler({
  query: {
    '~standard': type({ product_id: 'string', id: 'string', 'store_id?': 'string' })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putProductImageUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      'image_name?': 'string',
      'type?': 'string',
      'label?': 'string',
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': ProductSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'page_cursor?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
      'category_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'avail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
      'lang_id?': 'string',
      'currency_id?': 'string',
      'product_ids?': 'string',
      'since_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'sort_by?': 'string',
      'sort_direction?': 'string',
      'sku?': 'string',
      'disable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'brand_name?': 'string',
      'product_attributes?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': 'string',
      'type?': 'string',
    })['~standard'],
  },
  response: { '~standard': ModelResponseProductListSchema['~standard'] },
})

export const postProductManufacturerAddJsonHandler = defineHandler({
  query: { '~standard': type({ product_id: 'string', manufacturer: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'manufacturer_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductOptionAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      type: "'option_type_select' | 'option_type_text' | 'option_type_radio' | 'option_type_checkbox' | 'option_type_textarea' | 'option_type_readonly' | 'option_type_multiselect' | 'option_type_multicheckbox' | 'option_type_file' | 'option_type_date' | 'option_type_datetime' | 'option_type_time'",
      'product_id?': 'string',
      'default_option_value?': 'string',
      'option_values?': 'string',
      'description?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'option_id?': 'string', 'product_option_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductOptionAssignJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      option_id: 'string',
      'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'option_values?': 'string',
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'product_option_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductOptionListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
      'product_id?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'option?': type(ProductOptionSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductOptionValueAddJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      option_id: 'string',
      option_value: 'string',
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'option_value_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductOptionValueAssignJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_option_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      option_value_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'product_option_value_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putProductOptionValueUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      option_id: 'string',
      option_value_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      option_value: 'string',
      'price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductPriceAddJsonHandler = defineHandler({
  json: { '~standard': ProductPriceAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteProductPriceDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ product_id: 'string', 'group_prices?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putProductPriceUpdateJsonHandler = defineHandler({
  json: { '~standard': ProductPriceUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductReviewListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page_cursor?': 'string',
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      product_id: 'string',
      'ids?': 'string',
      'store_id?': 'string',
      'status?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'reviews?': type(ProductReviewSchema).array(),
        'total_count?': 'number.integer',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductStoreAssignJsonHandler = defineHandler({
  query: { '~standard': type({ product_id: 'string', store_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductTaxAddJsonHandler = defineHandler({
  json: { '~standard': ProductTaxAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'tax_class_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putProductUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'model?': 'string',
      'old_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'special_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sprice_create?': 'string',
      'sprice_expire?': 'string',
      'cost_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'retail_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'weight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'increase_quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reduce_quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'warehouse_id?': 'string',
      'reserve_quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'manage_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'backorder_status?': 'string',
      'name?': 'string',
      'sku?': 'string',
      'visible?': 'string',
      'manufacturer?': 'string',
      'manufacturer_id?': 'string',
      'categories_ids?': 'string',
      'description?': 'string',
      'short_description?': 'string',
      'meta_title?': 'string',
      'meta_keywords?': 'string',
      'meta_description?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'in_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'status?': 'string',
      'seo_url?': 'string',
      'report_request_id?': 'string',
      'disable_report_cache?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': 'string',
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'gtin?': 'string',
      'taxable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'product_class?': 'string',
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'harmonized_system_code?': 'string',
      'country_of_origin?': 'string',
      'search_keywords?': 'string',
      'barcode?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductVariantAddJsonHandler = defineHandler({
  json: { '~standard': ProductVariantAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'product_variant_id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductVariantCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'category_id?': 'string',
      product_id: 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'variants_count?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteProductVariantDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string', product_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductVariantImageAddJsonHandler = defineHandler({
  json: { '~standard': ProductVariantImageAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteProductVariantImageDeleteJsonHandler = defineHandler({
  query: {
    '~standard': type({
      product_id: 'string',
      product_variant_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductVariantInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'params?': 'string',
      'exclude?': 'string',
      id: 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': ProductSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getProductVariantListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'params?': 'string',
      'exclude?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'category_id?': 'string',
      'product_id?': 'string',
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'variant?': type(ProductSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postProductVariantPriceAddJsonHandler = defineHandler({
  json: { '~standard': ProductVariantPriceAddSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'status?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteProductVariantPriceDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string', 'group_prices?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putProductVariantPriceUpdateJsonHandler = defineHandler({
  json: { '~standard': ProductVariantPriceUpdateSchema['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putProductVariantUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'store_id?': 'string',
      id: 'string',
      product_id: 'string',
      'warehouse_id?': 'string',
      'reserve_quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'increase_quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reduce_quantity?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'special_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'retail_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'old_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cost_price?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sprice_create?': 'string',
      'sprice_expire?': 'string',
      'manage_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'in_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'name?': 'string',
      'description?': 'string',
      'sku?': 'string',
      'meta_title?': 'string',
      'meta_description?': 'string',
      'meta_keywords?': 'string',
      'short_description?': 'string',
      'visible?': 'string',
      'status?': 'string',
      'backorder_status?': 'string',
      'weight?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'barcode?': 'string',
      'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'taxable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'options?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'harmonized_system_code?': 'string',
      'country_of_origin?': 'string',
      'width?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'height?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'gtin?': 'string',
      'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'lang_id?': 'string',
      'model?': 'string',
      'available_for_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated_items?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getSubscriberListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
      'email?': 'string',
      'params?': 'string',
      'exclude?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'page_cursor?': 'string',
      'response_fields?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({
        'subscribers?': type(SubscriberSchema).array(),
        'total_count?': 'number.integer',
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getTaxClassInfoJsonHandler = defineHandler({
  query: {
    '~standard': type({
      tax_class_id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'params?': 'string',
      'response_fields?': 'string',
      'exclude?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': TaxClassSchema,
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getWebhookCountJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'entity?': 'string',
      'action?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'webhook_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const postWebhookCreateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      entity: 'string',
      action: 'string',
      'callback?': 'string',
      'label?': 'string',
      'fields?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'store_id?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'id?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const deleteWebhookDeleteJsonHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'result?': type({ 'deleted?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getWebhookEventsJsonHandler = defineHandler({
  response: {
    '~standard': type({
      'result?': type({
        'events?': type(
          type({ 'action?': 'string', 'entity?': 'string', 'webhook_name?': 'string' }),
        ).array(),
      }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const getWebhookListJsonHandler = defineHandler({
  query: {
    '~standard': type({
      'params?': 'string',
      'start?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'entity?': 'string',
      'action?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'webhook?': type(WebhookSchema).array() }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})

export const putWebhookUpdateJsonHandler = defineHandler({
  query: {
    '~standard': type({
      id: 'string',
      'callback?': 'string',
      'label?': 'string',
      'fields?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'result?': type({ 'updated?': 'string' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    })['~standard'],
  },
})
