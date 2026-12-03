import { Type, type Static } from 'typebox'

export const A2CDateTimeSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    format: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'A2CDateTime' },
)

export type A2CDateTime = Static<typeof A2CDateTimeSchema>

export const AccountCartAddSchema = Type.Object(
  {
    '3dcart_access_token': Type.Optional(Type.String({ description: '3DCart Token' })),
    '3dcart_private_key': Type.Optional(Type.String({ description: '3DCart Private Key' })),
    '3dcartapi_api_key': Type.Optional(Type.String({ description: '3DCart API Key' })),
    amazon_access_key_id: Type.Optional(Type.String({ description: 'Amazon Secret Key Id' })),
    amazon_access_token: Type.Optional(
      Type.String({
        description:
          'MWS Auth Token. Access token authorizing the app to access resources on behalf of a user',
      }),
    ),
    amazon_marketplaces_ids: Type.Optional(
      Type.String({ description: 'Amazon Marketplace IDs comma separated string' }),
    ),
    amazon_secret_key: Type.Optional(Type.String({ description: 'Amazon Secret Key' })),
    amazon_seller_id: Type.Optional(
      Type.String({ description: 'Amazon Seller ID (Merchant token)' }),
    ),
    amazon_sp_api_environment: Type.Optional(
      Type.String({ description: 'Amazon SP API environment', default: 'production' }),
    ),
    amazon_sp_aws_region: Type.Union(
      [Type.Literal('eu-west-1'), Type.Literal('us-east-1'), Type.Literal('us-west-2')],
      { description: 'Amazon AWS Region' },
    ),
    amazon_sp_aws_role_arn: Type.String({ description: 'Amazon AWS Role ARN' }),
    amazon_sp_aws_user_key_id: Type.String({ description: 'Amazon AWS user access key ID' }),
    amazon_sp_aws_user_secret: Type.String({ description: 'Amazon AWS user secret access key' }),
    amazon_sp_client_id: Type.String({ description: 'Amazon SP API app client id' }),
    amazon_sp_client_secret: Type.String({ description: 'Amazon SP API app client secret' }),
    amazon_sp_refresh_token: Type.String({ description: 'Amazon SP API OAuth refresh token' }),
    aspdotnetstorefront_api_pass: Type.Optional(
      Type.String({ description: 'AspDotNetStorefront API Password' }),
    ),
    aspdotnetstorefront_api_user: Type.Optional(
      Type.String({ description: "It's a AspDotNetStorefront account for which API is available" }),
    ),
    bigcommerceapi_access_token: Type.Optional(
      Type.String({
        description: 'Access token authorizing the app to access resources on behalf of a user',
      }),
    ),
    bigcommerceapi_admin_account: Type.Optional(
      Type.String({ description: "It's a BigCommerce account for which API is enabled" }),
    ),
    bigcommerceapi_api_key: Type.Optional(Type.String({ description: 'Bigcommerce API Key' })),
    bigcommerceapi_api_path: Type.Optional(Type.String({ description: 'BigCommerce API URL' })),
    bigcommerceapi_client_id: Type.Optional(
      Type.String({ description: 'Client ID of the requesting app' }),
    ),
    bigcommerceapi_context: Type.Optional(
      Type.String({ description: 'API Path section unique to the store' }),
    ),
    bridge_url: Type.Optional(
      Type.String({
        description:
          'This parameter allows to set up store with custom bridge url (also you must use store_root parameter if a bridge folder is not in the root folder of the store)',
      }),
    ),
    cart_id: Type.Union(
      [
        Type.Literal('3DCart'),
        Type.Literal('3DCartApi'),
        Type.Literal('AceShop'),
        Type.Literal('AmazonSP'),
        Type.Literal('Amazon'),
        Type.Literal('AspDotNetStorefront'),
        Type.Literal('BigcommerceApi'),
        Type.Literal('Creloaded'),
        Type.Literal('CommerceHQ'),
        Type.Literal('Cscart'),
        Type.Literal('Cubecart'),
        Type.Literal('Demandware'),
        Type.Literal('EBay'),
        Type.Literal('Ecwid'),
        Type.Literal('Etsy'),
        Type.Literal('EtsyAPIv3'),
        Type.Literal('Gambio'),
        Type.Literal('Interspire'),
        Type.Literal('JooCart'),
        Type.Literal('Magento1212'),
        Type.Literal('Magento2Api'),
        Type.Literal('MijoShop'),
        Type.Literal('Neto'),
        Type.Literal('Opencart14'),
        Type.Literal('LightSpeed'),
        Type.Literal('Oscmax2'),
        Type.Literal('Oscommerce22ms2'),
        Type.Literal('Oxid'),
        Type.Literal('Pinnacle'),
        Type.Literal('Prestashop'),
        Type.Literal('PrestashopApi'),
        Type.Literal('SSPremium'),
        Type.Literal('Shopify'),
        Type.Literal('Squarespace'),
        Type.Literal('Shopware'),
        Type.Literal('ShopwareApi'),
        Type.Literal('Tomatocart'),
        Type.Literal('Ubercart'),
        Type.Literal('Virtuemart'),
        Type.Literal('Volusion'),
        Type.Literal('WPecommerce'),
        Type.Literal('Walmart'),
        Type.Literal('WebAsyst'),
        Type.Literal('Woocommerce'),
        Type.Literal('WoocommerceApi'),
        Type.Literal('Wix'),
        Type.Literal('Xcart'),
        Type.Literal('Xtcommerce'),
        Type.Literal('XtcommerceVeyton'),
        Type.Literal('Zencart137'),
        Type.Literal('Hybris'),
        Type.Literal('MercadoLibre'),
        Type.Literal('Zid'),
      ],
      { description: 'Store’s identifier which you can get from cart_list method' },
    ),
    commercehq_api_key: Type.Optional(Type.String({ description: 'CommerceHQ api key' })),
    commercehq_api_password: Type.Optional(Type.String({ description: 'CommerceHQ api password' })),
    db_tables_prefix: Type.Optional(Type.String({ description: 'DB tables prefix' })),
    demandware_api_password: Type.Optional(Type.String({ description: 'Demandware api password' })),
    demandware_client_id: Type.Optional(Type.String({ description: 'Demandware client id' })),
    demandware_user_name: Type.Optional(Type.String({ description: 'Demandware user name' })),
    demandware_user_password: Type.Optional(
      Type.String({ description: 'Demandware user password' }),
    ),
    ebay_access_token: Type.Optional(
      Type.String({ description: 'Used to authenticate API requests.' }),
    ),
    ebay_client_id: Type.Optional(Type.String({ description: 'Application ID (AppID).' })),
    ebay_client_secret: Type.Optional(
      Type.String({ description: 'Shared Secret from eBay application' }),
    ),
    ebay_environment: Type.Optional(
      Type.String({ description: 'eBay environment', default: 'production' }),
    ),
    ebay_refresh_token: Type.Optional(
      Type.String({ description: 'Used to renew the access token.' }),
    ),
    ebay_runame: Type.Optional(
      Type.String({ description: 'The RuName value that eBay assigns to your application.' }),
    ),
    ebay_site_id: Type.Optional(Type.Integer({ description: 'eBay global ID', default: 0 })),
    ecwid_acess_token: Type.Optional(
      Type.String({
        description: 'Access token authorizing the app to access resources on behalf of a user',
      }),
    ),
    ecwid_store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    etsy_access_token: Type.Optional(
      Type.String({
        description: 'Access token authorizing the app to access resources on behalf of a user',
      }),
    ),
    etsy_client_id: Type.String({ description: 'Etsy Client Id' }),
    etsy_keystring: Type.Optional(Type.String({ description: 'Etsy keystring' })),
    etsy_refresh_token: Type.String({ description: 'Etsy Refresh token' }),
    etsy_shared_secret: Type.Optional(Type.String({ description: 'Etsy shared secret' })),
    etsy_token_secret: Type.Optional(
      Type.String({
        description: 'Secret token authorizing the app to access resources on behalf of a user',
      }),
    ),
    ftp_host: Type.Optional(Type.String({ description: 'FTP connection host' })),
    ftp_password: Type.Optional(Type.String({ description: 'FTP Password' })),
    ftp_port: Type.Optional(Type.Integer({ description: 'FTP Port' })),
    ftp_store_dir: Type.Optional(Type.String({ description: 'FTP Store dir' })),
    ftp_user: Type.Optional(Type.String({ description: 'FTP User' })),
    hybris_client_id: Type.Optional(
      Type.String({ description: 'Omni Commerce Connector Client ID' }),
    ),
    hybris_client_secret: Type.Optional(
      Type.String({ description: 'Omni Commerce Connector Client Secret' }),
    ),
    hybris_password: Type.Optional(Type.String({ description: 'User password' })),
    hybris_username: Type.Optional(Type.String({ description: 'User Name' })),
    hybris_websites: Type.Optional(
      Type.Array(
        Type.Object({
          storeIds: Type.Array(Type.String(), { minItems: 1 }),
          uid: Type.String(),
          url: Type.String(),
        }),
        { minItems: 1, description: 'Websites to stores mapping data' },
      ),
    ),
    lightspeed_api_key: Type.Optional(Type.String({ description: 'LightSpeed api key' })),
    lightspeed_api_secret: Type.Optional(Type.String({ description: 'LightSpeed api secret' })),
    magento_access_token: Type.Optional(Type.String({ description: 'Magento Access Token' })),
    magento_consumer_key: Type.Optional(Type.String({ description: 'Magento Consumer Key' })),
    magento_consumer_secret: Type.Optional(Type.String({ description: 'Magento Consumer Secret' })),
    magento_token_secret: Type.Optional(Type.String({ description: 'Magento Token Secret' })),
    mercado_libre_app_id: Type.Optional(Type.String({ description: 'Mercado Libre App ID' })),
    mercado_libre_app_secret_key: Type.Optional(
      Type.String({ description: 'Mercado Libre App Secret Key' }),
    ),
    mercado_libre_refresh_token: Type.Optional(
      Type.String({ description: 'Mercado Libre Refresh Token' }),
    ),
    neto_api_key: Type.Optional(Type.String({ description: 'Neto API Key' })),
    neto_api_username: Type.Optional(Type.String({ description: 'Neto User Name' })),
    prestashop_webservice_key: Type.Optional(
      Type.String({ description: 'Prestashop webservice key' }),
    ),
    shopify_access_token: Type.Optional(
      Type.String({
        description: 'Access token authorizing the app to access resources on behalf of a user',
      }),
    ),
    shopify_api_key: Type.Optional(Type.String({ description: 'Shopify API Key' })),
    shopify_api_password: Type.Optional(Type.String({ description: 'Shopify API Password' })),
    shopify_shared_secret: Type.Optional(Type.String({ description: 'Shared secret' })),
    shopware_access_key: Type.Optional(Type.String({ description: 'Shopware access key' })),
    shopware_api_key: Type.Optional(Type.String({ description: 'Shopware api key' })),
    shopware_api_secret: Type.Optional(
      Type.String({ description: 'Shopware client secret access key' }),
    ),
    squarespace_api_key: Type.Optional(Type.String({ description: 'Squarespace API Key' })),
    store_key: Type.Optional(
      Type.String({ description: 'Set this parameter if bridge is already uploaded to store' }),
    ),
    store_root: Type.Optional(
      Type.String({
        description: 'Absolute path to the store root directory (used with "bridge_url" parameter)',
      }),
    ),
    store_url: Type.String({
      description: 'A web address of a store that you would like to connect to API2Cart',
    }),
    validate_version: Type.Optional(
      Type.Boolean({
        description: 'Specify if api2cart should validate cart version',
        default: false,
      }),
    ),
    verify: Type.Optional(
      Type.Boolean({ description: "Enables or disables cart's verification", default: true }),
    ),
    volusion_login: Type.Optional(
      Type.String({ description: "It's a Volusion account for which API is enabled" }),
    ),
    volusion_password: Type.Optional(Type.String({ description: 'Volusion API Password' })),
    walmart_channel_type: Type.Optional(
      Type.String({ description: 'Walmart WM_CONSUMER.CHANNEL.TYPE header' }),
    ),
    walmart_client_id: Type.Optional(Type.String({ description: 'Walmart client ID' })),
    walmart_client_secret: Type.Optional(Type.String({ description: 'Walmart client secret' })),
    walmart_environment: Type.Optional(
      Type.String({ description: 'Walmart environment', default: 'production' }),
    ),
    wc_consumer_key: Type.Optional(Type.String({ description: 'Woocommerce consumer key' })),
    wc_consumer_secret: Type.Optional(Type.String({ description: 'Woocommerce consumer secret' })),
    wix_app_id: Type.Optional(Type.String({ description: 'Wix App ID' })),
    wix_app_secret_key: Type.Optional(Type.String({ description: 'Wix App Secret Key' })),
    wix_refresh_token: Type.Optional(Type.String({ description: 'Wix refresh token' })),
    zid_access_token: Type.Optional(Type.String({ description: 'Zid Access Token' })),
    zid_authorization: Type.Optional(Type.String({ description: 'Zid Authorization' })),
    zid_client_id: Type.Optional(Type.Integer({ description: 'Zid Client ID' })),
    zid_client_secret: Type.Optional(Type.String({ description: 'Zid Client Secret' })),
    zid_refresh_token: Type.Optional(Type.String({ description: 'Zid refresh token' })),
  },
  { ref: 'AccountCartAdd' },
)

