import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              schema: resolver(type('string')),
            },
          },
          description: 'Feedback order response',
        },
      },
    }),
    validator(
      'query',
      type({
        id: 'string',
        key: 'string',
        'format?': "'json' | 'xml'",
        action: "'APPROVE' | 'REJECT' | 'REJECT_BLACKLIST'",
        'notes?': 'string',
      }),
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
              schema: resolver(type('string')),
            },
          },
          description: 'Screen order response',
        },
      },
    }),
    validator(
      'query',
      type({
        ip: 'string',
        key: 'string',
        'format?': "'json' | 'xml'",
        'last_name?': 'string',
        'first_name?': 'string',
        'bill_addr?': 'string',
        'bill_city?': 'string',
        'bill_state?': 'string',
        'bill_country?': 'string',
        'bill_zip_code?': 'string',
        'ship_addr?': 'string',
        'ship_city?': 'string',
        'ship_state?': 'string',
        'ship_country?': 'string',
        'ship_zip_code?': 'string',
        'email_domain?': 'string',
        'user_phone?': 'string',
        'email?': 'string',
        'email_hash?': 'string',
        'username_hash?': 'string',
        'password_hash?': 'string',
        'bin_no?': 'string',
        'card_hash?': 'string',
        'avs_result?': 'string',
        'cvv_result?': 'string',
        'user_order_id?': 'string',
        'user_order_memo?': 'string',
        'amount?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'currency?': 'string',
        'department?': 'string',
        'payment_mode?': 'string',
        'flp_checksum?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
