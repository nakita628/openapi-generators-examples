import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const A2CDateTimeSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'format?': 'string',
  'value?': 'string',
}).configure({ ref: 'A2CDateTime' })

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
}).configure({ ref: 'AccountCartAdd' })

export type AccountCartAdd = typeof AccountCartAddSchema.infer

export const BaseCustomerSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'email?': 'string',
  'first_name?': 'string',
  'id?': 'string',
  'last_name?': 'string',
  'phone?': 'string',
}).configure({ ref: 'BaseCustomer' })

export type BaseCustomer = typeof BaseCustomerSchema.infer

export const BasketItemOptionSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'used_in_combination?': 'boolean',
  'value?': 'string',
  'value_id?': 'string',
}).configure({ ref: 'Basket_Item_Option' })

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
}).configure({ ref: 'Basket_Item' })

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
}).configure({ ref: 'Currency' })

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
}).configure({ ref: 'Basket' })

export type Basket = typeof BasketSchema.infer

export const BasketLiveShippingServiceSchema = type({
  'additional_fields?': type({}),
  'callback?': 'string',
  'callback_err_cnt?': 'number.integer',
  'custom_fields?': type({}),
  'enabled_on_store?': 'boolean',
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'Basket_LiveShippingService' })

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
}).configure({ ref: 'Image' })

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
}).configure({ ref: 'Brand' })

export type Brand = typeof BrandSchema.infer

export const OrderShippingMethodSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
}).configure({ ref: 'Order_ShippingMethod' })

export type OrderShippingMethod = typeof OrderShippingMethodSchema.infer

export const CarrierSchema = type({
  'active?': 'boolean',
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'shipping_methods?': type(OrderShippingMethodSchema).array(),
}).configure({ ref: 'Carrier' })

export type Carrier = typeof CarrierSchema.infer

export const CartShippingZoneSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'country?': 'string',
  'country_iso2_codes?': 'string[]',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'Cart_ShippingZone' })

export type CartShippingZone = typeof CartShippingZoneSchema.infer

export const CartChannelSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'is_enabled?': 'boolean',
  'name?': 'string',
  'platform?': 'string',
}).configure({ ref: 'Cart_Channel' })

export type CartChannel = typeof CartChannelSchema.infer

export const LanguageSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'iso_code?': 'string',
  'name?': 'string',
}).configure({ ref: 'Language' })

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
}).configure({ ref: 'Info' })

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
}).configure({ ref: 'Cart_StoreInfo' })

export type CartStoreInfo = typeof CartStoreInfoSchema.infer

export const CountrySchema = type({
  'additional_fields?': type({}),
  'code2?': 'string',
  'code3?': 'string',
  'custom_fields?': type({}),
  'name?': 'string',
}).configure({ ref: 'Country' })

export type Country = typeof CountrySchema.infer

export const StateSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'name?': 'string',
}).configure({ ref: 'State' })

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
}).configure({ ref: 'Customer_Address' })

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
}).configure({ ref: 'Cart_Warehouse' })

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
}).configure({ ref: 'Cart' })

export type Cart = typeof CartSchema.infer

export const CartConfigUpdateSchema = type({
  'custom_fields?': type({}).describe(
    'This parameter sets the list of params to the shopping cart.',
  ),
  'db_tables_prefix?': type('string').describe(
    'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
  ),
  'store_id?': type('string').describe('Store Id'),
}).configure({ ref: 'CartConfigUpdate' })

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
}).configure({ ref: 'CartCouponAdd' })

export type CartCouponAdd = typeof CartCouponAddSchema.infer

export const CartMetaDataSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'key?': 'string',
  'namespace?': 'string',
  'value?': 'string',
}).configure({ ref: 'Cart_MetaData' })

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
})
  .export()
  .CouponConditionSchema.configure({ ref: 'Coupon_Condition' })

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
}).configure({ ref: 'CatalogPriceRule_Action' })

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
}).configure({ ref: 'CatalogPriceRule' })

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
}).configure({ ref: 'Category' })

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
}).configure({ ref: 'Product_AdvancedPrice' })