export type AccountCartAdd = Static<typeof AccountCartAddSchema>

export const BaseCustomerSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
  },
  { ref: 'BaseCustomer' },
)

export type BaseCustomer = Static<typeof BaseCustomerSchema>

export const BasketItemOptionSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    used_in_combination: Type.Optional(Type.Boolean()),
    value: Type.Optional(Type.String()),
    value_id: Type.Optional(Type.String()),
  },
  { ref: 'Basket_Item_Option' },
)

export type BasketItemOption = Static<typeof BasketItemOptionSchema>

export const BasketItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(BasketItemOptionSchema)),
    parent_id: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    product_id: Type.Optional(Type.String()),
    quantity: Type.Optional(Type.Number()),
    sku: Type.Optional(Type.String()),
    tax: Type.Optional(Type.Number()),
    variant_id: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Number()),
    weight_unit: Type.Optional(Type.String()),
  },
  { ref: 'Basket_Item' },
)

export type BasketItem = Static<typeof BasketItemSchema>

export const CurrencySchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    custom_fields: Type.Optional(Type.Object({})),
    default: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    iso3: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    rate: Type.Optional(Type.Number()),
    symbol_left: Type.Optional(Type.String()),
    symbol_right: Type.Optional(Type.String()),
  },
  { ref: 'Currency' },
)

export type Currency = Static<typeof CurrencySchema>

export const BasketSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    basket_products: Type.Optional(Type.Array(BasketItemSchema)),
    basket_url: Type.Optional(Type.String()),
    created_at: Type.Optional(A2CDateTimeSchema),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Object({})),
    customer: Type.Optional(BaseCustomerSchema),
    id: Type.Optional(Type.String()),
    modified_at: Type.Optional(A2CDateTimeSchema),
  },
  { ref: 'Basket' },
)

export type Basket = Static<typeof BasketSchema>

export const BasketLiveShippingServiceSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    callback: Type.Optional(Type.String()),
    callback_err_cnt: Type.Optional(Type.Integer()),
    custom_fields: Type.Optional(Type.Object({})),
    enabled_on_store: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Basket_LiveShippingService' },
)

export type BasketLiveShippingService = Static<typeof BasketLiveShippingServiceSchema>

export const ImageSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    alt: Type.Optional(Type.String()),
    avail: Type.Optional(Type.Boolean()),
    create_at: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    file_name: Type.Optional(Type.String()),
    http_path: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    'mime-type': Type.Optional(Type.String()),
    modified_at: Type.Optional(A2CDateTimeSchema),
    size: Type.Optional(Type.Integer()),
    sort_order: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Image' },
)

export type Image = Static<typeof ImageSchema>

export const BrandSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    additional_fields: Type.Optional(Type.Object({})),
    created_time: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    full_description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    images: Type.Optional(Type.Array(ImageSchema)),
    meta_description: Type.Optional(Type.String()),
    meta_keywords: Type.Optional(Type.String()),
    meta_title: Type.Optional(Type.String()),
    modified_time: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    short_description: Type.Optional(Type.String()),
    stores_ids: Type.Optional(Type.Array(Type.String())),
    url: Type.Optional(Type.String()),
  },
  { ref: 'Brand' },
)

export type Brand = Static<typeof BrandSchema>

export const OrderShippingMethodSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Order_ShippingMethod' },
)

export type OrderShippingMethod = Static<typeof OrderShippingMethodSchema>

export const CarrierSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    shipping_methods: Type.Optional(Type.Array(OrderShippingMethodSchema)),
  },
  { ref: 'Carrier' },
)

export type Carrier = Static<typeof CarrierSchema>

export const CartShippingZoneSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    country_iso2_codes: Type.Optional(Type.Array(Type.String())),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Cart_ShippingZone' },
)

export type CartShippingZone = Static<typeof CartShippingZoneSchema>

export const CartChannelSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    is_enabled: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    platform: Type.Optional(Type.String()),
  },
  { ref: 'Cart_Channel' },
)

export type CartChannel = Static<typeof CartChannelSchema>

export const LanguageSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    iso_code: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Language' },
)

export type Language = Static<typeof LanguageSchema>

export const InfoSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    city: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    email: Type.Optional(Type.String()),
    owner: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    state_code: Type.Optional(Type.String()),
    street_address: Type.Optional(Type.String()),
    street_address_line_2: Type.Optional(Type.String()),
    zip_code: Type.Optional(Type.String()),
  },
  { ref: 'Info' },
)

export type Info = Static<typeof InfoSchema>

export const CartStoreInfoSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    additional_fields: Type.Optional(Type.Object({})),
    carrier_info: Type.Optional(Type.Array(CarrierSchema)),
    channels: Type.Optional(Type.Array(CartChannelSchema)),
    country: Type.Optional(Type.String()),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Object({})),
    default_warehouse_id: Type.Optional(Type.String()),
    dimension_unit: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    multi_store_url: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    prices_include_tax: Type.Optional(Type.Boolean()),
    root_category_id: Type.Optional(Type.String()),
    store_currencies: Type.Optional(Type.Array(CurrencySchema)),
    store_id: Type.Optional(Type.String()),
    store_languages: Type.Optional(Type.Array(LanguageSchema)),
    store_owner_info: Type.Optional(InfoSchema),
    timezone: Type.Optional(Type.String()),
    weight_unit: Type.Optional(Type.String()),
  },
  { ref: 'Cart_StoreInfo' },
)

export type CartStoreInfo = Static<typeof CartStoreInfoSchema>

export const CountrySchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code2: Type.Optional(Type.String()),
    code3: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const StateSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
  },
  { ref: 'State' },
)

export type State = Static<typeof StateSchema>

export const CustomerAddressSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    address1: Type.Optional(Type.String()),
    address2: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    company: Type.Optional(Type.String()),
    country: Type.Optional(CountrySchema),
    custom_fields: Type.Optional(Type.Object({})),
    default: Type.Optional(Type.Boolean()),
    fax: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    phone: Type.Optional(Type.String()),
    postcode: Type.Optional(Type.String()),
    region: Type.Optional(Type.String()),
    state: Type.Optional(StateSchema),
    type: Type.Optional(Type.String()),
    website: Type.Optional(Type.String()),
  },
  { ref: 'Customer_Address' },
)

export type CustomerAddress = Static<typeof CustomerAddressSchema>

export const CartWarehouseSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    address: Type.Optional(CustomerAddressSchema),
    avail: Type.Optional(Type.Boolean()),
    carriers_ids: Type.Optional(Type.Array(Type.String())),
    custom_fields: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    stores_ids: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Cart_Warehouse' },
)

export type CartWarehouse = Static<typeof CartWarehouseSchema>

export const CartSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    db_prefix: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    shipping_zones: Type.Optional(Type.Array(CartShippingZoneSchema)),
    stores_info: Type.Optional(Type.Array(CartStoreInfoSchema)),
    url: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    warehouses: Type.Optional(Type.Array(CartWarehouseSchema)),
  },
  { ref: 'Cart' },
)

export type Cart = Static<typeof CartSchema>

export const CartConfigUpdateSchema = Type.Object(
  {
    custom_fields: Type.Optional(
      Type.Object(
        {},
        { description: 'This parameter sets the list of params to the shopping cart.' },
      ),
    ),
    db_tables_prefix: Type.Optional(
      Type.String({
        description:
          'This parameter is deprecated for this method. Please, use this parameter in method account.config.update',
      }),
    ),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
  },
  { ref: 'CartConfigUpdate' },
)

export type CartConfigUpdate = Static<typeof CartConfigUpdateSchema>

export const CartCouponAddSchema = Type.Object(
  {
    action_amount: Type.Number({ description: 'Defines the discount amount value.' }),
    action_apply_to: Type.Union(
      [Type.Literal('order_total'), Type.Literal('item_price'), Type.Literal('shipping')],
      { description: 'Defines where discount should be applied' },
    ),
    action_condition_entity: Type.Optional(
      Type.String({ description: 'Defines entity for action condition.' }),
    ),
    action_condition_key: Type.Optional(
      Type.String({ description: 'Defines entity attribute code for action condition.' }),
    ),
    action_condition_operator: Type.Optional(
      Type.String({ description: 'Defines condition operator.' }),
    ),
    action_condition_value: Type.Optional(
      Type.String({
        description: 'Defines condition attribute value/s. Can be comma separated string.',
      }),
    ),
    action_scope: Type.Union([Type.Literal('order'), Type.Literal('matching_items')], {
      description:
        'Specify how discount should be applied. If scope=matching_items, then discount will be applied to each of the items that match action conditions. Scope order means that discount will be applied once.',
    }),
    action_type: Type.Union([Type.Literal('percent'), Type.Literal('fixed')], {
      description: 'Coupon discount type',
    }),
    code: Type.String({ description: 'Coupon code' }),
    codes: Type.Optional(Type.Array(Type.String(), { description: 'Entity codes' })),
    date_end: Type.Optional(
      Type.String({ description: 'Defines when discount code will be expired.' }),
    ),
    date_start: Type.Optional(
      Type.String({ description: 'Defines when discount code will be available.', default: 'now' }),
    ),
    name: Type.Optional(Type.String({ description: 'Coupon name' })),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    usage_limit: Type.Optional(Type.Integer({ description: 'Usage limit for coupon.' })),
    usage_limit_per_customer: Type.Optional(
      Type.Integer({ description: 'Usage limit per customer.' }),
    ),
  },
  { ref: 'CartCouponAdd' },
)

export type CartCouponAdd = Static<typeof CartCouponAddSchema>

export const CartMetaDataSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    namespace: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Cart_MetaData' },
)

export type CartMetaData = Static<typeof CartMetaDataSchema>

export const CouponConditionSchema = Type.Cyclic(
  {
    CouponConditionSchema: Type.Object({
      additional_fields: Type.Optional(Type.Object({})),
      custom_fields: Type.Optional(Type.Object({})),
      entity: Type.Optional(Type.String()),
      id: Type.Optional(Type.String()),
      key: Type.Optional(Type.String()),
      logic_operator: Type.Optional(Type.String()),
      match_items: Type.Optional(Type.String()),
      operator: Type.Optional(Type.String()),
      'sub-conditions': Type.Optional(Type.Array(Type.Ref('CouponConditionSchema'))),
      value: Type.Optional(Type.String()),
    }),
  },
  'CouponConditionSchema',
  { ref: 'Coupon_Condition' },
)

export type CouponCondition = Static<typeof CouponConditionSchema>

export const CatalogPriceRuleActionSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    apply_to: Type.Optional(Type.String()),
    conditions: Type.Optional(Type.Array(CouponConditionSchema)),
    currency_code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    include_tax: Type.Optional(Type.Boolean()),
    quantity: Type.Optional(Type.Number()),
    scope: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'CatalogPriceRule_Action' },
)

export type CatalogPriceRuleAction = Static<typeof CatalogPriceRuleActionSchema>

export const CatalogPriceRuleSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(CatalogPriceRuleActionSchema)),
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    conditions: Type.Optional(Type.Array(CouponConditionSchema)),
    created_time: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    date_end: Type.Optional(A2CDateTimeSchema),
    date_start: Type.Optional(A2CDateTimeSchema),
    description: Type.Optional(Type.String()),
    gid: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    short_description: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    usage_count: Type.Optional(Type.Number()),
    uses_per_order_limit: Type.Optional(Type.Integer()),
  },
  { ref: 'CatalogPriceRule' },
)

export type CatalogPriceRule = Static<typeof CatalogPriceRuleSchema>

export const CategorySchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    images: Type.Optional(Type.Array(ImageSchema)),
    keywords: Type.Optional(Type.String()),
    meta_description: Type.Optional(Type.String()),
    meta_title: Type.Optional(Type.String()),
    modified_at: Type.Optional(A2CDateTimeSchema),
    name: Type.Optional(Type.String()),
    parent_id: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    seo_url: Type.Optional(Type.String()),
    short_description: Type.Optional(Type.String()),
    sort_order: Type.Optional(Type.Integer()),
    stores_ids: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Category' },
)

export type Category = Static<typeof CategorySchema>

export const ProductAdvancedPriceSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    custom_fields: Type.Optional(Type.Object({})),
    expire_time: Type.Optional(A2CDateTimeSchema),
    group_id: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    quantity_from: Type.Optional(Type.Number()),
    start_time: Type.Optional(A2CDateTimeSchema),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'Product_AdvancedPrice' },
)

export type ProductAdvancedPrice = Static<typeof ProductAdvancedPriceSchema>

export const ProductChildItemCombinationSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    option_id: Type.Optional(Type.String()),
    option_value_id: Type.Optional(Type.String()),
  },
  { ref: 'Product_ChildItem_Combination' },
)

export type ProductChildItemCombination = Static<typeof ProductChildItemCombinationSchema>

export const ProductInventorySchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    in_stock: Type.Optional(Type.Boolean()),
    priority: Type.Optional(Type.Integer()),
    quantity: Type.Optional(Type.Number()),
    warehouse_id: Type.Optional(Type.String()),
  },
  { ref: 'Product_Inventory' },
)

