import * as v from 'valibot'

export const A2CDateTimeSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      format: v.string(),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'A2CDateTime' }),
)

export type A2CDateTime = v.InferOutput<typeof A2CDateTimeSchema>

export const AccountCartAddSchema = v.pipe(
  v.object({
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
    amazon_sp_aws_user_secret: v.pipe(
      v.string(),
      v.description('Amazon AWS user secret access key'),
    ),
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
    commercehq_api_password: v.optional(
      v.pipe(v.string(), v.description('CommerceHQ api password')),
    ),
    db_tables_prefix: v.optional(v.pipe(v.string(), v.description('DB tables prefix'))),
    demandware_api_password: v.optional(
      v.pipe(v.string(), v.description('Demandware api password')),
    ),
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
    ebay_environment: v.pipe(
      v.optional(v.string(), 'production'),
      v.description('eBay environment'),
    ),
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
    magento_consumer_secret: v.optional(
      v.pipe(v.string(), v.description('Magento Consumer Secret')),
    ),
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
      v.pipe(
        v.string(),
        v.description('Set this parameter if bridge is already uploaded to store'),
      ),
    ),
    store_root: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Absolute path to the store root directory (used with "bridge_url" parameter)',
        ),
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
    wc_consumer_secret: v.optional(
      v.pipe(v.string(), v.description('Woocommerce consumer secret')),
    ),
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
  }),
  v.metadata({ ref: 'AccountCartAdd' }),
)

export type AccountCartAdd = v.InferOutput<typeof AccountCartAddSchema>

export const BaseCustomerSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      email: v.string(),
      first_name: v.string(),
      id: v.string(),
      last_name: v.string(),
      phone: v.string(),
    }),
  ),
  v.metadata({ ref: 'BaseCustomer' }),
)

export type BaseCustomer = v.InferOutput<typeof BaseCustomerSchema>

export const BasketItemOptionSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      name: v.string(),
      used_in_combination: v.boolean(),
      value: v.string(),
      value_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Basket_Item_Option' }),
)

export type BasketItemOption = v.InferOutput<typeof BasketItemOptionSchema>

export const BasketItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Basket_Item' }),
)

export type BasketItem = v.InferOutput<typeof BasketItemSchema>

export const CurrencySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Currency' }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const BasketSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Basket' }),
)

export type Basket = v.InferOutput<typeof BasketSchema>

export const BasketLiveShippingServiceSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      callback: v.string(),
      callback_err_cnt: v.pipe(v.number(), v.integer()),
      custom_fields: v.object({}),
      enabled_on_store: v.boolean(),
      id: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Basket_LiveShippingService' }),
)

export type BasketLiveShippingService = v.InferOutput<typeof BasketLiveShippingServiceSchema>

export const ImageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Image' }),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const BrandSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Brand' }),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const OrderShippingMethodSchema = v.pipe(
  v.partial(
    v.object({ additional_fields: v.object({}), custom_fields: v.object({}), name: v.string() }),
  ),
  v.metadata({ ref: 'Order_ShippingMethod' }),
)

export type OrderShippingMethod = v.InferOutput<typeof OrderShippingMethodSchema>

export const CarrierSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      name: v.string(),
      shipping_methods: v.array(OrderShippingMethodSchema),
    }),
  ),
  v.metadata({ ref: 'Carrier' }),
)

export type Carrier = v.InferOutput<typeof CarrierSchema>

export const CartShippingZoneSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      code: v.string(),
      country: v.string(),
      country_iso2_codes: v.array(v.string()),
      custom_fields: v.object({}),
      id: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Cart_ShippingZone' }),
)

export type CartShippingZone = v.InferOutput<typeof CartShippingZoneSchema>

export const CartChannelSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      is_enabled: v.boolean(),
      name: v.string(),
      platform: v.string(),
    }),
  ),
  v.metadata({ ref: 'Cart_Channel' }),
)

export type CartChannel = v.InferOutput<typeof CartChannelSchema>

export const LanguageSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      iso_code: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Language' }),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const InfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Info' }),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const CartStoreInfoSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Cart_StoreInfo' }),
)

export type CartStoreInfo = v.InferOutput<typeof CartStoreInfoSchema>

export const CountrySchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      code2: v.string(),
      code3: v.string(),
      custom_fields: v.object({}),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Country' }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const StateSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      code: v.string(),
      custom_fields: v.object({}),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'State' }),
)