export type ProductAdvancedPrice = typeof ProductAdvancedPriceSchema.infer

export const ProductChildItemCombinationSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'option_id?': 'string',
  'option_value_id?': 'string',
}).configure({ ref: 'Product_ChildItem_Combination' })

export type ProductChildItemCombination = typeof ProductChildItemCombinationSchema.infer

export const ProductInventorySchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'in_stock?': 'boolean',
  'priority?': 'number.integer',
  'quantity?': 'number',
  'warehouse_id?': 'string',
}).configure({ ref: 'Product_Inventory' })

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
}).configure({ ref: 'Child' })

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
}).configure({ ref: 'Coupon_Action' })

export type CouponAction = typeof CouponActionSchema.infer

export const CouponCodeSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'used_times?': 'number.integer',
}).configure({ ref: 'Coupon_Code' })

export type CouponCode = typeof CouponCodeSchema.infer

export const CouponHistorySchema = type({
  'additional_fields?': type({}),
  'amount?': 'number',
  'custom_fields?': type({}),
  'order_id?': 'string',
}).configure({ ref: 'Coupon_History' })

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
}).configure({ ref: 'Coupon' })

export type Coupon = typeof CouponSchema.infer

export const CustomerGroupSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
}).configure({ ref: 'Customer_Group' })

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
}).configure({ ref: 'Customer' })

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
}).configure({ ref: 'CustomerAdd' })

export type CustomerAdd = typeof CustomerAddSchema.infer

export const CustomerAttributeValueSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'value?': 'string',
}).configure({ ref: 'Customer_Attribute_Value' })

export type CustomerAttributeValue = typeof CustomerAttributeValueSchema.infer

export const CustomerAttributeSchema = type({
  'additional_fields?': type({}),
  'attribute_id?': 'string',
  'code?': 'string',
  'custom_fields?': type({}),
  'name?': 'string',
  'type?': 'string',
  'values?': type(CustomerAttributeValueSchema).array(),
}).configure({ ref: 'Customer_Attribute' })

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
}).configure({ ref: 'GiftCard' })

export type GiftCard = typeof GiftCardSchema.infer

export const PaginationSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'next?': 'string',
  'previous?': 'string',
}).configure({ ref: 'Pagination' })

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
}).configure({ ref: 'StoreAttribute' })

export type StoreAttribute = typeof StoreAttributeSchema.infer

export const ResponseAttributeListResultSchema = type({
  'additional_fields?': type({}),
  'attribute?': type(StoreAttributeSchema).array(),
  'attributes_count?': 'number.integer',
  'custom_fields?': type({}),
}).configure({ ref: 'Response_Attribute_List_Result' })

export type ResponseAttributeListResult = typeof ResponseAttributeListResultSchema.infer

export const ModelResponseAttributeListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseAttributeListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Attribute_List' })

export type ModelResponseAttributeList = typeof ModelResponseAttributeListSchema.infer

export const ResponseCartCatalogPriceRulesListResultSchema = type({
  'additional_fields?': type({}),
  'catalog_price_rules?': type(CatalogPriceRuleSchema).array(),
  'catalog_price_rules_count?': 'number.integer',
  'custom_fields?': type({}),
}).configure({ ref: 'Response_Cart_CatalogPriceRules_List_Result' })

export type ResponseCartCatalogPriceRulesListResult =
  typeof ResponseCartCatalogPriceRulesListResultSchema.infer

export const ModelResponseCartCatalogPriceRulesListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartCatalogPriceRulesListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Cart_Catalog_PriceRules_List' })

export type ModelResponseCartCatalogPriceRulesList =
  typeof ModelResponseCartCatalogPriceRulesListSchema.infer

export const ResponseCartCouponListResultSchema = type({
  'additional_fields?': type({}),
  'coupon?': type(CouponSchema).array(),
  'coupon_count?': 'number.integer',
  'custom_fields?': type({}),
}).configure({ ref: 'Response_Cart_Coupon_List_Result' })

export type ResponseCartCouponListResult = typeof ResponseCartCouponListResultSchema.infer

export const ModelResponseCartCouponListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartCouponListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Cart_Coupon_List' })