export type ProductInventory = Static<typeof ProductInventorySchema>

export const ChildSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    advanced_price: Type.Optional(Type.Array(ProductAdvancedPriceSchema)),
    allow_backorders: Type.Optional(Type.Boolean()),
    avail_for_sale: Type.Optional(Type.Boolean()),
    combination: Type.Optional(Type.Array(ProductChildItemCombinationSchema)),
    cost_price: Type.Optional(Type.Number()),
    created_time: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    default_price: Type.Optional(Type.Number()),
    default_qty_in_pack: Type.Optional(Type.Number()),
    dimensions_unit: Type.Optional(Type.String()),
    ean: Type.Optional(Type.String()),
    full_description: Type.Optional(Type.String()),
    gtin: Type.Optional(Type.String()),
    height: Type.Optional(Type.Number()),
    id: Type.Optional(Type.String()),
    images: Type.Optional(Type.Array(ImageSchema)),
    in_stock: Type.Optional(Type.Boolean()),
    inventory: Type.Optional(Type.Array(ProductInventorySchema)),
    inventory_level: Type.Optional(Type.Number()),
    is_qty_in_pack_fixed: Type.Optional(Type.Boolean()),
    isbn: Type.Optional(Type.String()),
    length: Type.Optional(Type.Number()),
    list_price: Type.Optional(Type.Number()),
    manage_stock: Type.Optional(Type.Boolean()),
    meta_description: Type.Optional(Type.String()),
    meta_keywords: Type.Optional(Type.String()),
    meta_title: Type.Optional(Type.String()),
    min_quantity: Type.Optional(Type.Number()),
    modified_time: Type.Optional(A2CDateTimeSchema),
    mpn: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    parent_id: Type.Optional(Type.String()),
    short_description: Type.Optional(Type.String()),
    sku: Type.Optional(Type.String()),
    sort_order: Type.Optional(Type.Integer()),
    tax_class_id: Type.Optional(Type.String()),
    upc: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Number()),
    weight_unit: Type.Optional(Type.String()),
    wholesale_price: Type.Optional(Type.Number()),
    width: Type.Optional(Type.Number()),
  },
  { ref: 'Child' },
)

export type Child = Static<typeof ChildSchema>

export const CouponActionSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    amount: Type.Optional(Type.Number()),
    apply_to: Type.Optional(Type.String()),
    conditions: Type.Optional(Type.Array(CouponConditionSchema)),
    currency_code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    discount_quantity_step: Type.Optional(Type.Integer()),
    discounted_quantity: Type.Optional(Type.Number()),
    include_tax: Type.Optional(Type.Boolean()),
    logic_operator: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'Coupon_Action' },
)

export type CouponAction = Static<typeof CouponActionSchema>

export const CouponCodeSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    used_times: Type.Optional(Type.Integer()),
  },
  { ref: 'Coupon_Code' },
)

export type CouponCode = Static<typeof CouponCodeSchema>

export const CouponHistorySchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    amount: Type.Optional(Type.Number()),
    custom_fields: Type.Optional(Type.Object({})),
    order_id: Type.Optional(Type.String()),
  },
  { ref: 'Coupon_History' },
)

export type CouponHistory = Static<typeof CouponHistorySchema>

export const CouponSchema = Type.Object(
  {
    actions: Type.Optional(Type.Array(CouponActionSchema)),
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    code: Type.Optional(Type.String()),
    codes: Type.Optional(Type.Array(CouponCodeSchema)),
    conditions: Type.Optional(Type.Array(CouponConditionSchema)),
    custom_fields: Type.Optional(Type.Object({})),
    date_end: Type.Optional(A2CDateTimeSchema),
    date_start: Type.Optional(A2CDateTimeSchema),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    logic_operator: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    priority: Type.Optional(Type.Integer()),
    usage_history: Type.Optional(Type.Array(CouponHistorySchema)),
    usage_limit: Type.Optional(Type.Integer()),
    usage_limit_per_customer: Type.Optional(Type.Integer()),
    used_times: Type.Optional(Type.Integer()),
  },
  { ref: 'Coupon' },
)

export type Coupon = Static<typeof CouponSchema>

export const CustomerGroupSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Customer_Group' },
)

export type CustomerGroup = Static<typeof CustomerGroupSchema>

export const CustomerSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    address_book: Type.Optional(Type.Array(CustomerAddressSchema)),
    birth_day: Type.Optional(A2CDateTimeSchema),
    company: Type.Optional(Type.String()),
    created_time: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    email: Type.Optional(Type.String()),
    fax: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    group: Type.Optional(Type.Array(CustomerGroupSchema)),
    id: Type.Optional(Type.String()),
    ip_address: Type.Optional(Type.String()),
    last_login: Type.Optional(A2CDateTimeSchema),
    last_name: Type.Optional(Type.String()),
    last_order_id: Type.Optional(Type.String()),
    login: Type.Optional(Type.String()),
    modified_time: Type.Optional(A2CDateTimeSchema),
    news_letter_subscription: Type.Optional(Type.Boolean()),
    orders_count: Type.Optional(Type.Integer()),
    phone: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    stores_ids: Type.Optional(Type.Array(Type.String())),
    website: Type.Optional(Type.String()),
  },
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const CustomerAddSchema = Type.Object(
  {
    address: Type.Optional(
      Type.Array(
        Type.Object({
          address_book_address1: Type.Optional(
            Type.String({ description: "Specifies customer's first address in the address book" }),
          ),
          address_book_address2: Type.Optional(
            Type.String({ description: "Specifies customer's second address in the address book" }),
          ),
          address_book_city: Type.Optional(
            Type.String({ description: "Specifies customer's city in the address book" }),
          ),
          address_book_company: Type.Optional(
            Type.String({ description: "Specifies customer's company name in the address book" }),
          ),
          address_book_country: Type.Optional(
            Type.String({ description: 'ISO code or name of country' }),
          ),
          address_book_default: Type.Optional(
            Type.Boolean({ description: 'Defines whether the address is used by default' }),
          ),
          address_book_fax: Type.Optional(
            Type.String({ description: "Specifies customer's fax in the address book" }),
          ),
          address_book_first_name: Type.Optional(
            Type.String({ description: "Specifies customer's first name in the address book" }),
          ),
          address_book_gender: Type.Optional(
            Type.String({ description: "Specifies customer's gender" }),
          ),
          address_book_last_name: Type.Optional(
            Type.String({ description: "Specifies customer's last name in the address book" }),
          ),
          address_book_phone: Type.Optional(
            Type.String({ description: "Specifies customer's phone number in the address book" }),
          ),
          address_book_postcode: Type.Optional(
            Type.String({ description: "Specifies customer's postcode" }),
          ),
          address_book_region: Type.Optional(
            Type.String({ description: "Specifies customer's region" }),
          ),
          address_book_state: Type.Optional(
            Type.String({ description: 'ISO code or name of state.' }),
          ),
          address_book_type: Type.Optional(
            Type.String({ description: "Specifies customer's address type" }),
          ),
          address_book_website: Type.Optional(
            Type.String({ description: "Specifies customer's website in the address book" }),
          ),
        }),
      ),
    ),
    birth_day: Type.Optional(Type.String({ description: "Defines customer's birthday" })),
    company: Type.Optional(Type.String({ description: "Defines customer's company" })),
    created_time: Type.Optional(Type.String({ description: "Entity's date creation" })),
    email: Type.String({ description: "Defines customer's email" }),
    fax: Type.Optional(Type.String({ description: "Defines customer's fax" })),
    first_name: Type.String({ description: "Defines customer's first name" }),
    gender: Type.Optional(Type.String({ description: "Defines customer's gender" })),
    group: Type.Optional(Type.String({ description: 'Defines the group where the customer' })),
    last_login: Type.Optional(Type.String({ description: "Defines customer's last login time" })),
    last_name: Type.String({ description: "Defines customer's last name" }),
    login: Type.Optional(Type.String({ description: "Specifies customer's login name" })),
    modified_time: Type.Optional(Type.String({ description: "Entity's date modification" })),
    news_letter_subscription: Type.Optional(
      Type.Boolean({
        description: 'Defines whether the newsletter subscription is available for the user',
        default: false,
      }),
    ),
    password: Type.Optional(Type.String({ description: "Defines customer's unique password" })),
    phone: Type.Optional(Type.String({ description: "Defines customer's phone number" })),
    status: Type.Optional(
      Type.String({ description: "Defines customer's status", default: 'enabled' }),
    ),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    website: Type.Optional(Type.String({ description: 'Link to customer website' })),
  },
  { ref: 'CustomerAdd' },
)

export type CustomerAdd = Static<typeof CustomerAddSchema>

export const CustomerAttributeValueSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Customer_Attribute_Value' },
)

export type CustomerAttributeValue = Static<typeof CustomerAttributeValueSchema>

export const CustomerAttributeSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    attribute_id: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    values: Type.Optional(Type.Array(CustomerAttributeValueSchema)),
  },
  { ref: 'Customer_Attribute' },
)

export type CustomerAttribute = Static<typeof CustomerAttributeSchema>

export const GiftCardSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    amount: Type.Optional(Type.Number()),
    avail_to: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    currency_code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    free_product_ids: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    initial_amount: Type.Optional(Type.Number()),
    issuer_email: Type.Optional(Type.String()),
    issuer_name: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    recipient_email: Type.Optional(Type.String()),
    recipient_name: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    usage_history: Type.Optional(Type.Array(CouponHistorySchema)),
  },
  { ref: 'GiftCard' },
)

export type GiftCard = Static<typeof GiftCardSchema>

export const PaginationSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    next: Type.Optional(Type.String()),
    previous: Type.Optional(Type.String()),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const StoreAttributeSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    default_values: Type.Optional(Type.Array(Type.String())),
    id: Type.Optional(Type.String()),
    lang_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
    required: Type.Optional(Type.Boolean()),
    store_id: Type.Optional(Type.String()),
    system: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
    values: Type.Optional(Type.Array(Type.String())),
    visible: Type.Optional(Type.Boolean()),
  },
  { ref: 'StoreAttribute' },
)

export type StoreAttribute = Static<typeof StoreAttributeSchema>

export const ResponseAttributeListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    attribute: Type.Optional(Type.Array(StoreAttributeSchema)),
    attributes_count: Type.Optional(Type.Integer()),
    custom_fields: Type.Optional(Type.Object({})),
  },
  { ref: 'Response_Attribute_List_Result' },
)

export type ResponseAttributeListResult = Static<typeof ResponseAttributeListResultSchema>

export const ModelResponseAttributeListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseAttributeListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Attribute_List' },
)

export type ModelResponseAttributeList = Static<typeof ModelResponseAttributeListSchema>

export const ResponseCartCatalogPriceRulesListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    catalog_price_rules: Type.Optional(Type.Array(CatalogPriceRuleSchema)),
    catalog_price_rules_count: Type.Optional(Type.Integer()),
    custom_fields: Type.Optional(Type.Object({})),
  },
  { ref: 'Response_Cart_CatalogPriceRules_List_Result' },
)

export type ResponseCartCatalogPriceRulesListResult = Static<
  typeof ResponseCartCatalogPriceRulesListResultSchema
>

export const ModelResponseCartCatalogPriceRulesListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCartCatalogPriceRulesListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Cart_Catalog_PriceRules_List' },
)

export type ModelResponseCartCatalogPriceRulesList = Static<
  typeof ModelResponseCartCatalogPriceRulesListSchema
>

export const ResponseCartCouponListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    coupon: Type.Optional(Type.Array(CouponSchema)),
    coupon_count: Type.Optional(Type.Integer()),
    custom_fields: Type.Optional(Type.Object({})),
  },
  { ref: 'Response_Cart_Coupon_List_Result' },
)

export type ResponseCartCouponListResult = Static<typeof ResponseCartCouponListResultSchema>

export const ModelResponseCartCouponListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCartCouponListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Cart_Coupon_List' },
)

export type ModelResponseCartCouponList = Static<typeof ModelResponseCartCouponListSchema>

export const ResponseCartGiftcardListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    gift_card: Type.Optional(Type.Array(GiftCardSchema)),
  },
  { ref: 'Response_Cart_Giftcard_List_Result' },
)

export type ResponseCartGiftcardListResult = Static<typeof ResponseCartGiftcardListResultSchema>

export const ModelResponseCartGiftCardListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCartGiftcardListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Cart_GiftCard_List' },
)

export type ModelResponseCartGiftCardList = Static<typeof ModelResponseCartGiftCardListSchema>

export const ResponseCartMetaDataListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    items: Type.Optional(Type.Array(CartMetaDataSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Cart_MetaData_List_Result' },
)

export type ResponseCartMetaDataListResult = Static<typeof ResponseCartMetaDataListResultSchema>

export const ModelResponseCartMetaDataListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCartMetaDataListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Cart_MetaData_List' },
)

export type ModelResponseCartMetaDataList = Static<typeof ModelResponseCartMetaDataListSchema>

export const ScriptSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    created_time: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    event: Type.Optional(Type.String()),
    html: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    load_method: Type.Optional(Type.String()),
    modified_time: Type.Optional(A2CDateTimeSchema),
    name: Type.Optional(Type.String()),
    scope: Type.Optional(Type.String()),
    src: Type.Optional(Type.String()),
  },
  { ref: 'Script' },
)