export type State = v.InferOutput<typeof StateSchema>

export const CustomerAddressSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Customer_Address' }),
)

export type CustomerAddress = v.InferOutput<typeof CustomerAddressSchema>

export const CartWarehouseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Cart_Warehouse' }),
)

export type CartWarehouse = v.InferOutput<typeof CartWarehouseSchema>

export const CartSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Cart' }),
)

export type Cart = v.InferOutput<typeof CartSchema>

export const CartConfigUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CartConfigUpdate' }),
)

export type CartConfigUpdate = v.InferOutput<typeof CartConfigUpdateSchema>

export const CartCouponAddSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'CartCouponAdd' }),
)

export type CartCouponAdd = v.InferOutput<typeof CartCouponAddSchema>

export const CartMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      key: v.string(),
      namespace: v.string(),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'Cart_MetaData' }),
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

export const CouponConditionSchema: v.GenericSchema<CouponConditionType> = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Coupon_Condition' }),
)

export type CouponCondition = v.InferOutput<typeof CouponConditionSchema>

export const CatalogPriceRuleActionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CatalogPriceRule_Action' }),
)

export type CatalogPriceRuleAction = v.InferOutput<typeof CatalogPriceRuleActionSchema>

export const CatalogPriceRuleSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CatalogPriceRule' }),
)

export type CatalogPriceRule = v.InferOutput<typeof CatalogPriceRuleSchema>

export const CategorySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ProductAdvancedPriceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product_AdvancedPrice' }),
)

export type ProductAdvancedPrice = v.InferOutput<typeof ProductAdvancedPriceSchema>

export const ProductChildItemCombinationSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      option_id: v.string(),
      option_value_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Product_ChildItem_Combination' }),
)

export type ProductChildItemCombination = v.InferOutput<typeof ProductChildItemCombinationSchema>

export const ProductInventorySchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      in_stock: v.boolean(),
      priority: v.pipe(v.number(), v.integer()),
      quantity: v.number(),
      warehouse_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Product_Inventory' }),
)

export type ProductInventory = v.InferOutput<typeof ProductInventorySchema>

export const ChildSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Child' }),
)

export type Child = v.InferOutput<typeof ChildSchema>

export const CouponActionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Coupon_Action' }),
)

export type CouponAction = v.InferOutput<typeof CouponActionSchema>

export const CouponCodeSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      code: v.string(),
      custom_fields: v.object({}),
      id: v.string(),
      used_times: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Coupon_Code' }),
)

export type CouponCode = v.InferOutput<typeof CouponCodeSchema>

export const CouponHistorySchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      amount: v.number(),
      custom_fields: v.object({}),
      order_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Coupon_History' }),
)

export type CouponHistory = v.InferOutput<typeof CouponHistorySchema>

export const CouponSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Coupon' }),
)

export type Coupon = v.InferOutput<typeof CouponSchema>

export const CustomerGroupSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Customer_Group' }),
)

export type CustomerGroup = v.InferOutput<typeof CustomerGroupSchema>

export const CustomerSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Customer' }),
)

export type Customer = v.InferOutput<typeof CustomerSchema>

export const CustomerAddSchema = v.pipe(
  v.object({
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
            address_book_postcode: v.pipe(
              v.string(),
              v.description("Specifies customer's postcode"),
            ),
            address_book_region: v.pipe(v.string(), v.description("Specifies customer's region")),
            address_book_state: v.pipe(v.string(), v.description('ISO code or name of state.')),
            address_book_type: v.pipe(
              v.string(),
              v.description("Specifies customer's address type"),
            ),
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
  }),
  v.metadata({ ref: 'CustomerAdd' }),
)

export type CustomerAdd = v.InferOutput<typeof CustomerAddSchema>

export const CustomerAttributeValueSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      value: v.string(),
    }),
  ),
  v.metadata({ ref: 'Customer_Attribute_Value' }),
)

export type CustomerAttributeValue = v.InferOutput<typeof CustomerAttributeValueSchema>

export const CustomerAttributeSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      attribute_id: v.string(),
      code: v.string(),
      custom_fields: v.object({}),
      name: v.string(),
      type: v.string(),
      values: v.array(CustomerAttributeValueSchema),
    }),
  ),
  v.metadata({ ref: 'Customer_Attribute' }),
)

