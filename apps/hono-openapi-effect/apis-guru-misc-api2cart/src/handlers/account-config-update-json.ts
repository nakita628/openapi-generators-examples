import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  result: Schema.optionalKey(
                    Schema.Struct({
                      updated_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }),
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
    security: [{ api_key: [], store_key: [] }],
    tags: ['account'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
