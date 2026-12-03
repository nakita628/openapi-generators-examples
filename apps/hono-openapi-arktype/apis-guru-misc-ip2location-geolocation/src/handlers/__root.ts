import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
            schema: resolver(type('string')),
          },
        },
        description: 'Get response from IP lookup',
      },
    },
  }),
  validator(
    'query',
    type({
      'package?': type.enumerated(
        'WS1',
        'WS2',
        'WS3',
        'WS4',
        'WS5',
        'WS6',
        'WS7',
        'WS8',
        'WS9',
        'WS10',
        'WS11',
        'WS12',
        'WS13',
        'WS14',
        'WS15',
        'WS16',
        'WS17',
        'WS18',
        'WS19',
        'WS20',
        'WS21',
        'WS22',
        'WS23',
        'WS24',
        'WS25',
      ),
      'addon?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'continent' | 'country' | 'region' | 'city' | 'geotargeting' | 'country_groupings' | 'time_zone_info'",
        ).array(),
      ),
      ip: 'string',
      'format?': "'json' | 'xml'",
      'lang?': type.enumerated(
        'ar',
        'cs',
        'da',
        'de',
        'en',
        'es',
        'et',
        'fi',
        'fr',
        'ga',
        'it',
        'ja',
        'ko',
        'ms',
        'nl',
        'pt',
        'ru',
        'sv',
        'tr',
        'vi',
        'zh-cn',
        'zh-tw',
      ),
      key: 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