export type CustomerAttribute = v.InferOutput<typeof CustomerAttributeSchema>

export const GiftCardSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GiftCard' }),
)

export type GiftCard = v.InferOutput<typeof GiftCardSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      next: v.string(),
      previous: v.string(),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const StoreAttributeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StoreAttribute' }),
)

export type StoreAttribute = v.InferOutput<typeof StoreAttributeSchema>

export const ResponseAttributeListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      attribute: v.array(StoreAttributeSchema),
      attributes_count: v.pipe(v.number(), v.integer()),
      custom_fields: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Response_Attribute_List_Result' }),
)

export type ResponseAttributeListResult = v.InferOutput<typeof ResponseAttributeListResultSchema>

export const ModelResponseAttributeListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseAttributeListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Attribute_List' }),
)

export type ModelResponseAttributeList = v.InferOutput<typeof ModelResponseAttributeListSchema>

export const ResponseCartCatalogPriceRulesListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      catalog_price_rules: v.array(CatalogPriceRuleSchema),
      catalog_price_rules_count: v.pipe(v.number(), v.integer()),
      custom_fields: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Response_Cart_CatalogPriceRules_List_Result' }),
)

export type ResponseCartCatalogPriceRulesListResult = v.InferOutput<
  typeof ResponseCartCatalogPriceRulesListResultSchema
>

export const ModelResponseCartCatalogPriceRulesListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCartCatalogPriceRulesListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Cart_Catalog_PriceRules_List' }),
)

export type ModelResponseCartCatalogPriceRulesList = v.InferOutput<
  typeof ModelResponseCartCatalogPriceRulesListSchema
>

export const ResponseCartCouponListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      coupon: v.array(CouponSchema),
      coupon_count: v.pipe(v.number(), v.integer()),
      custom_fields: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Response_Cart_Coupon_List_Result' }),
)

export type ResponseCartCouponListResult = v.InferOutput<typeof ResponseCartCouponListResultSchema>

export const ModelResponseCartCouponListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCartCouponListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Cart_Coupon_List' }),
)

export type ModelResponseCartCouponList = v.InferOutput<typeof ModelResponseCartCouponListSchema>

export const ResponseCartGiftcardListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      gift_card: v.array(GiftCardSchema),
    }),
  ),
  v.metadata({ ref: 'Response_Cart_Giftcard_List_Result' }),
)

export type ResponseCartGiftcardListResult = v.InferOutput<
  typeof ResponseCartGiftcardListResultSchema
>

export const ModelResponseCartGiftCardListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCartGiftcardListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Cart_GiftCard_List' }),
)

export type ModelResponseCartGiftCardList = v.InferOutput<
  typeof ModelResponseCartGiftCardListSchema
>

export const ResponseCartMetaDataListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      items: v.array(CartMetaDataSchema),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Cart_MetaData_List_Result' }),
)

export type ResponseCartMetaDataListResult = v.InferOutput<
  typeof ResponseCartMetaDataListResultSchema
>

export const ModelResponseCartMetaDataListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCartMetaDataListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Cart_MetaData_List' }),
)

export type ModelResponseCartMetaDataList = v.InferOutput<
  typeof ModelResponseCartMetaDataListSchema
>

export const ScriptSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Script' }),
)

export type Script = v.InferOutput<typeof ScriptSchema>

export const ResponseCartScriptListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      scripts: v.array(ScriptSchema),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Cart_Script_List_Result' }),
)

export type ResponseCartScriptListResult = v.InferOutput<typeof ResponseCartScriptListResultSchema>

export const ModelResponseCartScriptListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCartScriptListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Cart_Script_List' }),
)

export type ModelResponseCartScriptList = v.InferOutput<typeof ModelResponseCartScriptListSchema>

export const ResponseCategoryListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      categories_count: v.pipe(v.number(), v.integer()),
      category: v.array(CategorySchema),
      custom_fields: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Response_Category_List_Result' }),
)

export type ResponseCategoryListResult = v.InferOutput<typeof ResponseCategoryListResultSchema>

export const ModelResponseCategoryListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCategoryListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Category_List' }),
)

export type ModelResponseCategoryList = v.InferOutput<typeof ModelResponseCategoryListSchema>

export const ResponseCustomerAttributeListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      items: v.array(CustomerAttributeSchema),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Customer_Attribute_List_Result' }),
)

