import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { InlineResponse200Schema } from '../components'

export const v1Handler = new Hono().get(
  '/v1/',
  describeRoute({
    description: 'Retrieve the location of an IP address',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              '0': {
                value:
                  '{"ip_address":"195.154.25.40","city":"Paris","city_geoname_id":2988507,"region":"Île-de-France","region_iso_code":"IDF","region_geoname_id":3012874,"postal_code":"75008","country":"France","country_code":"FR","country_geoname_id":3017382,"country_is_eu":true,"continent":"Europe","continent_code":"EU","continent_geoname_id":6255148,"longitude":2.4075,"latitude":48.8323,"security":{"is_vpn":false},"timezone":{"name":"Europe/Paris","abbreviation":"CEST","gmt_offset":2,"current_time":"15:42:18","is_dst":true},"flag":{"emoji":"<ë<÷","unicode":"U+1F1EB U+1F1F7","png":"https://static.abstractapi.com/country-flags/FR_flag.png","svg":"https://static.abstractapi.com/country-flags/FR_flag.svg"},"currency":{"currency_name":"Euros","currency_code":"EUR"},"connection":{"autonomous_system_number":12876,"autonomous_system_organization":"Online S.a.s.","connection_type":"Corporate","isp_name":"Online S.A.S.","organization_name":"ONLINE"}}',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(InlineResponse200Schema)),
          },
        },
        description: 'Location of geolocated IP',
      },
    },
    servers: [{ url: 'https://ipgeolocation.abstractapi.com' }],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.String,
        ip_address: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['195.154.25.40'] }),
        ),
        fields: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['country,city,timezone'] }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