export type ModelResponseCartCouponList = typeof ModelResponseCartCouponListSchema.infer

export const ResponseCartGiftcardListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'gift_card?': type(GiftCardSchema).array(),
}).configure({ ref: 'Response_Cart_Giftcard_List_Result' })

export type ResponseCartGiftcardListResult = typeof ResponseCartGiftcardListResultSchema.infer

export const ModelResponseCartGiftCardListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartGiftcardListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Cart_GiftCard_List' })

export type ModelResponseCartGiftCardList = typeof ModelResponseCartGiftCardListSchema.infer

export const ResponseCartMetaDataListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'items?': type(CartMetaDataSchema).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'Response_Cart_MetaData_List_Result' })

export type ResponseCartMetaDataListResult = typeof ResponseCartMetaDataListResultSchema.infer

export const ModelResponseCartMetaDataListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartMetaDataListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Cart_MetaData_List' })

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
}).configure({ ref: 'Script' })

export type Script = typeof ScriptSchema.infer

export const ResponseCartScriptListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'scripts?': type(ScriptSchema).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'Response_Cart_Script_List_Result' })

export type ResponseCartScriptListResult = typeof ResponseCartScriptListResultSchema.infer

export const ModelResponseCartScriptListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCartScriptListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Cart_Script_List' })

export type ModelResponseCartScriptList = typeof ModelResponseCartScriptListSchema.infer

export const ResponseCategoryListResultSchema = type({
  'additional_fields?': type({}),
  'categories_count?': 'number.integer',
  'category?': type(CategorySchema).array(),
  'custom_fields?': type({}),
}).configure({ ref: 'Response_Category_List_Result' })

export type ResponseCategoryListResult = typeof ResponseCategoryListResultSchema.infer

export const ModelResponseCategoryListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCategoryListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Category_List' })

export type ModelResponseCategoryList = typeof ModelResponseCategoryListSchema.infer

export const ResponseCustomerAttributeListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'items?': type(CustomerAttributeSchema).array(),
  'total_count?': 'number.integer',
}).configure({ ref: 'Response_Customer_Attribute_List_Result' })

export type ResponseCustomerAttributeListResult =
  typeof ResponseCustomerAttributeListResultSchema.infer

export const ModelResponseCustomerAttributeListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCustomerAttributeListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Customer_Attribute_List' })

export type ModelResponseCustomerAttributeList =
  typeof ModelResponseCustomerAttributeListSchema.infer

export const ResponseCustomerGroupListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'group?': type(CustomerGroupSchema).array(),
  'group_count?': 'number.integer',
}).configure({ ref: 'Response_Customer_Group_List_Result' })

export type ResponseCustomerGroupListResult = typeof ResponseCustomerGroupListResultSchema.infer

export const ModelResponseCustomerGroupListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCustomerGroupListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Customer_Group_List' })

export type ModelResponseCustomerGroupList = typeof ModelResponseCustomerGroupListSchema.infer

export const ResponseCustomerListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'customer?': type(CustomerSchema).array(),
  'customers_count?': 'number.integer',
}).configure({ ref: 'Response_Customer_List_Result' })

export type ResponseCustomerListResult = typeof ResponseCustomerListResultSchema.infer

export const ModelResponseCustomerListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseCustomerListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Customer_List' })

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
}).configure({ ref: 'Order_Item_Option' })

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
}).configure({ ref: 'Order_Item' })

export type OrderItem = typeof OrderItemSchema.infer

export const OrderTotalsSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'discount?': 'number',
  'shipping?': 'number',
  'subtotal?': 'number',
  'tax?': 'number',
  'total?': 'number',
}).configure({ ref: 'Order_Totals' })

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
}).configure({ ref: 'OrderAbandoned' })

export type OrderAbandoned = typeof OrderAbandonedSchema.infer

export const ResponseOrderAbandonedListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'order?': type(OrderAbandonedSchema).array(),
}).configure({ ref: 'Response_Order_Abandoned_List_Result' })

export type ResponseOrderAbandonedListResult = typeof ResponseOrderAbandonedListResultSchema.infer

export const ModelResponseOrderAbandonedListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderAbandonedListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Order_Abandoned_List' })

export type ModelResponseOrderAbandonedList = typeof ModelResponseOrderAbandonedListSchema.infer

export const OrderTotalsNewDiscountSchema = type({
  'additional_fields?': type({}),
  'code?': 'string',
  'custom_fields?': type({}),
  'type?': 'string',
  'value?': 'number',
}).configure({ ref: 'Order_Totals_NewDiscount' })

export type OrderTotalsNewDiscount = typeof OrderTotalsNewDiscountSchema.infer

export const OrderPaymentMethodSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
}).configure({ ref: 'Order_PaymentMethod' })

export type OrderPaymentMethod = typeof OrderPaymentMethodSchema.infer

export const OrderStatusRefundItemSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'order_product_id?': 'string',
  'product_id?': 'string',
  'qty?': 'number',
  'refund?': 'number',
  'variant_id?': 'string',
}).configure({ ref: 'Order_Status_Refund_Item' })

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
}).configure({ ref: 'Order_Refund' })

export type OrderRefund = typeof OrderRefundSchema.infer

export const OrderStatusHistoryItemSchema = type({
  'additional_fields?': type({}),
  'comment?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'modified_time?': A2CDateTimeSchema,
  'name?': 'string',
  'notify?': 'boolean',
}).configure({ ref: 'Order_Status_HistoryItem' })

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
}).configure({ ref: 'Order_Status_Refund' })

export type OrderStatusRefund = typeof OrderStatusRefundSchema.infer

export const OrderStatusSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'history?': type(OrderStatusHistoryItemSchema).array(),
  'id?': 'string',
  'name?': 'string',
  'refund_info?': OrderStatusRefundSchema,
}).configure({ ref: 'Order_Status' })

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
}).configure({ ref: 'Order_Total' })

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
}).configure({ ref: 'Order' })

export type Order = typeof OrderSchema.infer

export const ResponseOrderListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'order?': type(OrderSchema).array(),
  'orders_count?': 'number.integer',
}).configure({ ref: 'Response_Order_List_Result' })

export type ResponseOrderListResult = typeof ResponseOrderListResultSchema.infer

export const ModelResponseOrderListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Order_List' })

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
}).configure({ ref: 'Order_PreestimateShipping' })

export type OrderPreestimateShipping = typeof OrderPreestimateShippingSchema.infer

export const ResponseOrderPreestimateShippingListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'preestimate_shippings?': type(OrderPreestimateShippingSchema).array(),
  'preestimate_shippings_count?': 'number.integer',
}).configure({ ref: 'Response_Order_PreestimateShipping_List_Result' })

export type ResponseOrderPreestimateShippingListResult =
  typeof ResponseOrderPreestimateShippingListResultSchema.infer

export const ModelResponseOrderPreestimateShippingListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderPreestimateShippingListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Order_PreestimateShipping_List' })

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
}).configure({ ref: 'Shipment_Item' })

export type ShipmentItem = typeof ShipmentItemSchema.infer

export const ShipmentTrackingNumberSchema = type({
  'additional_fields?': type({}),
  'carrier_id?': 'string',
  'custom_fields?': type({}),
  'tracking_number?': 'string',
}).configure({ ref: 'Shipment_TrackingNumber' })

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
}).configure({ ref: 'Shipment' })

export type Shipment = typeof ShipmentSchema.infer

export const ResponseOrderShipmentListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'shipment?': type(ShipmentSchema).array(),
  'shipment_count?': 'number.integer',
}).configure({ ref: 'Response_Order_Shipment_List_Result' })

export type ResponseOrderShipmentListResult = typeof ResponseOrderShipmentListResultSchema.infer

export const ModelResponseOrderShipmentListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderShipmentListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Order_Shipment_List' })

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
}).configure({ ref: 'Order_Transaction' })

export type OrderTransaction = typeof OrderTransactionSchema.infer

export const ResponseOrderTransactionListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'transactions?': type(OrderTransactionSchema).array(),
  'transactions_count?': 'number.integer',
}).configure({ ref: 'Response_Order_Transaction_List_Result' })

