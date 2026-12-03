import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'

export const v1Handler = new Hono()
  .post(
    '/v1/order/feedback',
    describeRoute({
      description: 'Feedback the status of an order transaction.',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                '0': { value: '{"fraudlabspro_error_code":"","fraudlabspro_message":""}' },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Feedback order response',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          key: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          action: Schema.Literals(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/order/screen',
    describeRoute({
      description: 'Screen order for payment fraud.',
      responses: {
        '200': {
          content: {
            'application/json; charset=utf-8': {
              examples: {
                '0': {
                  value:
                    '{"is_country_match":"","is_high_risk_country":"","distance_in_km":"-","distance_in_mile":"-","ip_country":"","ip_continent":"","ip_region":"","ip_city":"","ip_latitude":"","ip_longitude":"","ip_timezone":"","ip_elevation":"","ip_domain":"","ip_mobile_mnc":"","ip_mobile_mcc":"","ip_mobile_brand":"","ip_netspeed":"","ip_isp_name":"","ip_usage_type":"","is_free_email":"","is_new_domain_name":"","is_domain_exists":"","is_proxy_ip_address":"","is_bin_found":"","is_bin_country_match":"","is_bin_name_match":"","is_bin_phone_match":"","is_bin_prepaid":"","is_address_ship_forward":"NA","is_bill_ship_city_match":"","is_bill_ship_state_match":"","is_bill_ship_country_match":"","is_bill_ship_postal_match":"","is_ship_address_blacklist":"","is_phone_blacklist":"","is_ip_blacklist":"","is_email_blacklist":"","is_credit_card_blacklist":"","is_device_blacklist":"","is_user_blacklist":"","is_high_risk_username_password":"","is_export_controlled_country":"","is_malware_exploit":"","user_order_id":"","user_order_memo":"","fraudlabspro_score":0,"fraudlabspro_distribution":0,"fraudlabspro_status":"","fraudlabspro_id":"NA","fraudlabspro_version":"1.5.0","fraudlabspro_error_code":"","fraudlabspro_message":"","fraudlabspro_credits":"0"}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
            },
          },
          description: 'Screen order response',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ip: Schema.String,
          key: Schema.String,
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          last_name: Schema.optionalKey(Schema.String),
          first_name: Schema.optionalKey(Schema.String),
          bill_addr: Schema.optionalKey(Schema.String),
          bill_city: Schema.optionalKey(Schema.String),
          bill_state: Schema.optionalKey(Schema.String),
          bill_country: Schema.optionalKey(Schema.String),
          bill_zip_code: Schema.optionalKey(Schema.String),
          ship_addr: Schema.optionalKey(Schema.String),
          ship_city: Schema.optionalKey(Schema.String),
          ship_state: Schema.optionalKey(Schema.String),
          ship_country: Schema.optionalKey(Schema.String),
          ship_zip_code: Schema.optionalKey(Schema.String),
          email_domain: Schema.optionalKey(Schema.String),
          user_phone: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(Schema.String),
          email_hash: Schema.optionalKey(Schema.String),
          username_hash: Schema.optionalKey(Schema.String),
          password_hash: Schema.optionalKey(Schema.String),
          bin_no: Schema.optionalKey(Schema.String),
          card_hash: Schema.optionalKey(Schema.String),
          avs_result: Schema.optionalKey(Schema.String),
          cvv_result: Schema.optionalKey(Schema.String),
          user_order_id: Schema.optionalKey(Schema.String),
          user_order_memo: Schema.optionalKey(Schema.String),
          amount: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          quantity: Schema.optionalKey(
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
          currency: Schema.optionalKey(Schema.String),
          department: Schema.optionalKey(Schema.String),
          payment_mode: Schema.optionalKey(Schema.String),
          flp_checksum: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