export type Script = Static<typeof ScriptSchema>

export const ResponseCartScriptListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    scripts: Type.Optional(Type.Array(ScriptSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Cart_Script_List_Result' },
)

export type ResponseCartScriptListResult = Static<typeof ResponseCartScriptListResultSchema>

export const ModelResponseCartScriptListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCartScriptListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Cart_Script_List' },
)

export type ModelResponseCartScriptList = Static<typeof ModelResponseCartScriptListSchema>

export const ResponseCategoryListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    categories_count: Type.Optional(Type.Integer()),
    category: Type.Optional(Type.Array(CategorySchema)),
    custom_fields: Type.Optional(Type.Object({})),
  },
  { ref: 'Response_Category_List_Result' },
)

export type ResponseCategoryListResult = Static<typeof ResponseCategoryListResultSchema>

export const ModelResponseCategoryListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCategoryListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Category_List' },
)

export type ModelResponseCategoryList = Static<typeof ModelResponseCategoryListSchema>

export const ResponseCustomerAttributeListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    items: Type.Optional(Type.Array(CustomerAttributeSchema)),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Customer_Attribute_List_Result' },
)

export type ResponseCustomerAttributeListResult = Static<
  typeof ResponseCustomerAttributeListResultSchema
>

export const ModelResponseCustomerAttributeListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCustomerAttributeListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Customer_Attribute_List' },
)

export type ModelResponseCustomerAttributeList = Static<
  typeof ModelResponseCustomerAttributeListSchema
>

export const ResponseCustomerGroupListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    group: Type.Optional(Type.Array(CustomerGroupSchema)),
    group_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Customer_Group_List_Result' },
)

export type ResponseCustomerGroupListResult = Static<typeof ResponseCustomerGroupListResultSchema>

export const ModelResponseCustomerGroupListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCustomerGroupListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Customer_Group_List' },
)

export type ModelResponseCustomerGroupList = Static<typeof ModelResponseCustomerGroupListSchema>

export const ResponseCustomerListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    customer: Type.Optional(Type.Array(CustomerSchema)),
    customers_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Customer_List_Result' },
)

export type ResponseCustomerListResult = Static<typeof ResponseCustomerListResultSchema>

export const ModelResponseCustomerListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseCustomerListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Customer_List' },
)

export type ModelResponseCustomerList = Static<typeof ModelResponseCustomerListSchema>

export const OrderItemOptionSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
    option_id: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    product_option_value_id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Number()),
  },
  { ref: 'Order_Item_Option' },
)

export type OrderItemOption = Static<typeof OrderItemOptionSchema>

export const OrderItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    barcode: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    discount_amount: Type.Optional(Type.Number()),
    model: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    options: Type.Optional(Type.Array(OrderItemOptionSchema)),
    order_product_id: Type.Optional(Type.String()),
    parent_order_product_id: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    price_inc_tax: Type.Optional(Type.Number()),
    product_id: Type.Optional(Type.String()),
    quantity: Type.Optional(Type.Number()),
    tax_percent: Type.Optional(Type.Number()),
    tax_value: Type.Optional(Type.Number()),
    tax_value_after_discount: Type.Optional(Type.Number()),
    total_price: Type.Optional(Type.Number()),
    variant_id: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Number()),
    weight_unit: Type.Optional(Type.String()),
  },
  { ref: 'Order_Item' },
)

export type OrderItem = Static<typeof OrderItemSchema>

export const OrderTotalsSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    discount: Type.Optional(Type.Number()),
    shipping: Type.Optional(Type.Number()),
    subtotal: Type.Optional(Type.Number()),
    tax: Type.Optional(Type.Number()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'Order_Totals' },
)

export type OrderTotals = Static<typeof OrderTotalsSchema>

export const OrderAbandonedSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    basket_id: Type.Optional(Type.String()),
    basket_url: Type.Optional(Type.String()),
    created_at: Type.Optional(A2CDateTimeSchema),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Object({})),
    customer: Type.Optional(BaseCustomerSchema),
    id: Type.Optional(Type.String()),
    modified_at: Type.Optional(A2CDateTimeSchema),
    order_products: Type.Optional(Type.Array(OrderItemSchema)),
    totals: Type.Optional(OrderTotalsSchema),
  },
  { ref: 'OrderAbandoned' },
)

export type OrderAbandoned = Static<typeof OrderAbandonedSchema>

export const ResponseOrderAbandonedListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    order: Type.Optional(Type.Array(OrderAbandonedSchema)),
  },
  { ref: 'Response_Order_Abandoned_List_Result' },
)

export type ResponseOrderAbandonedListResult = Static<typeof ResponseOrderAbandonedListResultSchema>

export const ModelResponseOrderAbandonedListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseOrderAbandonedListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Order_Abandoned_List' },
)

export type ModelResponseOrderAbandonedList = Static<typeof ModelResponseOrderAbandonedListSchema>

export const OrderTotalsNewDiscountSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    type: Type.Optional(Type.String()),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'Order_Totals_NewDiscount' },
)

export type OrderTotalsNewDiscount = Static<typeof OrderTotalsNewDiscountSchema>

export const OrderPaymentMethodSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Order_PaymentMethod' },
)

export type OrderPaymentMethod = Static<typeof OrderPaymentMethodSchema>

export const OrderStatusRefundItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    order_product_id: Type.Optional(Type.String()),
    product_id: Type.Optional(Type.String()),
    qty: Type.Optional(Type.Number()),
    refund: Type.Optional(Type.Number()),
    variant_id: Type.Optional(Type.String()),
  },
  { ref: 'Order_Status_Refund_Item' },
)

export type OrderStatusRefundItem = Static<typeof OrderStatusRefundItemSchema>

export const OrderRefundSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    comment: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    fee: Type.Optional(Type.Number()),
    id: Type.Optional(Type.String()),
    items: Type.Optional(Type.Array(OrderStatusRefundItemSchema)),
    modified_time: Type.Optional(A2CDateTimeSchema),
    shipping: Type.Optional(Type.Number()),
    tax: Type.Optional(Type.Number()),
    total: Type.Optional(Type.Number()),
  },
  { ref: 'Order_Refund' },
)

export type OrderRefund = Static<typeof OrderRefundSchema>

export const OrderStatusHistoryItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    comment: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    modified_time: Type.Optional(A2CDateTimeSchema),
    name: Type.Optional(Type.String()),
    notify: Type.Optional(Type.Boolean()),
  },
  { ref: 'Order_Status_HistoryItem' },
)

export type OrderStatusHistoryItem = Static<typeof OrderStatusHistoryItemSchema>

export const OrderStatusRefundSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    comment: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    fee: Type.Optional(Type.Number()),
    refunded_items: Type.Optional(Type.Array(OrderStatusRefundItemSchema)),
    shipping: Type.Optional(Type.Number()),
    tax: Type.Optional(Type.Number()),
    time: Type.Optional(A2CDateTimeSchema),
    total_refunded: Type.Optional(Type.Number()),
  },
  { ref: 'Order_Status_Refund' },
)

export type OrderStatusRefund = Static<typeof OrderStatusRefundSchema>

export const OrderStatusSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    history: Type.Optional(Type.Array(OrderStatusHistoryItemSchema)),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    refund_info: Type.Optional(OrderStatusRefundSchema),
  },
  { ref: 'Order_Status' },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const OrderTotalSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    shipping_ex_tax: Type.Optional(Type.Number()),
    subtotal_ex_tax: Type.Optional(Type.Number()),
    total: Type.Optional(Type.Number()),
    total_discount: Type.Optional(Type.Number()),
    total_paid: Type.Optional(Type.Number()),
    total_tax: Type.Optional(Type.Number()),
    wrapping_ex_tax: Type.Optional(Type.Number()),
  },
  { ref: 'Order_Total' },
)

export type OrderTotal = Static<typeof OrderTotalSchema>

export const OrderSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    basket_id: Type.Optional(Type.String()),
    billing_address: Type.Optional(CustomerAddressSchema),
    bundles: Type.Optional(Type.Array(OrderItemSchema)),
    channel_id: Type.Optional(Type.String()),
    comment: Type.Optional(Type.String()),
    create_at: Type.Optional(A2CDateTimeSchema),
    currency: Type.Optional(CurrencySchema),
    custom_fields: Type.Optional(Type.Object({})),
    customer: Type.Optional(BaseCustomerSchema),
    discounts: Type.Optional(Type.Array(OrderTotalsNewDiscountSchema)),
    finished_time: Type.Optional(A2CDateTimeSchema),
    gift_message: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    modified_at: Type.Optional(A2CDateTimeSchema),
    order_details_url: Type.Optional(Type.String()),
    order_id: Type.Optional(Type.String()),
    order_products: Type.Optional(Type.Array(OrderItemSchema)),
    payment_method: Type.Optional(OrderPaymentMethodSchema),
    refunds: Type.Optional(Type.Array(OrderRefundSchema)),
    shipping_address: Type.Optional(CustomerAddressSchema),
    shipping_method: Type.Optional(OrderShippingMethodSchema),
    shipping_methods: Type.Optional(Type.Array(OrderShippingMethodSchema)),
    status: Type.Optional(OrderStatusSchema),
    store_id: Type.Optional(Type.String()),
    total: Type.Optional(OrderTotalSchema),
    totals: Type.Optional(OrderTotalsSchema),
    warehouses_ids: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Order' },
)

export type Order = Static<typeof OrderSchema>

export const ResponseOrderListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    order: Type.Optional(Type.Array(OrderSchema)),
    orders_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Order_List_Result' },
)

export type ResponseOrderListResult = Static<typeof ResponseOrderListResultSchema>

export const ModelResponseOrderListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseOrderListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Order_List' },
)

export type ModelResponseOrderList = Static<typeof ModelResponseOrderListSchema>

export const OrderPreestimateShippingSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    carrier_code: Type.Optional(Type.String()),
    carrier_name: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    delivery_time: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    method_code: Type.Optional(Type.String()),
    method_name: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    price_inc_tax: Type.Optional(Type.Number()),
  },
  { ref: 'Order_PreestimateShipping' },
)

export type OrderPreestimateShipping = Static<typeof OrderPreestimateShippingSchema>

export const ResponseOrderPreestimateShippingListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    preestimate_shippings: Type.Optional(Type.Array(OrderPreestimateShippingSchema)),
    preestimate_shippings_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Order_PreestimateShipping_List_Result' },
)

export type ResponseOrderPreestimateShippingListResult = Static<
  typeof ResponseOrderPreestimateShippingListResultSchema
>

export const ModelResponseOrderPreestimateShippingListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseOrderPreestimateShippingListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Order_PreestimateShipping_List' },
)

export type ModelResponseOrderPreestimateShippingList = Static<
  typeof ModelResponseOrderPreestimateShippingListSchema
>

export const ShipmentItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    model: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    order_product_id: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    product_id: Type.Optional(Type.String()),
    quantity: Type.Optional(Type.Number()),
    variant_id: Type.Optional(Type.String()),
  },
  { ref: 'Shipment_Item' },
)

export type ShipmentItem = Static<typeof ShipmentItemSchema>

export const ShipmentTrackingNumberSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    carrier_id: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    tracking_number: Type.Optional(Type.String()),
  },
  { ref: 'Shipment_TrackingNumber' },
)

export type ShipmentTrackingNumber = Static<typeof ShipmentTrackingNumberSchema>

export const ShipmentSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    created_at: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    is_shipped: Type.Optional(Type.Boolean()),
    items: Type.Optional(Type.Array(ShipmentItemSchema)),
    modified_time: Type.Optional(A2CDateTimeSchema),
    order_id: Type.Optional(Type.String()),
    shipment_provider: Type.Optional(Type.String()),
    tracking_numbers: Type.Optional(Type.Array(ShipmentTrackingNumberSchema)),
    warehouse_id: Type.Optional(Type.String()),
  },
  { ref: 'Shipment' },
)

export type Shipment = Static<typeof ShipmentSchema>

export const ResponseOrderShipmentListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    shipment: Type.Optional(Type.Array(ShipmentSchema)),
    shipment_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Order_Shipment_List_Result' },
)

export type ResponseOrderShipmentListResult = Static<typeof ResponseOrderShipmentListResultSchema>

export const ModelResponseOrderShipmentListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseOrderShipmentListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Order_Shipment_List' },
)

export type ModelResponseOrderShipmentList = Static<typeof ModelResponseOrderShipmentListSchema>

export const OrderTransactionSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    amount: Type.Optional(Type.Number()),
    avs_message: Type.Optional(Type.String()),
    avs_postal_resp_code: Type.Optional(Type.String()),
    avs_street_resp_code: Type.Optional(Type.String()),
    card_bin: Type.Optional(Type.String()),
    card_brand: Type.Optional(Type.String()),
    card_last_four: Type.Optional(Type.String()),
    created_time: Type.Optional(A2CDateTimeSchema),
    currency: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    cvv_code: Type.Optional(Type.String()),
    cvv_message: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    gateway: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    is_test_mode: Type.Optional(Type.Boolean()),
    order_id: Type.Optional(Type.String()),
    parent_id: Type.Optional(Type.String()),
    reference_number: Type.Optional(Type.String()),
    settlement_amount: Type.Optional(Type.Number()),
    settlement_created_time: Type.Optional(A2CDateTimeSchema),
    settlement_currency: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    transaction_id: Type.Optional(Type.String()),
  },
  { ref: 'Order_Transaction' },
)