export type ResponseCustomerAttributeListResult = v.InferOutput<
  typeof ResponseCustomerAttributeListResultSchema
>

export const ModelResponseCustomerAttributeListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCustomerAttributeListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Customer_Attribute_List' }),
)

export type ModelResponseCustomerAttributeList = v.InferOutput<
  typeof ModelResponseCustomerAttributeListSchema
>

export const ResponseCustomerGroupListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      group: v.array(CustomerGroupSchema),
      group_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Customer_Group_List_Result' }),
)

export type ResponseCustomerGroupListResult = v.InferOutput<
  typeof ResponseCustomerGroupListResultSchema
>

export const ModelResponseCustomerGroupListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCustomerGroupListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Customer_Group_List' }),
)

export type ModelResponseCustomerGroupList = v.InferOutput<
  typeof ModelResponseCustomerGroupListSchema
>

export const ResponseCustomerListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      customer: v.array(CustomerSchema),
      customers_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Customer_List_Result' }),
)

export type ResponseCustomerListResult = v.InferOutput<typeof ResponseCustomerListResultSchema>

export const ModelResponseCustomerListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseCustomerListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Customer_List' }),
)

export type ModelResponseCustomerList = v.InferOutput<typeof ModelResponseCustomerListSchema>

export const OrderItemOptionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_Item_Option' }),
)

export type OrderItemOption = v.InferOutput<typeof OrderItemOptionSchema>

export const OrderItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_Item' }),
)

export type OrderItem = v.InferOutput<typeof OrderItemSchema>

export const OrderTotalsSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      discount: v.number(),
      shipping: v.number(),
      subtotal: v.number(),
      tax: v.number(),
      total: v.number(),
    }),
  ),
  v.metadata({ ref: 'Order_Totals' }),
)

export type OrderTotals = v.InferOutput<typeof OrderTotalsSchema>

export const OrderAbandonedSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OrderAbandoned' }),
)

export type OrderAbandoned = v.InferOutput<typeof OrderAbandonedSchema>

export const ResponseOrderAbandonedListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      order: v.array(OrderAbandonedSchema),
    }),
  ),
  v.metadata({ ref: 'Response_Order_Abandoned_List_Result' }),
)

export type ResponseOrderAbandonedListResult = v.InferOutput<
  typeof ResponseOrderAbandonedListResultSchema
>

export const ModelResponseOrderAbandonedListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseOrderAbandonedListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Order_Abandoned_List' }),
)

export type ModelResponseOrderAbandonedList = v.InferOutput<
  typeof ModelResponseOrderAbandonedListSchema
>

export const OrderTotalsNewDiscountSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      code: v.string(),
      custom_fields: v.object({}),
      type: v.string(),
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'Order_Totals_NewDiscount' }),
)

export type OrderTotalsNewDiscount = v.InferOutput<typeof OrderTotalsNewDiscountSchema>

export const OrderPaymentMethodSchema = v.pipe(
  v.partial(
    v.object({ additional_fields: v.object({}), custom_fields: v.object({}), name: v.string() }),
  ),
  v.metadata({ ref: 'Order_PaymentMethod' }),
)

export type OrderPaymentMethod = v.InferOutput<typeof OrderPaymentMethodSchema>

export const OrderStatusRefundItemSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      order_product_id: v.string(),
      product_id: v.string(),
      qty: v.number(),
      refund: v.number(),
      variant_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Order_Status_Refund_Item' }),
)

export type OrderStatusRefundItem = v.InferOutput<typeof OrderStatusRefundItemSchema>

export const OrderRefundSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_Refund' }),
)

export type OrderRefund = v.InferOutput<typeof OrderRefundSchema>

export const OrderStatusHistoryItemSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      comment: v.string(),
      custom_fields: v.object({}),
      id: v.string(),
      modified_time: A2CDateTimeSchema,
      name: v.string(),
      notify: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Order_Status_HistoryItem' }),
)

export type OrderStatusHistoryItem = v.InferOutput<typeof OrderStatusHistoryItemSchema>

export const OrderStatusRefundSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_Status_Refund' }),
)

export type OrderStatusRefund = v.InferOutput<typeof OrderStatusRefundSchema>

export const OrderStatusSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      history: v.array(OrderStatusHistoryItemSchema),
      id: v.string(),
      name: v.string(),
      refund_info: OrderStatusRefundSchema,
    }),
  ),
  v.metadata({ ref: 'Order_Status' }),
)

