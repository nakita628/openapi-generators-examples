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

export const accountConfigUpdateJsonHandler = new Hono().put(
  '/account.config.update.json',
  describeRoute({
    description: 'Update configs in the API2Cart database.',
    operationId: 'AccountConfigUpdate',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  result: Type.Optional(
                    Type.Object({ updated_items: Type.Optional(Type.Integer()) }),
                  ),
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
    security: [{ api_key: [], store_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        new_store_key: Type.Optional(Type.String()),
        bridge_url: Type.Optional(Type.String()),
        store_root: Type.Optional(Type.String()),
        db_tables_prefix: Type.Optional(Type.String()),
        '3dcart_private_key': Type.Optional(Type.String()),
        '3dcart_access_token': Type.Optional(Type.String()),
        '3dcartapi_api_key': Type.Optional(Type.String()),
        amazon_sp_client_id: Type.Optional(Type.String()),
        amazon_sp_client_secret: Type.Optional(Type.String()),
        amazon_sp_aws_user_key_id: Type.Optional(Type.String()),
        amazon_sp_aws_user_secret: Type.Optional(Type.String()),
        amazon_sp_aws_region: Type.Optional(Type.String()),
        amazon_sp_aws_role_arn: Type.Optional(Type.String()),
        amazon_sp_refresh_token: Type.Optional(Type.String()),
        amazon_sp_api_environment: Type.Optional(Type.String({ default: 'production' })),
        amazon_access_token: Type.Optional(Type.String()),
        amazon_seller_id: Type.Optional(Type.String()),
        amazon_marketplaces_ids: Type.Optional(Type.String()),
        amazon_secret_key: Type.Optional(Type.String()),
        amazon_access_key_id: Type.Optional(Type.String()),
        aspdotnetstorefront_api_user: Type.Optional(Type.String()),
        aspdotnetstorefront_api_pass: Type.Optional(Type.String()),
        bigcommerceapi_admin_account: Type.Optional(Type.String()),
        bigcommerceapi_api_path: Type.Optional(Type.String()),
        bigcommerceapi_api_key: Type.Optional(Type.String()),
        bigcommerceapi_client_id: Type.Optional(Type.String()),
        bigcommerceapi_access_token: Type.Optional(Type.String()),
        bigcommerceapi_context: Type.Optional(Type.String()),
        demandware_client_id: Type.Optional(Type.String()),
        demandware_api_password: Type.Optional(Type.String()),
        demandware_user_name: Type.Optional(Type.String()),
        demandware_user_password: Type.Optional(Type.String()),
        ebay_client_id: Type.Optional(Type.String()),
        ebay_client_secret: Type.Optional(Type.String()),
        ebay_runame: Type.Optional(Type.String()),
        ebay_access_token: Type.Optional(Type.String()),
        ebay_refresh_token: Type.Optional(Type.String()),
        ebay_environment: Type.Optional(Type.String()),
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
        ecwid_acess_token: Type.Optional(Type.String()),
        ecwid_store_id: Type.Optional(Type.String()),
        etsy_keystring: Type.Optional(Type.String()),
        etsy_shared_secret: Type.Optional(Type.String()),
        etsy_access_token: Type.Optional(Type.String()),
        etsy_token_secret: Type.Optional(Type.String()),
        etsy_client_id: Type.Optional(Type.String()),
        etsy_refresh_token: Type.Optional(Type.String()),
        neto_api_key: Type.Optional(Type.String()),
        neto_api_username: Type.Optional(Type.String()),
        shopify_api_key: Type.Optional(Type.String()),
        shopify_api_password: Type.Optional(Type.String()),
        shopify_shared_secret: Type.Optional(Type.String()),
        shopify_access_token: Type.Optional(Type.String()),
        shopware_access_key: Type.Optional(Type.String()),
        shopware_api_key: Type.Optional(Type.String()),
        shopware_api_secret: Type.Optional(Type.String()),
        volusion_login: Type.Optional(Type.String()),
        volusion_password: Type.Optional(Type.String()),
        walmart_client_id: Type.Optional(Type.String()),
        walmart_client_secret: Type.Optional(Type.String()),
        walmart_environment: Type.Optional(Type.String({ default: 'production' })),
        walmart_channel_type: Type.Optional(Type.String()),
        squarespace_api_key: Type.Optional(Type.String()),
        hybris_client_id: Type.Optional(Type.String()),
        hybris_client_secret: Type.Optional(Type.String()),
        hybris_username: Type.Optional(Type.String()),
        hybris_password: Type.Optional(Type.String()),
        hybris_websites: Type.Optional(Type.Array(Type.String())),
        lightspeed_api_key: Type.Optional(Type.String()),
        lightspeed_api_secret: Type.Optional(Type.String()),
        commercehq_api_key: Type.Optional(Type.String()),
        commercehq_api_password: Type.Optional(Type.String()),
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