export type OrderTransaction = Static<typeof OrderTransactionSchema>

export const ResponseOrderTransactionListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    transactions: Type.Optional(Type.Array(OrderTransactionSchema)),
    transactions_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Order_Transaction_List_Result' },
)

export type ResponseOrderTransactionListResult = Static<
  typeof ResponseOrderTransactionListResultSchema
>

export const ModelResponseOrderTransactionListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseOrderTransactionListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Order_Transaction_List' },
)

export type ModelResponseOrderTransactionList = Static<
  typeof ModelResponseOrderTransactionListSchema
>

export const ProductAttributeSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    attribute_group_id: Type.Optional(Type.String()),
    attribute_id: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    lang_id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
    product_id: Type.Optional(Type.String()),
    required: Type.Optional(Type.Boolean()),
    store_id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
    variant_id: Type.Optional(Type.String()),
    visible: Type.Optional(Type.Boolean()),
  },
  { ref: 'Product_Attribute' },
)

export type ProductAttribute = Static<typeof ProductAttributeSchema>

export const ResponseProductAttributeListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    attribute: Type.Optional(Type.Array(ProductAttributeSchema)),
    custom_fields: Type.Optional(Type.Object({})),
  },
  { ref: 'Response_Product_Attribute_List_Result' },
)

export type ResponseProductAttributeListResult = Static<
  typeof ResponseProductAttributeListResultSchema
>

export const ModelResponseProductAttributeListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseProductAttributeListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Product_Attribute_List' },
)

export type ModelResponseProductAttributeList = Static<
  typeof ModelResponseProductAttributeListSchema
>

export const ResponseProductChildItemListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    children: Type.Optional(Type.Array(ChildSchema)),
    custom_fields: Type.Optional(Type.Object({})),
    total_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Product_ChildItem_List_Result' },
)

export type ResponseProductChildItemListResult = Static<
  typeof ResponseProductChildItemListResultSchema
>

export const ModelResponseProductChildItemListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseProductChildItemListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Product_ChildItem_List' },
)

export type ModelResponseProductChildItemList = Static<
  typeof ModelResponseProductChildItemListSchema
>

export const ProductGroupItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    child_item_id: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    default_qty_in_pack: Type.Optional(Type.String()),
    is_qty_in_pack_fixed: Type.Optional(Type.Boolean()),
    product_id: Type.Optional(Type.String()),
  },
  { ref: 'Product_GroupItem' },
)

export type ProductGroupItem = Static<typeof ProductGroupItemSchema>

export const ProductGroupPriceSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    expire_time: Type.Optional(Type.String()),
    group_id: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    quantity: Type.Optional(Type.Number()),
    start_time: Type.Optional(Type.String()),
    store_id: Type.Optional(Type.String()),
  },
  { ref: 'Product_GroupPrice' },
)

export type ProductGroupPrice = Static<typeof ProductGroupPriceSchema>

export const ProductOptionItemSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    price: Type.Optional(Type.String()),
    product_option_item_id: Type.Optional(Type.String()),
    quantity: Type.Optional(Type.Integer()),
    sku: Type.Optional(Type.String()),
    sort_order: Type.Optional(Type.Integer()),
    type_price: Type.Optional(Type.String()),
    weight: Type.Optional(Type.String()),
  },
  { ref: 'Product_Option_Item' },
)

export type ProductOptionItem = Static<typeof ProductOptionItemSchema>

export const ProductOptionSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    available: Type.Optional(Type.Boolean()),
    custom_fields: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    option_items: Type.Optional(Type.Array(ProductOptionItemSchema)),
    product_option_id: Type.Optional(Type.String()),
    required: Type.Optional(Type.Boolean()),
    sort_order: Type.Optional(Type.Integer()),
    type: Type.Optional(Type.String()),
    used_in_combination: Type.Optional(Type.Boolean()),
  },
  { ref: 'Product_Option' },
)

export type ProductOption = Static<typeof ProductOptionSchema>

export const SpecialPriceSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    expired_at: Type.Optional(A2CDateTimeSchema),
    modified_at: Type.Optional(A2CDateTimeSchema),
    value: Type.Optional(Type.Number()),
  },
  { ref: 'SpecialPrice' },
)

export type SpecialPrice = Static<typeof SpecialPriceSchema>

export const ProductTierPriceSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    price: Type.Optional(Type.Number()),
    qty: Type.Optional(Type.Number()),
  },
  { ref: 'Product_TierPrice' },
)

export type ProductTierPrice = Static<typeof ProductTierPriceSchema>

export const ProductSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    advanced_price: Type.Optional(Type.Array(ProductAdvancedPriceSchema)),
    avail_sale: Type.Optional(Type.Boolean()),
    avail_view: Type.Optional(Type.Boolean()),
    backorders: Type.Optional(Type.String()),
    categories_ids: Type.Optional(Type.Array(Type.String())),
    cost_price: Type.Optional(Type.Number()),
    create_at: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    description: Type.Optional(Type.String()),
    dimensions_unit: Type.Optional(Type.String()),
    group_items: Type.Optional(Type.Array(ProductGroupItemSchema)),
    group_price: Type.Optional(Type.Array(ProductGroupPriceSchema)),
    height: Type.Optional(Type.Number()),
    id: Type.Optional(Type.String()),
    images: Type.Optional(Type.Array(ImageSchema)),
    inventory: Type.Optional(Type.Array(ProductInventorySchema)),
    is_downloadable: Type.Optional(Type.Boolean()),
    is_stock_managed: Type.Optional(Type.Boolean()),
    is_virtual: Type.Optional(Type.Boolean()),
    length: Type.Optional(Type.Number()),
    manage_stock: Type.Optional(Type.String()),
    meta_description: Type.Optional(Type.String()),
    meta_keywords: Type.Optional(Type.String()),
    meta_title: Type.Optional(Type.String()),
    modified_at: Type.Optional(A2CDateTimeSchema),
    name: Type.Optional(Type.String()),
    price: Type.Optional(Type.Number()),
    product_options: Type.Optional(Type.Array(ProductOptionSchema)),
    quantity: Type.Optional(Type.Number()),
    related_products_ids: Type.Optional(Type.Array(Type.String())),
    seo_url: Type.Optional(Type.String()),
    short_description: Type.Optional(Type.String()),
    sort_order: Type.Optional(Type.Integer()),
    special_price: Type.Optional(SpecialPriceSchema),
    stores_ids: Type.Optional(Type.Array(Type.String())),
    tax_class_id: Type.Optional(Type.String()),
    tier_price: Type.Optional(Type.Array(ProductTierPriceSchema)),
    type: Type.Optional(Type.String()),
    u_brand: Type.Optional(Type.String()),
    u_brand_id: Type.Optional(Type.String()),
    u_model: Type.Optional(Type.String()),
    u_mpn: Type.Optional(Type.String()),
    u_sku: Type.Optional(Type.String()),
    u_upc: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    weight: Type.Optional(Type.Number()),
    weight_unit: Type.Optional(Type.String()),
    width: Type.Optional(Type.Number()),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ResponseProductListResultSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    product: Type.Optional(Type.Array(ProductSchema)),
    products_count: Type.Optional(Type.Integer()),
  },
  { ref: 'Response_Product_List_Result' },
)

export type ResponseProductListResult = Static<typeof ResponseProductListResultSchema>

export const ModelResponseProductListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    pagination: Type.Optional(PaginationSchema),
    result: Type.Optional(ResponseProductListResultSchema),
    return_code: Type.Optional(Type.Integer()),
    return_message: Type.Optional(Type.String()),
  },
  { ref: 'Model_Response_Product_List' },
)

export type ModelResponseProductList = Static<typeof ModelResponseProductListSchema>

export const OrderAddSchema = Type.Object(
  {
    admin_comment: Type.Optional(Type.String({ description: "Specifies admin's order comment" })),
    admin_private_comment: Type.Optional(
      Type.String({ description: "Specifies private admin's order comment" }),
    ),
    bill_address_1: Type.String({ description: 'Specifies first billing address' }),
    bill_address_2: Type.Optional(Type.String({ description: 'Specifies second billing address' })),
    bill_city: Type.String({ description: 'Specifies billing city' }),
    bill_company: Type.Optional(Type.String({ description: 'Specifies billing company' })),
    bill_country: Type.String({ description: 'Specifies billing country code' }),
    bill_fax: Type.Optional(Type.String({ description: 'Specifies billing fax' })),
    bill_first_name: Type.String({ description: 'Specifies billing first name' }),
    bill_last_name: Type.String({ description: 'Specifies billing last name' }),
    bill_phone: Type.Optional(Type.String({ description: 'Specifies billing phone' })),
    bill_postcode: Type.String({ description: 'Specifies billing postcode' }),
    bill_state: Type.String({ description: 'Specifies billing state code' }),
    channel_id: Type.Optional(Type.String({ description: 'Channel ID' })),
    clear_cache: Type.Optional(
      Type.Boolean({ description: 'Is cache clear required', default: true }),
    ),
    comment: Type.Optional(Type.String({ description: 'Specifies order comment' })),
    coupon_discount: Type.Optional(
      Type.Number({ description: "Specifies order's coupon discount" }),
    ),
    coupons: Type.Optional(
      Type.Array(Type.String(), {
        minItems: 1,
        description: 'Coupons that will be applied to order',
      }),
    ),
    create_invoice: Type.Optional(
      Type.Boolean({
        description: 'Defines whether the invoice is created automatically along with the order',
        default: false,
      }),
    ),
    currency: Type.Optional(Type.String({ description: 'Currency code of order' })),
    customer_birthday: Type.Optional(Type.String({ description: 'Specifies customer’s birthday' })),
    customer_email: Type.String({
      description: 'Defines the customer specified by email for whom order has to be created',
    }),
    customer_fax: Type.Optional(Type.String({ description: 'Specifies customer’s fax' })),
    customer_first_name: Type.Optional(
      Type.String({ description: "Specifies customer's first name" }),
    ),
    customer_last_name: Type.Optional(
      Type.String({ description: 'Specifies customer’s last name' }),
    ),
    customer_phone: Type.Optional(Type.String({ description: 'Specifies customer’s phone' })),
    date: Type.Optional(
      Type.String({ description: 'Specifies an order creation date in format Y-m-d H:i:s' }),
    ),
    date_finished: Type.Optional(Type.String({ description: "Specifies order's  finished date" })),
    date_modified: Type.Optional(
      Type.String({ description: "Specifies order's  modification date" }),
    ),
    discount: Type.Optional(Type.Number({ description: "Specifies order's discount" })),
    external_source: Type.Optional(
      Type.String({ description: 'Identifying the system used to generate the order' }),
    ),
    financial_status: Type.Optional(
      Type.String({ description: 'Create order with financial status' }),
    ),
    fulfillment_status: Type.Optional(
      Type.String({ description: 'Create order with fulfillment status' }),
    ),
    gift_certificate_discount: Type.Optional(
      Type.Number({ description: 'Discounts for order with gift certificates' }),
    ),
    id: Type.Optional(Type.String({ description: "Defines order's id" })),
    inventory_behaviour: Type.Optional(
      Type.String({
        description:
          'The behaviour to use when updating inventory.<hr><div style="font-style:normal">Values description:<div style="margin-left: 2%; padding-top: 2%"><div style="font-size:85%"><b>bypass</b> = Do not claim inventory </br></br><b>decrement_ignoring_policy</b> = Ignore the product\'s </br> inventory policy and claim amounts</br></br><b>decrement_obeying_policy</b> =  Obey the product\'s </br> inventory policy.</br></br></div></div></div>',
        default: 'bypass',
      }),
    ),
    note_attributes: Type.Optional(
      Type.Array(
        Type.Object({ name: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
        { description: 'Defines note attributes' },
      ),
    ),
    order_id: Type.Optional(
      Type.String({ description: 'Defines the order id if it is supported by the cart' }),
    ),
    order_item: Type.Array(
      Type.Object({
        order_item_allow_refund_items_separately: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether subitems of the grouped/bundle product can be refunded separately',
          }),
        ),
        order_item_allow_ship_items_separately: Type.Optional(
          Type.Boolean({
            description:
              'Indicates whether subitems of the grouped/bundle product can be shipped separately',
          }),
        ),
        order_item_id: Type.String({ description: 'Defines orders specified by order item id' }),
        order_item_model: Type.Optional(
          Type.String({ description: 'Defines orders specified by order item model' }),
        ),
        order_item_name: Type.String({
          description: 'Defines orders specified by order item name',
        }),
        order_item_option: Type.Optional(
          Type.Array(
            Type.Object({
              order_item_option_name: Type.Optional(
                Type.String({
                  description:
                    'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
                }),
              ),
              order_item_option_price: Type.Optional(
                Type.Number({
                  description:
                    'Ordered product option price Where x is order item ID, y - order item option ID',
                }),
              ),
              order_item_option_value: Type.Optional(
                Type.String({
                  description:
                    'Ordered product option value Where x is order item ID, y - order item option ID',
                }),
              ),
            }),
          ),
        ),
        order_item_parent: Type.Optional(
          Type.Integer({ description: 'Index of the parent grouped/bundle product' }),
        ),
        order_item_parent_option_name: Type.Optional(
          Type.String({ description: 'Option name of the parent grouped/bundle product' }),
        ),
        order_item_price: Type.Number({
          description: 'Defines orders specified by order item price',
        }),
        order_item_price_includes_tax: Type.Optional(
          Type.Boolean({ description: 'Defines if item price includes tax', default: false }),
        ),
        order_item_property: Type.Optional(
          Type.Array(
            Type.Object({
              order_item_property_name: Type.Optional(
                Type.String({
                  description:
                    'Ordered product property name. Where x is order item ID, y is order item property ID',
                }),
              ),
              order_item_property_value: Type.Optional(
                Type.String({
                  description:
                    'Ordered product property value. Where x is order item ID, y - order item property ID',
                }),
              ),
            }),
          ),
        ),
        order_item_quantity: Type.Integer({
          description: 'Defines orders specified by order item quantity',
        }),
        order_item_tax: Type.Optional(
          Type.Number({ description: 'Percentage of tax for product order', default: 0 }),
        ),
        order_item_variant_id: Type.Optional(
          Type.String({ description: 'Ordered product variant. Where x is order item ID' }),
        ),
        order_item_weight: Type.Optional(
          Type.Number({ description: 'Defines orders specified by order item weight' }),
        ),
      }),
    ),
    order_payment_method: Type.Optional(
      Type.String({
        description:
          "Defines order payment method.<br/>Setting order_payment_method on Shopify will also change financial_status field value to 'paid'",
      }),
    ),
    order_shipping_method: Type.Optional(
      Type.String({ description: 'Defines order shipping method' }),
    ),
    order_status: Type.String({ description: 'Defines order status.' }),
    prices_inc_tax: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether prices and subtotal includes tax.',
        default: false,
      }),
    ),
    send_admin_notifications: Type.Optional(
      Type.Boolean({ description: 'Notify admin when new order was created.', default: false }),
    ),
    send_notifications: Type.Optional(
      Type.Boolean({
        description: 'Send notifications to customer after order was created',
        default: false,
      }),
    ),
    shipp_address_1: Type.Optional(
      Type.String({ description: 'Specifies first shipping address' }),
    ),
    shipp_address_2: Type.Optional(
      Type.String({ description: 'Specifies second address line of a shipping street address' }),
    ),
    shipp_city: Type.Optional(Type.String({ description: 'Specifies shipping city' })),
    shipp_company: Type.Optional(Type.String({ description: 'Specifies shipping company' })),
    shipp_country: Type.Optional(Type.String({ description: 'Specifies shipping country code' })),
    shipp_fax: Type.Optional(Type.String({ description: 'Specifies shipping fax' })),
    shipp_first_name: Type.Optional(Type.String({ description: 'Specifies shipping first name' })),
    shipp_last_name: Type.Optional(Type.String({ description: 'Specifies shipping last name' })),
    shipp_phone: Type.Optional(Type.String({ description: 'Specifies shipping phone' })),
    shipp_postcode: Type.Optional(Type.String({ description: 'Specifies shipping postcode' })),
    shipp_state: Type.Optional(Type.String({ description: 'Specifies shipping state code' })),
    shipping_price: Type.Optional(
      Type.Number({ description: "Specifies order's shipping price", default: 0 }),
    ),
    shipping_tax: Type.Optional(
      Type.Number({ description: "Specifies order's shipping price tax" }),
    ),
    store_id: Type.Optional(
      Type.String({ description: 'Defines store id where the order should be assigned' }),
    ),
    subtotal_price: Type.Optional(
      Type.Number({
        description:
          'Total price of all ordered products multiplied by their number, excluding tax, shipping price and discounts',
      }),
    ),
    tags: Type.Optional(Type.String({ description: 'Order tags' })),
    tax_price: Type.Optional(
      Type.Number({ description: 'The value of tax cost for order', default: 0 }),
    ),
    total_paid: Type.Optional(
      Type.Number({ description: 'Defines total paid amount for the order' }),
    ),
    total_price: Type.Optional(Type.Number({ description: "Defines order's total price" })),
    total_weight: Type.Optional(
      Type.Integer({
        description: 'Defines the sum of all line item weights in grams for the order',
      }),
    ),
    transaction_id: Type.Optional(Type.String({ description: 'Payment transaction id' })),
  },
  { ref: 'OrderAdd' },
)