export type OrderStatus = v.InferOutput<typeof OrderStatusSchema>

export const OrderTotalSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_Total' }),
)

export type OrderTotal = v.InferOutput<typeof OrderTotalSchema>

export const OrderSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order' }),
)

export type Order = v.InferOutput<typeof OrderSchema>

export const ResponseOrderListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      order: v.array(OrderSchema),
      orders_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Order_List_Result' }),
)

export type ResponseOrderListResult = v.InferOutput<typeof ResponseOrderListResultSchema>

export const ModelResponseOrderListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseOrderListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Order_List' }),
)

export type ModelResponseOrderList = v.InferOutput<typeof ModelResponseOrderListSchema>

export const OrderPreestimateShippingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_PreestimateShipping' }),
)

export type OrderPreestimateShipping = v.InferOutput<typeof OrderPreestimateShippingSchema>

export const ResponseOrderPreestimateShippingListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      preestimate_shippings: v.array(OrderPreestimateShippingSchema),
      preestimate_shippings_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Order_PreestimateShipping_List_Result' }),
)

export type ResponseOrderPreestimateShippingListResult = v.InferOutput<
  typeof ResponseOrderPreestimateShippingListResultSchema
>

export const ModelResponseOrderPreestimateShippingListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseOrderPreestimateShippingListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Order_PreestimateShipping_List' }),
)

export type ModelResponseOrderPreestimateShippingList = v.InferOutput<
  typeof ModelResponseOrderPreestimateShippingListSchema
>

export const ShipmentItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Shipment_Item' }),
)

export type ShipmentItem = v.InferOutput<typeof ShipmentItemSchema>

export const ShipmentTrackingNumberSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      carrier_id: v.string(),
      custom_fields: v.object({}),
      tracking_number: v.string(),
    }),
  ),
  v.metadata({ ref: 'Shipment_TrackingNumber' }),
)

export type ShipmentTrackingNumber = v.InferOutput<typeof ShipmentTrackingNumberSchema>

export const ShipmentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Shipment' }),
)

export type Shipment = v.InferOutput<typeof ShipmentSchema>

export const ResponseOrderShipmentListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      shipment: v.array(ShipmentSchema),
      shipment_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Order_Shipment_List_Result' }),
)

export type ResponseOrderShipmentListResult = v.InferOutput<
  typeof ResponseOrderShipmentListResultSchema
>

export const ModelResponseOrderShipmentListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseOrderShipmentListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Order_Shipment_List' }),
)

export type ModelResponseOrderShipmentList = v.InferOutput<
  typeof ModelResponseOrderShipmentListSchema
>

export const OrderTransactionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Order_Transaction' }),
)

export type OrderTransaction = v.InferOutput<typeof OrderTransactionSchema>

export const ResponseOrderTransactionListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      transactions: v.array(OrderTransactionSchema),
      transactions_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Order_Transaction_List_Result' }),
)

export type ResponseOrderTransactionListResult = v.InferOutput<
  typeof ResponseOrderTransactionListResultSchema
>

export const ModelResponseOrderTransactionListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseOrderTransactionListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Order_Transaction_List' }),
)

export type ModelResponseOrderTransactionList = v.InferOutput<
  typeof ModelResponseOrderTransactionListSchema
>

export const ProductAttributeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product_Attribute' }),
)

export type ProductAttribute = v.InferOutput<typeof ProductAttributeSchema>

export const ResponseProductAttributeListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      attribute: v.array(ProductAttributeSchema),
      custom_fields: v.object({}),
    }),
  ),
  v.metadata({ ref: 'Response_Product_Attribute_List_Result' }),
)

export type ResponseProductAttributeListResult = v.InferOutput<
  typeof ResponseProductAttributeListResultSchema
>

export const ModelResponseProductAttributeListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseProductAttributeListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Product_Attribute_List' }),
)

export type ModelResponseProductAttributeList = v.InferOutput<
  typeof ModelResponseProductAttributeListSchema
>

export const ResponseProductChildItemListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      children: v.array(ChildSchema),
      custom_fields: v.object({}),
      total_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Product_ChildItem_List_Result' }),
)

export type ResponseProductChildItemListResult = v.InferOutput<
  typeof ResponseProductChildItemListResultSchema
>

export const ModelResponseProductChildItemListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseProductChildItemListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Product_ChildItem_List' }),
)

