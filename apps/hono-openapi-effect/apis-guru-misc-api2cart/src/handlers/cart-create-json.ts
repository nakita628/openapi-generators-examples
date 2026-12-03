import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const cartCreateJsonHandler = new Hono().post(
  '/cart.create.json',
  describeRoute({
    deprecated: true,
    description: 'Add store to the account',
    operationId: 'CartCreate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({ store_key: Schema.optionalKey(Schema.String) }),
                  ),
                  return_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  return_message: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'successful operation',
      },
    },
    security: [{ api_key: [] }],
    tags: ['cart'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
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
        environment: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('production')),
        ),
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
  ),
  (c) => { throw new Error('Not implemented') },
)
