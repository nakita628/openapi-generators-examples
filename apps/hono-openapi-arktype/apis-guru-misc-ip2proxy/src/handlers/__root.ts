import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
            schema: resolver(type('string')),
          },
        },
        description: 'Get response from IP2Proxy',
      },
    },
  }),
  validator(
    'query',
    type({ 'package?': 'string', ip: 'string', 'format?': "'json' | 'xml'", key: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