export type ModelResponseProductChildItemList = v.InferOutput<
  typeof ModelResponseProductChildItemListSchema
>

export const ProductGroupItemSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      child_item_id: v.string(),
      custom_fields: v.object({}),
      default_qty_in_pack: v.string(),
      is_qty_in_pack_fixed: v.boolean(),
      product_id: v.string(),
    }),
  ),
  v.metadata({ ref: 'Product_GroupItem' }),
)

export type ProductGroupItem = v.InferOutput<typeof ProductGroupItemSchema>

export const ProductGroupPriceSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product_GroupPrice' }),
)

export type ProductGroupPrice = v.InferOutput<typeof ProductGroupPriceSchema>

export const ProductOptionItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product_Option_Item' }),
)

export type ProductOptionItem = v.InferOutput<typeof ProductOptionItemSchema>

export const ProductOptionSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product_Option' }),
)

export type ProductOption = v.InferOutput<typeof ProductOptionSchema>

export const SpecialPriceSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      avail: v.boolean(),
      created_at: A2CDateTimeSchema,
      custom_fields: v.object({}),
      expired_at: A2CDateTimeSchema,
      modified_at: A2CDateTimeSchema,
      value: v.number(),
    }),
  ),
  v.metadata({ ref: 'SpecialPrice' }),
)

export type SpecialPrice = v.InferOutput<typeof SpecialPriceSchema>

export const ProductTierPriceSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      price: v.number(),
      qty: v.number(),
    }),
  ),
  v.metadata({ ref: 'Product_TierPrice' }),
)

export type ProductTierPrice = v.InferOutput<typeof ProductTierPriceSchema>

export const ProductSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ResponseProductListResultSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      product: v.array(ProductSchema),
      products_count: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Response_Product_List_Result' }),
)

export type ResponseProductListResult = v.InferOutput<typeof ResponseProductListResultSchema>

export const ModelResponseProductListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      pagination: PaginationSchema,
      result: ResponseProductListResultSchema,
      return_code: v.pipe(v.number(), v.integer()),
      return_message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Model_Response_Product_List' }),
)

export type ModelResponseProductList = v.InferOutput<typeof ModelResponseProductListSchema>

export const OrderAddSchema = v.pipe(
  v.object({
    admin_comment: v.optional(v.pipe(v.string(), v.description("Specifies admin's order comment"))),
    admin_private_comment: v.optional(
      v.pipe(v.string(), v.description("Specifies private admin's order comment")),
    ),
    bill_address_1: v.pipe(v.string(), v.description('Specifies first billing address')),
    bill_address_2: v.optional(
      v.pipe(v.string(), v.description('Specifies second billing address')),
    ),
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
    customer_birthday: v.optional(
      v.pipe(v.string(), v.description('Specifies customer’s birthday')),
    ),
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
    date_finished: v.optional(
      v.pipe(v.string(), v.description("Specifies order's  finished date")),
    ),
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
        order_item_id: v.pipe(
          v.string(),
          v.description('Defines orders specified by order item id'),
        ),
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
      v.pipe(
        v.string(),
        v.description('Specifies second address line of a shipping street address'),
      ),
    ),
    shipp_city: v.optional(v.pipe(v.string(), v.description('Specifies shipping city'))),
    shipp_company: v.optional(v.pipe(v.string(), v.description('Specifies shipping company'))),
    shipp_country: v.optional(v.pipe(v.string(), v.description('Specifies shipping country code'))),
    shipp_fax: v.optional(v.pipe(v.string(), v.description('Specifies shipping fax'))),
    shipp_first_name: v.optional(
      v.pipe(v.string(), v.description('Specifies shipping first name')),
    ),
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
  }),
  v.metadata({ ref: 'OrderAdd' }),
)

export type OrderAdd = v.InferOutput<typeof OrderAddSchema>

export const OrderPreestimateShippingListSchema = v.pipe(
  v.object({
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
        order_item_id: v.pipe(
          v.string(),
          v.description('Defines orders specified by order item id'),
        ),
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
      v.description(
        'Set this parameter in order to choose which entity fields you want to retrieve',
      ),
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
  }),
  v.metadata({ ref: 'OrderPreestimateShippingList' }),
)

export type OrderPreestimateShippingList = v.InferOutput<typeof OrderPreestimateShippingListSchema>

