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
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Feedback order response',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.String(),
          key: Type.String(),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          action: Type.Union([
            Type.Literal('APPROVE'),
            Type.Literal('REJECT'),
            Type.Literal('REJECT_BLACKLIST'),
          ]),
          notes: Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.String())),
            },
          },
          description: 'Screen order response',
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ip: Type.String(),
          key: Type.String(),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
          last_name: Type.Optional(Type.String()),
          first_name: Type.Optional(Type.String()),
          bill_addr: Type.Optional(Type.String()),
          bill_city: Type.Optional(Type.String()),
          bill_state: Type.Optional(Type.String()),
          bill_country: Type.Optional(Type.String()),
          bill_zip_code: Type.Optional(Type.String()),
          ship_addr: Type.Optional(Type.String()),
          ship_city: Type.Optional(Type.String()),
          ship_state: Type.Optional(Type.String()),
          ship_country: Type.Optional(Type.String()),
          ship_zip_code: Type.Optional(Type.String()),
          email_domain: Type.Optional(Type.String()),
          user_phone: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          email_hash: Type.Optional(Type.String()),
          username_hash: Type.Optional(Type.String()),
          password_hash: Type.Optional(Type.String()),
          bin_no: Type.Optional(Type.String()),
          card_hash: Type.Optional(Type.String()),
          avs_result: Type.Optional(Type.String()),
          cvv_result: Type.Optional(Type.String()),
          user_order_id: Type.Optional(Type.String()),
          user_order_memo: Type.Optional(Type.String()),
          amount: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          quantity: Type.Optional(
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
          currency: Type.Optional(Type.String()),
          department: Type.Optional(Type.String()),
          payment_mode: Type.Optional(Type.String()),
          flp_checksum: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
