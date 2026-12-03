import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
            schema: resolver(z.string()),
          },
        },
        description: 'Get response from IP2Proxy',
      },
    },
  }),
  validator(
    'query',
    z.object({
      package: z.string().exactOptional(),
      ip: z.string(),
      format: z.enum(['json', 'xml']).exactOptional(),
      key: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