export const OrderRefundAddSchema = v.pipe(
  v.object({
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
    shipping_price: v.optional(
      v.pipe(v.number(), v.description('Defines refund shipping amount.')),
    ),
    total_price: v.optional(v.pipe(v.number(), v.description('Defines order refund amount.'))),
  }),
  v.metadata({ ref: 'OrderRefundAdd' }),
)

export type OrderRefundAdd = v.InferOutput<typeof OrderRefundAddSchema>

export const OrderShipmentAddSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OrderShipmentAdd' }),
)

export type OrderShipmentAdd = v.InferOutput<typeof OrderShipmentAddSchema>

export const OrderShipmentTrackingAddSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'OrderShipmentTrackingAdd' }),
)

export type OrderShipmentTrackingAdd = v.InferOutput<typeof OrderShipmentTrackingAddSchema>

export const OrderShipmentUpdateSchema = v.pipe(
  v.object({
    is_shipped: v.pipe(v.optional(v.boolean(), true), v.description("Defines shipment's status")),
    order_id: v.optional(
      v.pipe(v.string(), v.description('Defines the order that will be updated')),
    ),
    replace: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Allows rewrite tracking numbers'),
    ),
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
  }),
  v.metadata({ ref: 'OrderShipmentUpdate' }),
)

export type OrderShipmentUpdate = v.InferOutput<typeof OrderShipmentUpdateSchema>

export const PluginSchema = v.pipe(
  v.partial(
    v.object({
      active: v.boolean(),
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      name: v.string(),
    }),
  ),
  v.metadata({ ref: 'Plugin' }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginListSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      all_plugins: v.pipe(v.number(), v.integer()),
      custom_fields: v.object({}),
      plugins: v.array(PluginSchema),
    }),
  ),
  v.metadata({ ref: 'PluginList' }),
)

export type PluginList = v.InferOutput<typeof PluginListSchema>

export const ProductAddSchema = v.pipe(
  v.object({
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
        v.description(
          'A barcode is a unique code composed of numbers used as a product identifier.',
        ),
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
      v.pipe(
        v.string(),
        v.description('The human-readable label for the condition (e.g., "New").'),
      ),
    ),
    cost_price: v.optional(v.pipe(v.number(), v.description("Defines new product's cost price"))),
    country_of_origin: v.optional(
      v.pipe(v.string(), v.description('The country where the inventory item was made')),
    ),
    created_at: v.optional(
      v.pipe(v.string(), v.description('Defines the date of entity creation')),
    ),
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
    product_class: v.optional(
      v.pipe(v.string(), v.description('A categorization for the product')),
    ),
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
    search_keywords: v.optional(
      v.pipe(v.string(), v.description('Defines unique search keywords')),
    ),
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
      v.description(
        'The numeric ID of the shipping template associated with the products in Etsy.',
      ),
    ),
    short_description: v.optional(v.pipe(v.string(), v.description('Defines short description'))),
    sku: v.optional(
      v.pipe(v.string(), v.description("Defines product's sku that has to be added")),
    ),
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
  }),
  v.metadata({ ref: 'ProductAdd' }),
)

export type ProductAdd = v.InferOutput<typeof ProductAddSchema>

export const ProductImageAddSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ProductImageAdd' }),
)

export type ProductImageAdd = v.InferOutput<typeof ProductImageAddSchema>

export const ProductPriceAddSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProductPriceAdd' }),
)

export type ProductPriceAdd = v.InferOutput<typeof ProductPriceAddSchema>

export const ProductPriceUpdateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProductPriceUpdate' }),
)

export type ProductPriceUpdate = v.InferOutput<typeof ProductPriceUpdateSchema>

export const ProductTaxAddSchema = v.pipe(
  v.object({
    name: v.pipe(v.string(), v.description('Defines tax class name where tax has to be added')),
    product_id: v.optional(
      v.pipe(v.string(), v.description('Defines products specified by product id')),
    ),
    tax_rates: v.pipe(
      v.array(v.partial(v.object({ name: v.string(), type: v.string(), value: v.number() }))),
      v.description('Defines tax rates of specified tax classes'),
    ),
  }),
  v.metadata({ ref: 'ProductTaxAdd' }),
)

export type ProductTaxAdd = v.InferOutput<typeof ProductTaxAddSchema>

