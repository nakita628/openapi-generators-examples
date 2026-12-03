import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const statisticsHandler = new Hono()
  .get(
    '/statistics/sms',
    describeRoute({
      description: '',
      operationId: 'Get SMS Statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      stat: [
                        {
                          bounced: { count: 0 },
                          date: 1434412800,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1434499200,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1434585600,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1434672000,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1434758400,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1434844800,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1434931200,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435017600,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435104000,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435190400,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435276800,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435363200,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435449600,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435536000,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435622400,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435708800,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435795200,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435881600,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1435968000,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436054400,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436140800,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436227200,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436313600,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436400000,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436486400,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436572800,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436659200,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436745600,
                          inbound: { count: 0 },
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436832000,
                          inbound: { count: 0 },
                          outbound: { count: 49, price: 3.43 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1436918400,
                          inbound: { count: 0 },
                          outbound: { count: 83, price: 5.81 },
                        },
                      ],
                      total: {
                        bounced: { count: 0 },
                        inbound: { count: 0 },
                        outbound: { count: 132, price: 9.24 },
                      },
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get SMS Statistics',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/statistics/voice',
    describeRoute({
      description: '',
      operationId: 'Get Voice Statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      currency: {
                        currency_name_long: 'US Dollars',
                        currency_name_short: 'USD',
                        currency_prefix_c: '¢',
                        currency_prefix_d: '$',
                      },
                      stats: [
                        {
                          bounced: { count: 0 },
                          date: 1441065600,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441152000,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441238400,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441324800,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441411200,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441497600,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441584000,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441670400,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441756800,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441843200,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1441929600,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442016000,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442102400,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442188800,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442275200,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442361600,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442448000,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442534400,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442620800,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442707200,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442793600,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442880000,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1442966400,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443052800,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443139200,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443225600,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443312000,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443398400,
                          outbound: { count: 0, price: 0 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443484800,
                          outbound: { count: 4, price: 0.6600252 },
                        },
                        {
                          bounced: { count: 0 },
                          date: 1443571200,
                          outbound: { count: 0, price: 0 },
                        },
                      ],
                      total: { bounced: { count: 0 }, outbound: { count: 4, price: 0.6600252 } },
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your statistics.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Voice Statistics',
      tags: ['Statistics'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