export type ResponseOrderTransactionListResult =
  typeof ResponseOrderTransactionListResultSchema.infer

export const ModelResponseOrderTransactionListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseOrderTransactionListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Order_Transaction_List' })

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
}).configure({ ref: 'Product_Attribute' })

export type ProductAttribute = typeof ProductAttributeSchema.infer

export const ResponseProductAttributeListResultSchema = type({
  'additional_fields?': type({}),
  'attribute?': type(ProductAttributeSchema).array(),
  'custom_fields?': type({}),
}).configure({ ref: 'Response_Product_Attribute_List_Result' })

export type ResponseProductAttributeListResult =
  typeof ResponseProductAttributeListResultSchema.infer

export const ModelResponseProductAttributeListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseProductAttributeListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Product_Attribute_List' })

export type ModelResponseProductAttributeList = typeof ModelResponseProductAttributeListSchema.infer

export const ResponseProductChildItemListResultSchema = type({
  'additional_fields?': type({}),
  'children?': type(ChildSchema).array(),
  'custom_fields?': type({}),
  'total_count?': 'number.integer',
}).configure({ ref: 'Response_Product_ChildItem_List_Result' })

export type ResponseProductChildItemListResult =
  typeof ResponseProductChildItemListResultSchema.infer

export const ModelResponseProductChildItemListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseProductChildItemListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Product_ChildItem_List' })

export type ModelResponseProductChildItemList = typeof ModelResponseProductChildItemListSchema.infer

export const ProductGroupItemSchema = type({
  'additional_fields?': type({}),
  'child_item_id?': 'string',
  'custom_fields?': type({}),
  'default_qty_in_pack?': 'string',
  'is_qty_in_pack_fixed?': 'boolean',
  'product_id?': 'string',
}).configure({ ref: 'Product_GroupItem' })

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
}).configure({ ref: 'Product_GroupPrice' })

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
}).configure({ ref: 'Product_Option_Item' })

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
}).configure({ ref: 'Product_Option' })

export type ProductOption = typeof ProductOptionSchema.infer

export const SpecialPriceSchema = type({
  'additional_fields?': type({}),
  'avail?': 'boolean',
  'created_at?': A2CDateTimeSchema,
  'custom_fields?': type({}),
  'expired_at?': A2CDateTimeSchema,
  'modified_at?': A2CDateTimeSchema,
  'value?': 'number',
}).configure({ ref: 'SpecialPrice' })

export type SpecialPrice = typeof SpecialPriceSchema.infer

export const ProductTierPriceSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'price?': 'number',
  'qty?': 'number',
}).configure({ ref: 'Product_TierPrice' })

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
}).configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const ResponseProductListResultSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'product?': type(ProductSchema).array(),
  'products_count?': 'number.integer',
}).configure({ ref: 'Response_Product_List_Result' })

export type ResponseProductListResult = typeof ResponseProductListResultSchema.infer

export const ModelResponseProductListSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'pagination?': PaginationSchema,
  'result?': ResponseProductListResultSchema,
  'return_code?': 'number.integer',
  'return_message?': 'string',
}).configure({ ref: 'Model_Response_Product_List' })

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
}).configure({ ref: 'OrderAdd' })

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
}).configure({ ref: 'OrderPreestimateShippingList' })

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
}).configure({ ref: 'OrderRefundAdd' })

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
}).configure({ ref: 'OrderShipmentAdd' })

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
}).configure({ ref: 'OrderShipmentTrackingAdd' })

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
}).configure({ ref: 'OrderShipmentUpdate' })

export type OrderShipmentUpdate = typeof OrderShipmentUpdateSchema.infer

export const PluginSchema = type({
  'active?': 'boolean',
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'name?': 'string',
}).configure({ ref: 'Plugin' })

export type Plugin = typeof PluginSchema.infer

export const PluginListSchema = type({
  'additional_fields?': type({}),
  'all_plugins?': 'number.integer',
  'custom_fields?': type({}),
  'plugins?': type(PluginSchema).array(),
}).configure({ ref: 'PluginList' })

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
}).configure({ ref: 'ProductAdd' })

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
}).configure({ ref: 'ProductImageAdd' })

