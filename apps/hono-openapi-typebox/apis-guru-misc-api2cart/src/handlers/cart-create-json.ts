import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(Type.Object({ store_key: Type.Optional(Type.String()) })),
                  return_code: Type.Optional(Type.Integer()),
                  return_message: Type.Optional(Type.String()),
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
    toStandardSchemaV1(
      Type.Object({
        cart_id: Type.Union([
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
        ]),
        store_url: Type.String(),
        bridge_url: Type.Optional(Type.String()),
        store_root: Type.Optional(Type.String()),
        store_key: Type.Optional(Type.String()),
        shared_secret: Type.Optional(Type.String()),
        validate_version: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        verify: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        db_tables_prefix: Type.Optional(Type.String()),
        ftp_host: Type.Optional(Type.String()),
        ftp_user: Type.Optional(Type.String()),
        ftp_password: Type.Optional(Type.String()),
        ftp_port: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ftp_store_dir: Type.Optional(Type.String()),
        apiKey_3dcart: Type.Optional(Type.String()),
        AdminAccount: Type.Optional(Type.String()),
        ApiPath: Type.Optional(Type.String()),
        ApiKey: Type.Optional(Type.String()),
        client_id: Type.Optional(Type.String()),
        accessToken: Type.Optional(Type.String()),
        context: Type.Optional(Type.String()),
        access_token: Type.Optional(Type.String()),
        apiKey_shopify: Type.Optional(Type.String()),
        apiPassword: Type.Optional(Type.String()),
        accessToken_shopify: Type.Optional(Type.String()),
        apiKey: Type.Optional(Type.String()),
        apiUsername: Type.Optional(Type.String()),
        EncryptedPassword: Type.Optional(Type.String()),
        Login: Type.Optional(Type.String()),
        apiUser_adnsf: Type.Optional(Type.String()),
        apiPass: Type.Optional(Type.String()),
        accessKey_scelite: Type.Optional(Type.String()),
        apiKey_scelite: Type.Optional(Type.String()),
        apiSecretKey_scelite: Type.Optional(Type.String()),
        privateKey: Type.Optional(Type.String()),
        appToken: Type.Optional(Type.String()),
        etsy_keystring: Type.Optional(Type.String()),
        etsy_shared_secret: Type.Optional(Type.String()),
        tokenSecret: Type.Optional(Type.String()),
        etsy_client_id: Type.String(),
        etsy_refresh_token: Type.String(),
        ebay_client_id: Type.Optional(Type.String()),
        ebay_client_secret: Type.Optional(Type.String()),
        ebay_runame: Type.Optional(Type.String()),
        ebay_access_token: Type.Optional(Type.String()),
        ebay_refresh_token: Type.Optional(Type.String()),
        ebay_environment: Type.Optional(Type.String({ default: 'production' })),
        ebay_site_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        dw_client_id: Type.Optional(Type.String()),
        dw_api_pass: Type.Optional(Type.String()),
        demandware_user_name: Type.Optional(Type.String()),
        demandware_user_password: Type.Optional(Type.String()),
        store_id: Type.String(),
        seller_id: Type.Optional(Type.String()),
        amazon_secret_key: Type.Optional(Type.String()),
        amazon_access_key_id: Type.Optional(Type.String()),
        marketplaces_ids: Type.Optional(Type.String()),
        environment: Type.Optional(Type.String({ default: 'production' })),
        hybris_client_id: Type.Optional(Type.String()),
        hybris_client_secret: Type.Optional(Type.String()),
        hybris_username: Type.Optional(Type.String()),
        hybris_password: Type.Optional(Type.String()),
        hybris_websites: Type.Optional(Type.Array(Type.String())),
        walmart_client_id: Type.Optional(Type.String()),
        walmart_client_secret: Type.Optional(Type.String()),
        walmart_environment: Type.Optional(Type.String({ default: 'production' })),
        walmart_channel_type: Type.Optional(Type.String()),
        lightspeed_api_key: Type.Optional(Type.String()),
        lightspeed_api_secret: Type.Optional(Type.String()),
        shopware_access_key: Type.Optional(Type.String()),
        shopware_api_key: Type.Optional(Type.String()),
        shopware_api_secret: Type.Optional(Type.String()),
        commercehq_api_key: Type.Optional(Type.String()),
        commercehq_api_password: Type.Optional(Type.String()),
        '3dcart_private_key': Type.Optional(Type.String()),
        '3dcart_access_token': Type.Optional(Type.String()),
        wc_consumer_key: Type.Optional(Type.String()),
        wc_consumer_secret: Type.Optional(Type.String()),
        magento_consumer_key: Type.Optional(Type.String()),
        magento_consumer_secret: Type.Optional(Type.String()),
        magento_access_token: Type.Optional(Type.String()),
        magento_token_secret: Type.Optional(Type.String()),
        prestashop_webservice_key: Type.Optional(Type.String()),
        wix_app_id: Type.Optional(Type.String()),
        wix_app_secret_key: Type.Optional(Type.String()),
        wix_refresh_token: Type.Optional(Type.String()),
        mercado_libre_app_id: Type.Optional(Type.String()),
        mercado_libre_app_secret_key: Type.Optional(Type.String()),
        mercado_libre_refresh_token: Type.Optional(Type.String()),
        zid_client_id: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        zid_client_secret: Type.Optional(Type.String()),
        zid_access_token: Type.Optional(Type.String()),
        zid_authorization: Type.Optional(Type.String()),
        zid_refresh_token: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
