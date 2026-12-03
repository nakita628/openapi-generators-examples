import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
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
    description: 'Get geolocation information via IP address',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              '0': {
                value:
                  '{"country_code":"","country_name":"","region_name":"","city_name":"","latitude":"","longitude":"","zip_code":"","time_zone":"","isp":"","domain":"","net_speed":"","idd_code":"","area_code":"","weather_station_code":"","weather_station_name":"","mcc":"","mnc":"","mobile_brand":"","elevation":"","usage_type":"","address_type":"","category":"","category_name":"","continent":{"name":"","code":"","hemisphere":"","translations":""},"country":{"name":"","alpha3_code":"","numeric_code":"","demonym":"","flag":"","capital":"","total_area":"","population":"","currency":"{"code":"","name":"","symbol":""}","language":"{"code":"","name":""}"","idd_code":"","tld":"","translations":""},"region":{"name":"","code":"","translations":""},"city":{"name":"","translations":"[]"},"geotargeting":{"metro": ""},"country_groupings":{"acronym":"","name": ""},"time_zone_info":{"olson":"","current_time":"","gmt_offset":"","is_dst":"","sunrise":"","sunset":""}}',
              },
            },
            schema: resolver(toStandardSchemaV1(Type.String())),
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
        package: Type.Optional(
          Type.Union([
            Type.Literal('WS1'),
            Type.Literal('WS2'),
            Type.Literal('WS3'),
            Type.Literal('WS4'),
            Type.Literal('WS5'),
            Type.Literal('WS6'),
            Type.Literal('WS7'),
            Type.Literal('WS8'),
            Type.Literal('WS9'),
            Type.Literal('WS10'),
            Type.Literal('WS11'),
            Type.Literal('WS12'),
            Type.Literal('WS13'),
            Type.Literal('WS14'),
            Type.Literal('WS15'),
            Type.Literal('WS16'),
            Type.Literal('WS17'),
            Type.Literal('WS18'),
            Type.Literal('WS19'),
            Type.Literal('WS20'),
            Type.Literal('WS21'),
            Type.Literal('WS22'),
            Type.Literal('WS23'),
            Type.Literal('WS24'),
            Type.Literal('WS25'),
          ]),
        ),
        addon: Type.Optional(
          Type.Array(
            Type.Union([
              Type.Literal('continent'),
              Type.Literal('country'),
              Type.Literal('region'),
              Type.Literal('city'),
              Type.Literal('geotargeting'),
              Type.Literal('country_groupings'),
              Type.Literal('time_zone_info'),
            ]),
            { examples: ['continent,country'] },
          ),
        ),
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
        key: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