export type ProductImageAdd = typeof ProductImageAddSchema.infer

export const ProductPriceAddSchema = type({
  'group_prices?': type(type({ 'group_id?': 'string', 'price?': 'number' }))
    .array()
    .describe("Defines product's group prices"),
  'product_id?': type('string').describe('Defines the product to which the price has to be added'),
}).configure({ ref: 'ProductPriceAdd' })

export type ProductPriceAdd = typeof ProductPriceAddSchema.infer

export const ProductPriceUpdateSchema = type({
  'group_prices?': type(
    type({ 'group_id?': 'string', 'id?': 'number.integer', 'price?': 'number' }),
  )
    .array()
    .describe("Defines product's group prices"),
  'product_id?': type('string').describe('Defines the product where the price has to be updated'),
}).configure({ ref: 'ProductPriceUpdate' })

export type ProductPriceUpdate = typeof ProductPriceUpdateSchema.infer

export const ProductTaxAddSchema = type({
  name: type('string').describe('Defines tax class name where tax has to be added'),
  'product_id?': type('string').describe('Defines products specified by product id'),
  tax_rates: type(type({ 'name?': 'string', 'type?': 'string', 'value?': 'number' }))
    .array()
    .describe('Defines tax rates of specified tax classes'),
}).configure({ ref: 'ProductTaxAdd' })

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
}).configure({ ref: 'ProductVariantAdd' })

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
}).configure({ ref: 'ProductVariantImageAdd' })

export type ProductVariantImageAdd = typeof ProductVariantImageAddSchema.infer

export const ProductVariantPriceAddSchema = type({
  'group_prices?': type(type({ 'group_id?': 'string', 'price?': 'number' }))
    .array()
    .describe("Defines variants's group prices"),
  'id?': type('string').describe('Defines the variant to which the price has to be added'),
}).configure({ ref: 'ProductVariantPriceAdd' })

export type ProductVariantPriceAdd = typeof ProductVariantPriceAddSchema.infer

export const ProductVariantPriceUpdateSchema = type({
  'group_prices?': type(
    type({ 'group_id?': 'string', 'id?': 'number.integer', 'price?': 'number' }),
  )
    .array()
    .describe("Defines variants's group prices"),
  'id?': type('string').describe('Defines the variant where the price has to be updated'),
}).configure({ ref: 'ProductVariantPriceUpdate' })

export type ProductVariantPriceUpdate = typeof ProductVariantPriceUpdateSchema.infer

export const ProductReviewRatingSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'value?': 'number.integer',
}).configure({ ref: 'Product_Review_Rating' })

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
}).configure({ ref: 'Product_Review' })

export type ProductReview = typeof ProductReviewSchema.infer

export const StoreAttributeGroupSchema = type({
  'additional_fields?': type({}),
  'assigned_attribute_ids?': 'string[]',
  'attribute_set_id?': 'string',
  'custom_fields?': type({}),
  'id?': 'string',
  'name?': 'string',
  'position?': 'number.integer',
}).configure({ ref: 'StoreAttribute_Group' })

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
}).configure({ ref: 'Subscriber' })

export type Subscriber = typeof SubscriberSchema.infer

export const TaxClassZipCodesRangeSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'from?': 'string',
  'to?': 'string',
}).configure({ ref: 'TaxClass_ZipCodes_Range' })

export type TaxClassZipCodesRange = typeof TaxClassZipCodesRangeSchema.infer

export const TaxClassZipCodesSchema = type({
  'additional_fields?': type({}),
  'custom_fields?': type({}),
  'fields?': type(TaxClassZipCodesRangeSchema).array(),
  'is_range?': 'boolean',
  'range?': 'string[]',
}).configure({ ref: 'TaxClass_ZipCodes' })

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
}).configure({ ref: 'TaxClass_States' })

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
}).configure({ ref: 'TaxClass_Countries' })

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
}).configure({ ref: 'TaxClass_Rate' })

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
}).configure({ ref: 'TaxClass' })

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
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }
