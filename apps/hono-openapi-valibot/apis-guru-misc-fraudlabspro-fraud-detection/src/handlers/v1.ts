import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              schema: resolver(v.string()),
            },
          },
          description: 'Feedback order response',
        },
      },
    }),
    validator(
      'query',
      v.object({
        id: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        action: v.picklist(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
        notes: v.optional(v.string()),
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
              schema: resolver(v.string()),
            },
          },
          description: 'Screen order response',
        },
      },
    }),
    validator(
      'query',
      v.object({
        ip: v.string(),
        key: v.string(),
        format: v.optional(v.picklist(['json', 'xml'])),
        last_name: v.optional(v.string()),
        first_name: v.optional(v.string()),
        bill_addr: v.optional(v.string()),
        bill_city: v.optional(v.string()),
        bill_state: v.optional(v.string()),
        bill_country: v.optional(v.string()),
        bill_zip_code: v.optional(v.string()),
        ship_addr: v.optional(v.string()),
        ship_city: v.optional(v.string()),
        ship_state: v.optional(v.string()),
        ship_country: v.optional(v.string()),
        ship_zip_code: v.optional(v.string()),
        email_domain: v.optional(v.string()),
        user_phone: v.optional(v.string()),
        email: v.optional(v.string()),
        email_hash: v.optional(v.string()),
        username_hash: v.optional(v.string()),
        password_hash: v.optional(v.string()),
        bin_no: v.optional(v.string()),
        card_hash: v.optional(v.string()),
        avs_result: v.optional(v.string()),
        cvv_result: v.optional(v.string()),
        user_order_id: v.optional(v.string()),
        user_order_memo: v.optional(v.string()),
        amount: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        currency: v.optional(v.string()),
        department: v.optional(v.string()),
        payment_mode: v.optional(v.string()),
        flp_checksum: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
