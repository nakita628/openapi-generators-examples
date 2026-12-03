import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
            schema: resolver(v.string()),
          },
        },
        description: 'Get response from IP2Proxy',
      },
    },
  }),
  validator(
    'query',
    v.object({
      package: v.optional(v.string()),
      ip: v.string(),
      format: v.optional(v.picklist(['json', 'xml'])),
      key: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