export type OrderAdd = Static<typeof OrderAddSchema>

export const OrderPreestimateShippingListSchema = Type.Object(
  {
    customer_email: Type.Optional(
      Type.String({ description: 'Retrieves orders specified by customer email' }),
    ),
    customer_id: Type.Optional(
      Type.String({ description: 'Retrieves orders specified by customer id' }),
    ),
    exclude: Type.Optional(
      Type.String({
        description:
          'Set this parameter in order to choose which entity fields you want to ignore. Works only if parameter `params` equal force_all',
      }),
    ),
    order_item: Type.Array(
      Type.Object({
        order_item_id: Type.String({ description: 'Defines orders specified by order item id' }),
        order_item_model: Type.Optional(
          Type.String({ description: 'Defines orders specified by order item model' }),
        ),
        order_item_option: Type.Optional(
          Type.Array(
            Type.Object({
              order_item_option_id: Type.Optional(
                Type.String({
                  description:
                    'Product Option ID. Where x is order item ID, y is order item option ID',
                }),
              ),
              order_item_option_name: Type.Optional(
                Type.String({
                  description:
                    'Ordered Product Option Name. Where x is order item ID, y is order item option ID',
                }),
              ),
              order_item_option_used_in_combinations: Type.Optional(
                Type.Boolean({
                  description:
                    'Product option used in combinations flag, where x is order item ID, y - order item option ID',
                }),
              ),
              order_item_option_value: Type.Optional(
                Type.String({
                  description:
                    'Ordered product option value Where x is order item ID, y - order item option ID',
                }),
              ),
              order_item_option_value_id: Type.Optional(
                Type.String({
                  description:
                    'Product option value ID, where x is order item ID, y - order item option ID',
                }),
              ),
            }),
          ),
        ),
        order_item_quantity: Type.Integer({
          description: 'Defines orders specified by order item quantity',
        }),
        order_item_variant_id: Type.Optional(
          Type.String({ description: 'Ordered product variant. Where x is order item ID' }),
        ),
        order_item_weight: Type.Optional(
          Type.Number({ description: 'Defines orders specified by order item weight' }),
        ),
      }),
    ),
    params: Type.Optional(
      Type.String({
        description:
          'Set this parameter in order to choose which entity fields you want to retrieve',
        default: 'force_all',
      }),
    ),
    shipp_address_1: Type.Optional(
      Type.String({ description: 'Specifies first shipping address' }),
    ),
    shipp_city: Type.Optional(Type.String({ description: 'Specifies shipping city' })),
    shipp_country: Type.String({ description: 'Specifies shipping country code' }),
    shipp_postcode: Type.Optional(Type.String({ description: 'Specifies shipping postcode' })),
    shipp_state: Type.Optional(Type.String({ description: 'Specifies shipping state code' })),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    warehouse_id: Type.Optional(
      Type.String({
        description:
          'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      }),
    ),
  },
  { ref: 'OrderPreestimateShippingList' },
)

export type OrderPreestimateShippingList = Static<typeof OrderPreestimateShippingListSchema>

export const OrderRefundAddSchema = Type.Object(
  {
    date: Type.Optional(
      Type.String({ description: 'Specifies an order creation date in format Y-m-d H:i:s' }),
    ),
    fee_price: Type.Optional(Type.Number({ description: "Specifies refund's fee price" })),
    is_online: Type.Optional(
      Type.Boolean({ description: 'Indicates whether refund type is online', default: false }),
    ),
    item_restock: Type.Optional(
      Type.Boolean({
        description: 'Boolean, whether or not to add the line items back to the store inventory.',
        default: false,
      }),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          order_product_id: Type.Optional(Type.String()),
          price: Type.Optional(Type.Number()),
          quantity: Type.Optional(Type.Integer()),
        }),
        { description: 'Defines items in the order that will be refunded' },
      ),
    ),
    message: Type.Optional(
      Type.String({ description: 'Refund reason, or some else message which assigned to refund.' }),
    ),
    order_id: Type.Optional(
      Type.String({ description: 'Defines the order for which the refund will be created.' }),
    ),
    send_notifications: Type.Optional(
      Type.Boolean({
        description: 'Send notifications to customer after refund was created',
        default: false,
      }),
    ),
    shipping_price: Type.Optional(Type.Number({ description: 'Defines refund shipping amount.' })),
    total_price: Type.Optional(Type.Number({ description: 'Defines order refund amount.' })),
  },
  { ref: 'OrderRefundAdd' },
)

export type OrderRefundAdd = Static<typeof OrderRefundAddSchema>

export const OrderShipmentAddSchema = Type.Object(
  {
    adjust_stock: Type.Optional(
      Type.Boolean({ description: 'This parameter is used for adjust stock.', default: false }),
    ),
    enable_cache: Type.Optional(
      Type.Boolean({
        description:
          "If the value is 'true' and order exist in our cache, we will use order.info from cache to prepare shipment items.",
        default: false,
      }),
    ),
    is_shipped: Type.Optional(
      Type.Boolean({ description: "Defines shipment's status", default: true }),
    ),
    items: Type.Optional(
      Type.Array(
        Type.Object({
          order_product_id: Type.Optional(Type.String()),
          quantity: Type.Optional(Type.Number()),
        }),
        { description: 'Defines items in the order that will be shipped' },
      ),
    ),
    order_id: Type.Optional(
      Type.String({ description: 'Defines the order for which the shipment will be created' }),
    ),
    send_notifications: Type.Optional(
      Type.Boolean({
        description: 'Send notifications to customer after shipment was created',
        default: false,
      }),
    ),
    shipment_provider: Type.Optional(
      Type.String({ description: 'Defines company name that provide tracking of shipment' }),
    ),
    shipping_method: Type.Optional(Type.String({ description: 'Define shipping method' })),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    tracking_link: Type.Optional(Type.String({ description: 'Defines custom tracking link' })),
    tracking_numbers: Type.Optional(
      Type.Array(
        Type.Object({
          carrier_id: Type.Optional(Type.String()),
          tracking_number: Type.Optional(Type.String()),
        }),
        {
          description:
            'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
        },
      ),
    ),
    warehouse_id: Type.Optional(
      Type.String({
        description:
          'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      }),
    ),
  },
  { ref: 'OrderShipmentAdd' },
)

export type OrderShipmentAdd = Static<typeof OrderShipmentAddSchema>

export const OrderShipmentTrackingAddSchema = Type.Object(
  {
    carrier_id: Type.Optional(Type.String({ description: 'Defines tracking carrier id' })),
    order_id: Type.Optional(Type.String({ description: 'Defines the order id' })),
    send_notifications: Type.Optional(
      Type.Boolean({
        description: 'Send notifications to customer after tracking was created',
        default: false,
      }),
    ),
    shipment_id: Type.String({ description: 'Shipment id indicates the number of delivery' }),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    tracking_link: Type.Optional(Type.String({ description: 'Defines custom tracking link' })),
    tracking_number: Type.String({ description: 'Defines tracking number' }),
    tracking_provider: Type.Optional(
      Type.String({ description: 'Defines name of the company which provides shipment tracking' }),
    ),
  },
  { ref: 'OrderShipmentTrackingAdd' },
)

export type OrderShipmentTrackingAdd = Static<typeof OrderShipmentTrackingAddSchema>

export const OrderShipmentUpdateSchema = Type.Object(
  {
    is_shipped: Type.Optional(
      Type.Boolean({ description: "Defines shipment's status", default: true }),
    ),
    order_id: Type.Optional(Type.String({ description: 'Defines the order that will be updated' })),
    replace: Type.Optional(
      Type.Boolean({ description: 'Allows rewrite tracking numbers', default: true }),
    ),
    shipment_id: Type.String({ description: 'Shipment id indicates the number of delivery' }),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    tracking_link: Type.Optional(Type.String({ description: 'Defines custom tracking link' })),
    tracking_numbers: Type.Optional(
      Type.Array(
        Type.Object({
          carrier_id: Type.Optional(Type.String()),
          tracking_number: Type.Optional(Type.String()),
        }),
        {
          description:
            'Defines shipment\'s tracking numbers that have to be added</br> How set tracking numbers to appropriate carrier:<ul><li>tracking_numbers[]=a2c.demo1,a2c.demo2 - set default carrier</li><li>tracking_numbers[<b>carrier_id</b>]=a2c.demo - set appropriate carrier</li></ul>To get the list of carriers IDs that are available in your store, use the <a href = "https://api2cart.com/docs/#/cart/CartInfo">cart.info</a > method',
        },
      ),
    ),
  },
  { ref: 'OrderShipmentUpdate' },
)

export type OrderShipmentUpdate = Static<typeof OrderShipmentUpdateSchema>

export const PluginSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    name: Type.Optional(Type.String()),
  },
  { ref: 'Plugin' },
)