export const ProductVariantAddSchema = v.pipe(
  v.object({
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
        v.description(
          'A barcode is a unique code composed of numbers used as a product identifier.',
        ),
      ),
    ),
    clear_cache: v.pipe(v.optional(v.boolean(), true), v.description('Is cache clear required')),
    cost_price: v.optional(v.pipe(v.number(), v.description("Defines new product's cost price"))),
    country_of_origin: v.optional(
      v.pipe(v.string(), v.description('The country where the inventory item was made')),
    ),
    created_at: v.optional(
      v.pipe(v.string(), v.description('Defines the date of entity creation')),
    ),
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
    sku: v.optional(
      v.pipe(v.string(), v.description("Defines variant's sku that has to be added")),
    ),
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
  }),
  v.metadata({ ref: 'ProductVariantAdd' }),
)

export type ProductVariantAdd = v.InferOutput<typeof ProductVariantAddSchema>

export const ProductVariantImageAddSchema = v.pipe(
  v.object({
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
      v.pipe(
        v.string(),
        v.description('Defines product id where the variant image has to be added'),
      ),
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
  }),
  v.metadata({ ref: 'ProductVariantImageAdd' }),
)

export type ProductVariantImageAdd = v.InferOutput<typeof ProductVariantImageAddSchema>

export const ProductVariantPriceAddSchema = v.pipe(
  v.partial(
    v.object({
      group_prices: v.pipe(
        v.array(v.partial(v.object({ group_id: v.string(), price: v.number() }))),
        v.description("Defines variants's group prices"),
      ),
      id: v.pipe(
        v.string(),
        v.description('Defines the variant to which the price has to be added'),
      ),
    }),
  ),
  v.metadata({ ref: 'ProductVariantPriceAdd' }),
)

export type ProductVariantPriceAdd = v.InferOutput<typeof ProductVariantPriceAddSchema>

export const ProductVariantPriceUpdateSchema = v.pipe(
  v.partial(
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
      id: v.pipe(
        v.string(),
        v.description('Defines the variant where the price has to be updated'),
      ),
    }),
  ),
  v.metadata({ ref: 'ProductVariantPriceUpdate' }),
)

export type ProductVariantPriceUpdate = v.InferOutput<typeof ProductVariantPriceUpdateSchema>

export const ProductReviewRatingSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      id: v.string(),
      name: v.string(),
      value: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'Product_Review_Rating' }),
)

export type ProductReviewRating = v.InferOutput<typeof ProductReviewRatingSchema>

export const ProductReviewSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product_Review' }),
)

export type ProductReview = v.InferOutput<typeof ProductReviewSchema>

export const StoreAttributeGroupSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      assigned_attribute_ids: v.array(v.string()),
      attribute_set_id: v.string(),
      custom_fields: v.object({}),
      id: v.string(),
      name: v.string(),
      position: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'StoreAttribute_Group' }),
)

export type StoreAttributeGroup = v.InferOutput<typeof StoreAttributeGroupSchema>

export const SubscriberSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Subscriber' }),
)

export type Subscriber = v.InferOutput<typeof SubscriberSchema>

export const TaxClassZipCodesRangeSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      from: v.string(),
      to: v.string(),
    }),
  ),
  v.metadata({ ref: 'TaxClass_ZipCodes_Range' }),
)

export type TaxClassZipCodesRange = v.InferOutput<typeof TaxClassZipCodesRangeSchema>

export const TaxClassZipCodesSchema = v.pipe(
  v.partial(
    v.object({
      additional_fields: v.object({}),
      custom_fields: v.object({}),
      fields: v.array(TaxClassZipCodesRangeSchema),
      is_range: v.boolean(),
      range: v.array(v.string()),
    }),
  ),
  v.metadata({ ref: 'TaxClass_ZipCodes' }),
)

export type TaxClassZipCodes = v.InferOutput<typeof TaxClassZipCodesSchema>

export const TaxClassStatesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxClass_States' }),
)

export type TaxClassStates = v.InferOutput<typeof TaxClassStatesSchema>

export const TaxClassCountriesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxClass_Countries' }),
)

export type TaxClassCountries = v.InferOutput<typeof TaxClassCountriesSchema>

export const TaxClassRateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxClass_Rate' }),
)

export type TaxClassRate = v.InferOutput<typeof TaxClassRateSchema>

export const TaxClassSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TaxClass' }),
)

export type TaxClass = v.InferOutput<typeof TaxClassSchema>

export const WebhookSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }
