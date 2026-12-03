import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              schema: resolver(z.string()),
            },
          },
          description: 'Feedback order response',
        },
      },
    }),
    validator(
      'query',
      z.object({
        id: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        action: z.enum(['APPROVE', 'REJECT', 'REJECT_BLACKLIST']),
        notes: z.string().exactOptional(),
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
              schema: resolver(z.string()),
            },
          },
          description: 'Screen order response',
        },
      },
    }),
    validator(
      'query',
      z.object({
        ip: z.string(),
        key: z.string(),
        format: z.enum(['json', 'xml']).exactOptional(),
        last_name: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        bill_addr: z.string().exactOptional(),
        bill_city: z.string().exactOptional(),
        bill_state: z.string().exactOptional(),
        bill_country: z.string().exactOptional(),
        bill_zip_code: z.string().exactOptional(),
        ship_addr: z.string().exactOptional(),
        ship_city: z.string().exactOptional(),
        ship_state: z.string().exactOptional(),
        ship_country: z.string().exactOptional(),
        ship_zip_code: z.string().exactOptional(),
        email_domain: z.string().exactOptional(),
        user_phone: z.string().exactOptional(),
        email: z.string().exactOptional(),
        email_hash: z.string().exactOptional(),
        username_hash: z.string().exactOptional(),
        password_hash: z.string().exactOptional(),
        bin_no: z.string().exactOptional(),
        card_hash: z.string().exactOptional(),
        avs_result: z.string().exactOptional(),
        cvv_result: z.string().exactOptional(),
        user_order_id: z.string().exactOptional(),
        user_order_memo: z.string().exactOptional(),
        amount: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        department: z.string().exactOptional(),
        payment_mode: z.string().exactOptional(),
        flp_checksum: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