export type Plugin = Static<typeof PluginSchema>

export const PluginListSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    all_plugins: Type.Optional(Type.Integer()),
    custom_fields: Type.Optional(Type.Object({})),
    plugins: Type.Optional(Type.Array(PluginSchema)),
  },
  { ref: 'PluginList' },
)

export type PluginList = Static<typeof PluginListSchema>

export const ProductAddSchema = Type.Object(
  {
    attribute_name: Type.Optional(
      Type.String({
        description: 'Defines product’s attribute name separated with a comma in Magento',
      }),
    ),
    attribute_set_name: Type.Optional(
      Type.String({
        description: 'Defines product’s attribute set name in Magento',
        default: 'Default',
      }),
    ),
    avail_from: Type.Optional(
      Type.String({
        description:
          'Allows to schedule a time in the future that the item becomes available. The value should be greater than the current date and time.',
      }),
    ),
    available_for_sale: Type.Optional(
      Type.Boolean({
        description: 'Specifies the set of visible/invisible products for sale',
        default: true,
      }),
    ),
    available_for_view: Type.Optional(
      Type.Boolean({
        description: 'Specifies the set of visible/invisible products for users',
        default: true,
      }),
    ),
    backorder_status: Type.Optional(Type.String({ description: 'Set backorder status' })),
    barcode: Type.Optional(
      Type.String({
        description: 'A barcode is a unique code composed of numbers used as a product identifier.',
      }),
    ),
    best_offer: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The price at which Best Offers are automatically accepted.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">best_offer[<b>minimum_offer_price</b>] = decimal</br>best_offer[<b>auto_accept_price</b>] = decimal</br></code></div></div>',
      }),
    ),
    brand_name: Type.Optional(
      Type.String({ description: 'Retrieves brands specified by brand name' }),
    ),
    categories_ids: Type.Optional(
      Type.String({
        description: 'Defines product add that is specified by comma-separated categories id',
      }),
    ),
    category_id: Type.Optional(
      Type.String({ description: 'Defines product add that is specified by category id' }),
    ),
    clear_cache: Type.Optional(
      Type.Boolean({ description: 'Is cache clear required', default: true }),
    ),
    condition: Type.Optional(
      Type.String({ description: 'The human-readable label for the condition (e.g., "New").' }),
    ),
    cost_price: Type.Optional(Type.Number({ description: "Defines new product's cost price" })),
    country_of_origin: Type.Optional(
      Type.String({ description: 'The country where the inventory item was made' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Defines the date of entity creation' })),
    description: Type.String({ description: "Defines product's description that has to be added" }),
    downloadable: Type.Optional(
      Type.Boolean({ description: 'Defines whether the product is downloadable', default: false }),
    ),
    ean: Type.Optional(
      Type.String({
        description:
          'European Article Number. An EAN is a unique 8 or 13-digit identifier that many industries (such as book publishers) use to identify products.',
      }),
    ),
    files: Type.Optional(
      Type.Array(Type.Object({ name: Type.String(), url: Type.String() }), {
        description: 'File Url',
      }),
    ),
    group_prices: Type.Optional(
      Type.Array(
        Type.Object({
          group_id: Type.Optional(Type.String()),
          price: Type.Optional(Type.Number()),
        }),
        { description: "Defines product's group prices" },
      ),
    ),
    gtin: Type.Optional(
      Type.String({
        description: 'Global Trade Item Number. An GTIN is an identifier for trade items.',
      }),
    ),
    harmonized_system_code: Type.Optional(
      Type.String({
        description:
          'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
      }),
    ),
    height: Type.Optional(Type.Number({ description: "Defines product's height" })),
    image_name: Type.Optional(Type.String({ description: "Defines image's name" })),
    image_url: Type.Optional(Type.String({ description: 'Image Url' })),
    isbn: Type.Optional(
      Type.String({
        description:
          'International Standard Book Number. An ISBN is a unique identifier for books.',
      }),
    ),
    lang_id: Type.Optional(Type.String({ description: 'Language id' })),
    length: Type.Optional(Type.Number({ description: "Defines product's length" })),
    listing_duration: Type.Optional(
      Type.String({
        description:
          'Describes the number of days the seller wants the listing to be active. Look at cart.info method response for allowed values.',
      }),
    ),
    listing_type: Type.Optional(
      Type.String({
        description: 'Indicates the selling format of the marketplace listing.',
        default: 'FixedPrice',
      }),
    ),
    manage_stock: Type.Optional(
      Type.Boolean({ description: 'Defines inventory tracking for product' }),
    ),
    manufacturer: Type.Optional(Type.String({ description: "Defines product's manufacturer" })),
    marketplace_item_properties: Type.Optional(
      Type.String({
        description: 'String containing the JSON representation of the supplied data',
        default: 'false',
      }),
    ),
    meta_description: Type.Optional(
      Type.String({ description: 'Defines unique meta description of a entity' }),
    ),
    meta_keywords: Type.Optional(
      Type.String({ description: 'Defines unique meta keywords for each entity' }),
    ),
    meta_title: Type.Optional(
      Type.String({ description: 'Defines unique meta title for each entity' }),
    ),
    model: Type.String({ description: "Defines product's model that has to be added" }),
    mpn: Type.Optional(
      Type.String({
        description:
          'Manufacturer Part Number. A MPN is an identifier of a particular part design or material used.',
      }),
    ),
    name: Type.String({ description: "Defines product's name that has to be added" }),
    old_price: Type.Optional(Type.Number({ description: "Defines product's old price" })),
    ordered_count: Type.Optional(
      Type.Integer({ description: 'Defines how many times the product was ordered', default: 0 }),
    ),
    package_details: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">package_details[<b>measure_unit</b>] = string</br> Allowed measure_unit values: [English or Metric] </br> Default: Metric</br>package_details[<b>weigh_unit</b>] = string</br> Allowed weigh_unit values: [kg, g, lbs, oz]</br>package_details[<b>package_depth</b>] = decimal</br>package_details[<b>package_length</b>] = decimal</br>package_details[<b>package_width</b>] = decimal</br>package_details[<b>weight_major</b>] = decimal</br>package_details[<b>weight_minor</b>] = decimal</br>package_details[<b>shipping_package</b>] = string</br> See cart.info method, param `eBay_shipping_package_details`</code></div></div>',
      }),
    ),
    payment_methods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifies the payment method (such as PayPal) that the seller will accept when the buyer pays for the item. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">payment_methods[0] = string</br>payment_methods[1] = string</br></code></div></div>',
      }),
    ),
    paypal_email: Type.Optional(
      Type.String({
        description:
          'Valid PayPal email address for the PayPal account that the seller will use if they offer PayPal as a payment method for the listing.',
      }),
    ),
    price: Type.Number({ description: "Defines product's price that has to be added" }),
    product_class: Type.Optional(Type.String({ description: 'A categorization for the product' })),
    quantity: Type.Optional(
      Type.Number({ description: "Defines product's quantity that has to be added", default: 0 }),
    ),
    return_accepted: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the seller allows the buyer to return the item.',
      }),
    ),
    sales_tax: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Percent of an item\'s price to be charged as the sales tax for the order. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">sales_tax[<b>tax_percent</b>] = decimal (##.###)</br>sales_tax[<b>tax_state</b>] = string</br>sales_tax[<b>shipping_inc_in_tax</b>] = bool</br></code></div></div>',
      }),
    ),
    search_keywords: Type.Optional(Type.String({ description: 'Defines unique search keywords' })),
    seller_profiles: Type.Optional(
      Type.Object(
        {
          payment_profile_id: Type.Optional(Type.String()),
          return_profile_id: Type.Optional(Type.String()),
          shipping_profile_id: Type.Optional(Type.String()),
        },
        {
          description:
            'If the seller is subscribed to "Business Policies", use the seller_profiles instead of the shipping_details, payment_methods and return_accepted params.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">seller_profiles[<b>shipping_profile_id</b>] = integer</br>seller_profiles[<b>payment_profile_id</b>] = integer</br>seller_profiles[<b>return_profile_id</b>] = integer</br></code></div></div>',
        },
      ),
    ),
    seo_url: Type.Optional(Type.String({ description: 'Defines unique URL for SEO' })),
    shipping_details: Type.Optional(
      Type.Array(
        Type.Object({
          shipping_cost: Type.Optional(Type.Number()),
          shipping_service: Type.Optional(Type.String()),
          shipping_type: Type.Optional(Type.String()),
        }),
        {
          description:
            'The shipping details, including flat and calculated shipping costs and shipping insurance costs. Look at cart.info method response for allowed values.<hr><div style="font-style:normal">Param structure:<div style="margin-left: 2%;"><code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">shipping_details[0][<b>shipping_type</b>] = string </br>shipping_details[0][<b>shipping_service</b>] = string</br>shipping_details[0][<b>shipping_cost</b>] = decimal</br>shipping_details[1][<b>shipping_type</b>] = string </br>shipping_details[1][<b>shipping_service</b>] = string</br>shipping_details[1][<b>shipping_cost</b>] = decimal</br></code></div></div>',
        },
      ),
    ),
    shipping_template_id: Type.Optional(
      Type.Integer({
        description:
          'The numeric ID of the shipping template associated with the products in Etsy.',
        default: 0,
      }),
    ),
    short_description: Type.Optional(Type.String({ description: 'Defines short description' })),
    sku: Type.Optional(Type.String({ description: "Defines product's sku that has to be added" })),
    special_price: Type.Optional(
      Type.Number({ description: "Defines product's model that has to be added" }),
    ),
    specifics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of Item Specific Name/Value pairs used by the seller to provide descriptive details of an item in a structured manner.\n        <hr>\n        <div style="font-style:normal">Param structure:\n          <div style="margin-left: 2%;">\n            <code style="padding:0; background-color:#ffffff;font-size:85%;font-family:monospace;">\n              specifics[int][<b>name</b>] = string</br>\n              specifics[int][<b>value</b>] = string</br>\n            </code>\n          </div>\n        </div>',
      }),
    ),
    sprice_create: Type.Optional(
      Type.String({ description: 'Defines the date of special price creation' }),
    ),
    sprice_expire: Type.Optional(
      Type.String({ description: 'Defines the term of special price offer duration' }),
    ),
    sprice_modified: Type.Optional(
      Type.String({ description: 'Defines the date of special price modification' }),
    ),
    status: Type.Optional(Type.String({ description: "Defines product's status" })),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    stores_ids: Type.Optional(
      Type.String({
        description: "Assign product to the stores that is specified by comma-separated stores' id",
        default: '0',
      }),
    ),
    tags: Type.Optional(Type.String({ description: 'Product tags' })),
    tax_class_id: Type.Optional(
      Type.Integer({ description: 'Defines tax classes where entity has to be added' }),
    ),
    taxable: Type.Optional(
      Type.Boolean({ description: 'Specifies whether a tax is charged', default: true }),
    ),
    tier_prices: Type.Optional(
      Type.Array(
        Type.Object({
          price: Type.Optional(Type.Number()),
          quantity: Type.Optional(Type.Number()),
        }),
        { description: "Defines product's tier prices" },
      ),
    ),
    type: Type.Optional(Type.String({ description: "Defines product's type", default: 'simple' })),
    upc: Type.Optional(
      Type.String({
        description:
          'Universal Product Code. A UPC (UPC-A) is a commonly used identifer for many different products.',
      }),
    ),
    url: Type.Optional(Type.String({ description: "Defines unique product's URL" })),
    viewed_count: Type.Optional(
      Type.Integer({ description: "Specifies the number of product's reviews", default: 0 }),
    ),
    visible: Type.Optional(Type.String({ description: 'Set visibility status' })),
    warehouse_id: Type.Optional(
      Type.String({
        description:
          'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      }),
    ),
    weight: Type.Optional(Type.Number({ description: 'Weight', default: 0 })),
    weight_unit: Type.Optional(Type.String({ description: 'Weight Unit' })),
    wholesale_price: Type.Optional(Type.Number({ description: "Defines product's sale price" })),
    width: Type.Optional(Type.Number({ description: "Defines product's width" })),
  },
  { ref: 'ProductAdd' },
)

export type ProductAdd = Static<typeof ProductAddSchema>

export const ProductImageAddSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Content(body) encoded in base64 of image file' }),
    ),
    image_name: Type.String({ description: "Defines image's name" }),
    label: Type.Optional(
      Type.String({
        description: 'Defines alternative text that has to be attached to the picture',
      }),
    ),
    lang_id: Type.Optional(
      Type.String({ description: 'Add product image on specified language id' }),
    ),
    mime: Type.Optional(
      Type.String({
        description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
      }),
    ),
    position: Type.Optional(
      Type.Integer({ description: 'Defines image’s position in the list', default: 0 }),
    ),
    product_id: Type.Optional(
      Type.String({ description: 'Defines product id where the image should be added' }),
    ),
    product_variant_id: Type.Optional(
      Type.Integer({ description: "Defines product's variants specified by variant id" }),
    ),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    type: Type.Union(
      [
        Type.Literal('small'),
        Type.Literal('base'),
        Type.Literal('additional'),
        Type.Literal('thumbnail'),
      ],
      { description: "Defines image's types that are specified by comma-separated list" },
    ),
    url: Type.Optional(
      Type.String({ description: 'Defines URL of the image that has to be added' }),
    ),
    variant_ids: Type.Optional(Type.String({ description: "Defines product's variants ids" })),
  },
  { ref: 'ProductImageAdd' },
)

export type ProductImageAdd = Static<typeof ProductImageAddSchema>

export const ProductPriceAddSchema = Type.Object(
  {
    group_prices: Type.Optional(
      Type.Array(
        Type.Object({
          group_id: Type.Optional(Type.String()),
          price: Type.Optional(Type.Number()),
        }),
        { description: "Defines product's group prices" },
      ),
    ),
    product_id: Type.Optional(
      Type.String({ description: 'Defines the product to which the price has to be added' }),
    ),
  },
  { ref: 'ProductPriceAdd' },
)

export type ProductPriceAdd = Static<typeof ProductPriceAddSchema>

export const ProductPriceUpdateSchema = Type.Object(
  {
    group_prices: Type.Optional(
      Type.Array(
        Type.Object({
          group_id: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          price: Type.Optional(Type.Number()),
        }),
        { description: "Defines product's group prices" },
      ),
    ),
    product_id: Type.Optional(
      Type.String({ description: 'Defines the product where the price has to be updated' }),
    ),
  },
  { ref: 'ProductPriceUpdate' },
)

export type ProductPriceUpdate = Static<typeof ProductPriceUpdateSchema>

export const ProductTaxAddSchema = Type.Object(
  {
    name: Type.String({ description: 'Defines tax class name where tax has to be added' }),
    product_id: Type.Optional(
      Type.String({ description: 'Defines products specified by product id' }),
    ),
    tax_rates: Type.Array(
      Type.Object({
        name: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        value: Type.Optional(Type.Number()),
      }),
      { description: 'Defines tax rates of specified tax classes' },
    ),
  },
  { ref: 'ProductTaxAdd' },
)

export type ProductTaxAdd = Static<typeof ProductTaxAddSchema>

export const ProductVariantAddSchema = Type.Object(
  {
    attributes: Type.Optional(
      Type.Array(
        Type.Object({
          attribute_name: Type.Optional(Type.String()),
          attribute_price: Type.Optional(Type.Number()),
          attribute_value: Type.Optional(Type.String()),
        }),
        { description: "Defines variant's attributes list" },
      ),
    ),
    available_for_sale: Type.Optional(
      Type.Boolean({
        description: "Specifies the set of visible/invisible product's variants for sale",
        default: true,
      }),
    ),
    available_for_view: Type.Optional(
      Type.Boolean({
        description: "Specifies the set of visible/invisible product's variants for users",
        default: true,
      }),
    ),
    barcode: Type.Optional(
      Type.String({
        description: 'A barcode is a unique code composed of numbers used as a product identifier.',
      }),
    ),
    clear_cache: Type.Optional(
      Type.Boolean({ description: 'Is cache clear required', default: true }),
    ),
    cost_price: Type.Optional(Type.Number({ description: "Defines new product's cost price" })),
    country_of_origin: Type.Optional(
      Type.String({ description: 'The country where the inventory item was made' }),
    ),
    created_at: Type.Optional(Type.String({ description: 'Defines the date of entity creation' })),
    description: Type.Optional(Type.String({ description: "Specifies variant's description" })),
    harmonized_system_code: Type.Optional(
      Type.String({
        description:
          'Harmonized System Code. An HSC is a 6-digit identifier that allows participating countries to classify traded goods on a common basis for customs purposes',
      }),
    ),
    height: Type.Optional(Type.Number({ description: "Defines product's height" })),
    lang_id: Type.Optional(Type.String({ description: 'Language id' })),
    length: Type.Optional(Type.Number({ description: "Defines product's length" })),
    manage_stock: Type.Optional(
      Type.Boolean({ description: 'Defines inventory tracking for product variant' }),
    ),
    manufacturer: Type.Optional(
      Type.String({ description: "Specifies the product variant's manufacturer" }),
    ),
    meta_description: Type.Optional(
      Type.String({ description: 'Defines unique meta description of a entity' }),
    ),
    meta_keywords: Type.Optional(
      Type.String({ description: 'Defines unique meta keywords for each entity' }),
    ),
    meta_title: Type.Optional(
      Type.String({ description: 'Defines unique meta title for each entity' }),
    ),
    model: Type.String({ description: "Specifies variant's model that has to be added" }),
    name: Type.Optional(
      Type.String({ description: "Defines variant's name that has to be added" }),
    ),
    price: Type.Optional(Type.Number({ description: "Defines new product's variant price" })),
    product_id: Type.Optional(
      Type.String({ description: "Defines product's id where the variant has to be added" }),
    ),
    quantity: Type.Optional(
      Type.Number({
        description: "Defines product variant's quantity that has to be added",
        default: 0,
      }),
    ),
    short_description: Type.Optional(Type.String({ description: 'Defines short description' })),
    sku: Type.Optional(Type.String({ description: "Defines variant's sku that has to be added" })),
    special_price: Type.Optional(
      Type.Number({ description: "Specifies variant's model that has to be added" }),
    ),
    sprice_create: Type.Optional(
      Type.String({ description: 'Defines the date of special price creation' }),
    ),
    sprice_expire: Type.Optional(
      Type.String({ description: 'Defines the term of special price offer duration' }),
    ),
    sprice_modified: Type.Optional(
      Type.String({ description: 'Defines the date of special price modification' }),
    ),
    store_id: Type.Optional(Type.String({ description: 'Add variants specified by store id' })),
    tax_class_id: Type.Optional(
      Type.Integer({ description: 'Defines tax classes where entity has to be added' }),
    ),
    taxable: Type.Optional(
      Type.Boolean({ description: 'Specifies whether a tax is charged', default: true }),
    ),
    url: Type.Optional(Type.String({ description: "Defines unique product variant's URL" })),
    warehouse_id: Type.Optional(
      Type.String({
        description:
          'This parameter is used for selecting a warehouse where you need to set/modify a product quantity.',
      }),
    ),
    weight: Type.Optional(Type.Number({ description: 'Weight', default: 0 })),
    weight_unit: Type.Optional(Type.String({ description: 'Weight Unit' })),
    width: Type.Optional(Type.Number({ description: "Defines product's width" })),
  },
  { ref: 'ProductVariantAdd' },
)

export type ProductVariantAdd = Static<typeof ProductVariantAddSchema>

export const ProductVariantImageAddSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({ description: 'Content(body) encoded in base64 of image file' }),
    ),
    image_name: Type.String({ description: "Defines image's name" }),
    label: Type.Optional(
      Type.String({
        description: 'Defines alternative text that has to be attached to the picture',
      }),
    ),
    mime: Type.Optional(
      Type.String({
        description: 'Mime type of image http://en.wikipedia.org/wiki/Internet_media_type.',
      }),
    ),
    option_id: Type.Optional(
      Type.String({
        description: 'Defines option id of the product variant for which the image will be added',
      }),
    ),
    position: Type.Optional(
      Type.Integer({ description: 'Defines image’s position in the list', default: 0 }),
    ),
    product_id: Type.Optional(
      Type.String({ description: 'Defines product id where the variant image has to be added' }),
    ),
    product_variant_id: Type.Integer({
      description: "Defines product's variants specified by variant id",
    }),
    store_id: Type.Optional(Type.String({ description: 'Store Id' })),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('small'),
          Type.Literal('base'),
          Type.Literal('additional'),
          Type.Literal('thumbnail'),
        ],
        {
          description: "Defines image's types that are specified by comma-separated list",
          default: 'base',
        },
      ),
    ),
    url: Type.Optional(
      Type.String({ description: 'Defines URL of the image that has to be added' }),
    ),
  },
  { ref: 'ProductVariantImageAdd' },
)

export type ProductVariantImageAdd = Static<typeof ProductVariantImageAddSchema>

export const ProductVariantPriceAddSchema = Type.Object(
  {
    group_prices: Type.Optional(
      Type.Array(
        Type.Object({
          group_id: Type.Optional(Type.String()),
          price: Type.Optional(Type.Number()),
        }),
        { description: "Defines variants's group prices" },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'Defines the variant to which the price has to be added' }),
    ),
  },
  { ref: 'ProductVariantPriceAdd' },
)

export type ProductVariantPriceAdd = Static<typeof ProductVariantPriceAddSchema>

export const ProductVariantPriceUpdateSchema = Type.Object(
  {
    group_prices: Type.Optional(
      Type.Array(
        Type.Object({
          group_id: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          price: Type.Optional(Type.Number()),
        }),
        { description: "Defines variants's group prices" },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'Defines the variant where the price has to be updated' }),
    ),
  },
  { ref: 'ProductVariantPriceUpdate' },
)

export type ProductVariantPriceUpdate = Static<typeof ProductVariantPriceUpdateSchema>

export const ProductReviewRatingSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.Integer()),
  },
  { ref: 'Product_Review_Rating' },
)

export type ProductReviewRating = Static<typeof ProductReviewRatingSchema>

export const ProductReviewSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    created_time: Type.Optional(A2CDateTimeSchema),
    custom_fields: Type.Optional(Type.Object({})),
    customer_id: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    nick_name: Type.Optional(Type.String()),
    product_id: Type.Optional(Type.String()),
    rating: Type.Optional(Type.Number()),
    ratings: Type.Optional(Type.Array(ProductReviewRatingSchema)),
    status: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
  },
  { ref: 'Product_Review' },
)

export type ProductReview = Static<typeof ProductReviewSchema>

export const StoreAttributeGroupSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    assigned_attribute_ids: Type.Optional(Type.Array(Type.String())),
    attribute_set_id: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
  },
  { ref: 'StoreAttribute_Group' },
)

export type StoreAttributeGroup = Static<typeof StoreAttributeGroupSchema>

export const SubscriberSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    created_time: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    customer_id: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    first_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    last_name: Type.Optional(Type.String()),
    modified_time: Type.Optional(Type.String()),
    subscribed: Type.Optional(Type.Boolean()),
  },
  { ref: 'Subscriber' },
)

export type Subscriber = Static<typeof SubscriberSchema>

export const TaxClassZipCodesRangeSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    from: Type.Optional(Type.String()),
    to: Type.Optional(Type.String()),
  },
  { ref: 'TaxClass_ZipCodes_Range' },
)

export type TaxClassZipCodesRange = Static<typeof TaxClassZipCodesRangeSchema>

export const TaxClassZipCodesSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    custom_fields: Type.Optional(Type.Object({})),
    fields: Type.Optional(Type.Array(TaxClassZipCodesRangeSchema)),
    is_range: Type.Optional(Type.Boolean()),
    range: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'TaxClass_ZipCodes' },
)

export type TaxClassZipCodes = Static<typeof TaxClassZipCodesSchema>

export const TaxClassStatesSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    tax: Type.Optional(Type.Number()),
    tax_type: Type.Optional(Type.Integer()),
    zip_codes: Type.Optional(Type.Array(TaxClassZipCodesSchema)),
  },
  { ref: 'TaxClass_States' },
)

export type TaxClassStates = Static<typeof TaxClassStatesSchema>

export const TaxClassCountriesSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    code: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    states: Type.Optional(Type.Array(TaxClassStatesSchema)),
    tax: Type.Optional(Type.Number()),
    tax_type: Type.Optional(Type.Integer()),
  },
  { ref: 'TaxClass_Countries' },
)

export type TaxClassCountries = Static<typeof TaxClassCountriesSchema>

export const TaxClassRateSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    address: Type.Optional(Type.Array(Type.String())),
    cities: Type.Optional(Type.Array(Type.String())),
    countries: Type.Optional(Type.Array(TaxClassCountriesSchema)),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    tax: Type.Optional(Type.Number()),
    tax_based_on: Type.Optional(Type.String()),
    tax_type: Type.Optional(Type.Integer()),
    zip_codes: Type.Optional(Type.Array(TaxClassZipCodesSchema)),
  },
  { ref: 'TaxClass_Rate' },
)

export type TaxClassRate = Static<typeof TaxClassRateSchema>

export const TaxClassSchema = Type.Object(
  {
    additional_fields: Type.Optional(Type.Object({})),
    avail: Type.Optional(Type.Boolean()),
    custom_fields: Type.Optional(Type.Object({})),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    tax: Type.Optional(Type.Number()),
    tax_rates: Type.Optional(Type.Array(TaxClassRateSchema)),
    tax_type: Type.Optional(Type.Integer()),
  },
  { ref: 'TaxClass' },
)

export type TaxClass = Static<typeof TaxClassSchema>

export const WebhookSchema = Type.Object(
  {
    action: Type.Optional(Type.String()),
    active: Type.Optional(Type.Boolean()),
    additional_fields: Type.Optional(Type.Object({})),
    callback: Type.Optional(Type.String()),
    created_at: Type.Optional(Type.String()),
    custom_fields: Type.Optional(Type.Object({})),
    entity: Type.Optional(Type.String()),
    fields: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    label: Type.Optional(Type.String()),
    store_id: Type.Optional(Type.String()),
    updated_at: Type.Optional(Type.String()),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'x-api-key', type: 'apiKey' }
export const StoreKeySecurityScheme = { in: 'header', name: 'x-store-key', type: 'apiKey' }
