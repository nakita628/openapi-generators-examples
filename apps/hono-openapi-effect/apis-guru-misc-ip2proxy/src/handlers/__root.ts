import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    description: 'Check if an IP address is proxy',
    responses: {
      '200': {
        content: {
          'text/html; charset=UTF-8': {
            examples: {
              '0': {
                value:
                  '{"response": "","countryCode": "","countryName": "","regionName": "","cityName": "","isp": "","domain": "","usageType":"","asn":"","as": "","lastSeen": "","proxyType":"","isProxy": "","threat": "","provider": ""}',
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'Get response from IP2Proxy',
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        package: Schema.optionalKey(Schema.String),
        ip: Schema.String,
        format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
        key: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
