import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: "Geolocate user's location information via IP address",
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              '0': {
                value:
                  '{"ip":"8.8.8.8","country_code":"US","country_name":"United States of America","region_name":"California","city_name":"Mountain View","latitude":37.405992,"longitude":-122.078515,"zip_code":"94043","time_zone":"-07:00","asn":"15169","as":"Google LLC","isp":"Google LLC","domain":"google.com","net_speed":"T1","idd_code":"1","area_code":"650","weather_station_code":"USCA0746","weather_station_name":"Mountain View","mcc":"-","mnc":"-","mobile_brand":"-","elevation":32,"usage_type":"DCH","address_type":"Anycast","continent":{"name":"North America","code":"NA","hemisphere":["north","west"],"translation":{"lang":"ko","value":"북아메리카"}},"country":{"name":"United States of America","alpha3_code":"USA","numeric_code":840,"demonym":"Americans","flag":"https://cdn.ip2location.io/assets/img/flags/us.png","capital":"Washington, D.C.","total_area":9826675,"population":331002651,"currency":{"code":"USD","name":"United States Dollar","symbol":"$"},"language":{"code":"EN","name":"English"},"tld":"us","translation":{"lang":"ko","value":"미국"}},"region":{"name":"California","code":"US-CA","translation":{"lang":"ko","value":"캘리포니아주"}},"city":{"name":"Mountain View","translation":{"lang":null,"value":null}},"time_zone_info":{"olson":"America/Los_Angeles","current_time":"2022-05-09T23:37:36-07:00","gmt_offset":-25200,"is_dst":true,"sunrise":"06:03","sunset":"20:06"},"geotargeting":{"metro":"807"},"ads_category":"IAB19","ads_category_name":"Technology & Computing","is_proxy":false,"proxy":{"last_seen":9,"proxy_type":"DCH","threat":"-","provider":"-"}}',
              },
            },
          },
        },
        description: 'Get response from IP lookup',
      },
    },
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        key: Type.String(),
        ip: Type.String({ examples: ['8.8.8.8'] }),
        format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('xml')])),
        lang: Type.Optional(
          Type.Union([
            Type.Literal('ar'),
            Type.Literal('cs'),
            Type.Literal('da'),
            Type.Literal('de'),
            Type.Literal('en'),
            Type.Literal('es'),
            Type.Literal('et'),
            Type.Literal('fi'),
            Type.Literal('fr'),
            Type.Literal('ga'),
            Type.Literal('it'),
            Type.Literal('ja'),
            Type.Literal('ko'),
            Type.Literal('ms'),
            Type.Literal('nl'),
            Type.Literal('pt'),
            Type.Literal('ru'),
            Type.Literal('sv'),
            Type.Literal('tr'),
            Type.Literal('vi'),
            Type.Literal('zh-cn'),
            Type.Literal('zh-tw'),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
