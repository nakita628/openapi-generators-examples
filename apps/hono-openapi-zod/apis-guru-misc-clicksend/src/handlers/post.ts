import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const postHandler = new Hono()
  .get(
    '/post/direct-mail/campaigns',
    describeRoute({
      description: 'Get list of direct mail campaigns.',
      operationId: 'List Direct Mail Campaigns',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 3,
                      data: [
                        {
                          _areas: [
                            {
                              campaign_id: 34,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 34,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 34,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 34,
                          custom_string: null,
                          date_added: 1477040355,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 35,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 35,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 35,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 35,
                          custom_string: null,
                          date_added: 1477040625,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [],
                          _total_quantity: 0,
                          campaign_id: 37,
                          custom_string: null,
                          date_added: 1477040829,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 38,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 38,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 38,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 38,
                          custom_string: null,
                          date_added: 1477040843,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 39,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 39,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 39,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 39,
                          custom_string: null,
                          date_added: 1477275714,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 40,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 40,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 40,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 40,
                          custom_string: 'Custom String',
                          date_added: 1477275760,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 42,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 42,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 42,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 42,
                          custom_string: 'Custom String',
                          date_added: 1477276756,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 43,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 43,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 43,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 43,
                          custom_string: 'Custom String',
                          date_added: 1477276830,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 49,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 49,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 49,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 49,
                          custom_string: 'Custom String',
                          date_added: 1477279662,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 51,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 51,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 51,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 51,
                          custom_string: 'Custom String',
                          date_added: 1477279949,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 52,
                              location_id: 1,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 52,
                              location_id: 2,
                              price: null,
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 52,
                              location_id: 3,
                              price: null,
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 52,
                          custom_string: 'Custom String',
                          date_added: 1477280021,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 53,
                              location_id: 1,
                              price: '222.00',
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 53,
                              location_id: 2,
                              price: '222.00',
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 53,
                              location_id: 3,
                              price: '111.00',
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 53,
                          custom_string: 'Custom String',
                          date_added: 1477280780,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 54,
                              location_id: 1,
                              price: '222.00',
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 54,
                              location_id: 2,
                              price: '222.00',
                              quantity: 100,
                              status: null,
                            },
                            {
                              campaign_id: 54,
                              location_id: 3,
                              price: '111.00',
                              quantity: 50,
                              status: null,
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 54,
                          custom_string: 'Custom String',
                          date_added: 1477281977,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: null,
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 55,
                              location_id: 1,
                              price: '222.00',
                              quantity: 100,
                              status: 'Queued',
                            },
                            {
                              campaign_id: 55,
                              location_id: 2,
                              price: '222.00',
                              quantity: 100,
                              status: 'Queued',
                            },
                            {
                              campaign_id: 55,
                              location_id: 3,
                              price: '111.00',
                              quantity: 50,
                              status: 'Queued',
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 55,
                          custom_string: 'Custom String',
                          date_added: 1477284216,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477032023,
                          status: 'Queued',
                          user_id: 1,
                        },
                        {
                          _areas: [
                            {
                              campaign_id: 56,
                              location_id: 1,
                              price: '222.00',
                              quantity: 100,
                              status: 'Scheduled',
                            },
                            {
                              campaign_id: 56,
                              location_id: 2,
                              price: '222.00',
                              quantity: 100,
                              status: 'Scheduled',
                            },
                            {
                              campaign_id: 56,
                              location_id: 3,
                              price: '111.00',
                              quantity: 50,
                              status: 'Scheduled',
                            },
                          ],
                          _total_quantity: '250',
                          campaign_id: 56,
                          custom_string: 'Custom String',
                          date_added: 1477284517,
                          message_id: null,
                          name: 'My Campaign',
                          schedule: 1477384503,
                          status: 'Scheduled',
                          user_id: 1,
                        },
                      ],
                      from: 31,
                      last_page: 5,
                      next_page_url:
                        'https://rest.clicksend.com/v3/post/direct-mail/campaigns?page=4',
                      per_page: 15,
                      prev_page_url:
                        'https://rest.clicksend.com/v3/post/direct-mail/campaigns?page=2',
                      to: 45,
                      total: 69,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your results.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List Direct Mail Campaigns',
      tags: ['Post Direct Mail'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/direct-mail/campaigns/price',
    describeRoute({
      description: 'Calculate direct mail campaign price.',
      operationId: 'Calculate Direct Mail Campaign Price',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      currency: {
                        currency_name_long: 'British Pounds',
                        currency_name_short: 'GBP',
                        currency_prefix_c: 'p',
                        currency_prefix_d: 'Â£',
                      },
                      data: {
                        _areas: [
                          {
                            campaign_id: null,
                            country_code: 'AU',
                            country_name: 'Australia',
                            location_id: 22,
                            place_name: 'AUSTRALIA',
                            postal_code: '1234',
                            price: 133.2,
                            quantity: 12,
                            status: 'Queued',
                          },
                          {
                            campaign_id: null,
                            country_code: 'GB',
                            country_name: 'United Kingdom',
                            location_id: 21,
                            place_name: 'CANDELARIA',
                            postal_code: '1234',
                            price: 11.1,
                            quantity: 10,
                            status: 'Queued',
                          },
                          {
                            campaign_id: null,
                            country_code: 'GB',
                            country_name: 'United Kingdom',
                            location_id: 21,
                            place_name: 'CANDELARIA',
                            postal_code: '1234',
                            price: 11.1,
                            quantity: 10,
                            status: 'Queued',
                          },
                        ],
                        custom_string: 'Custom String',
                        date_added: 1478141522,
                        file_name: '79483D26-D9E3-4051-93BB-2B9AFC612F52.pdf',
                        message_id: 'C45638E1-62A9-4A31-AABF-E30957151BC5',
                        name: 'My Campaign',
                        schedule: 1478141522,
                        size: 'A5',
                        source: 'My Source.rest.v3',
                        status: 'Queued',
                        user_id: 1,
                      },
                      total_price: 155.4,
                      total_quantity: 32,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New direct mail campaign created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Calculate Direct Mail Campaign Price',
      tags: ['Post Direct Mail'],
    }),
    validator(
      'json',
      z
        .object({
          areas: z
            .array(z.any())
            .meta({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            })
            .exactOptional(),
          file_urls: z
            .array(z.any())
            .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
          name: z.string().meta({ description: 'Campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              areas: [
                { location_id: 22, quantity: 12 },
                { location_id: 21, quantity: 10 },
                { location_id: 21, quantity: 10 },
              ],
              custom_string: 'Custom String',
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://rest.clicksend.com/files/F3CA1167-381B-47FE-A146-3DF87BE7EEC2.pdf',
              ],
              name: 'My Campaign',
              schedule: 1477384503,
              size: 'A5',
              source: 'My Source',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/direct-mail/campaigns/send',
    describeRoute({
      description: 'Create new direct mail campaign.',
      operationId: 'Create New Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      currency: {
                        currency_name_long: 'British Pounds',
                        currency_name_short: 'GBP',
                        currency_prefix_c: 'p',
                        currency_prefix_d: 'Â£',
                      },
                      data: {
                        _areas: [
                          {
                            campaign_id: 80,
                            location_id: 22,
                            price: '222.00',
                            status: 'Scheduled',
                          },
                          { campaign_id: 80, location_id: 21, price: '22.20', status: 'Scheduled' },
                          { campaign_id: 80, location_id: 21, price: '22.20', status: 'Scheduled' },
                        ],
                        campaign_id: 80,
                        custom_string: 'Custom String',
                        date_added: 1477291825,
                        name: 'My Campaign',
                        schedule: 1477384503,
                        status: 'Scheduled',
                        user_id: 1,
                      },
                      total_price: 266.4,
                      total_quantity: 30,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New direct mail campaign created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create New Campaign',
      tags: ['Post Direct Mail'],
    }),
    validator(
      'json',
      z
        .object({
          areas: z
            .array(z.any())
            .meta({
              description:
                'List of location where you want to send your campaign, and the quantity per location.',
            })
            .exactOptional(),
          file_urls: z
            .array(z.any())
            .meta({ description: 'Campaign file urls. You can submit max 2 file urls.' }),
          name: z.string().meta({ description: 'Campaign name.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          size: z.string().meta({ description: 'Campaign file size. It can be A5 or DL.' }),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              areas: [
                { location_id: 1, quantity: 100 },
                { location_id: 2, quantity: 100 },
                { location_id: 3, quantity: 50 },
              ],
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              name: 'My Campaign',
              schedule: 1477032023,
              size: 'A5',
              source: 'wordpress',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/direct-mail/locations/search/:country/?q=:query',
    describeRoute({
      description: '',
      operationId: 'Search Locations',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          accuracy: 6,
                          admin_code1: '',
                          admin_code2: '',
                          admin_code3: '',
                          admin_name1: '',
                          admin_name2: '',
                          admin_name3: '',
                          country_code: 'AD',
                          latitude: '42.583300',
                          location_id: 1,
                          longitude: '1.666700',
                          place_name: 'Canillo',
                          postal_code: 'AD100',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 1,
                      total: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: "Here's your result.",
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Search Locations',
      tags: ['Post Direct Mail'],
    }),
    validator('param', z.object({ country: z.string(), query: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/detect-address',
    describeRoute({
      description:
        "The `detect-address` endpoint accepts either a letter in PDF format or an address string and attempts to convert it to a standard address format. Note that the PDF should be in standard address format, having the recipient's name and address listed at the top.\n\nThe endpoint accepts two types of data:\n1. A PDF file in `base64` encoding. In this case, submit the `base64`-encoded PDF file contents in the `content` field of the request body.\n2. An address string. In this case, submit the address in a string using the `address` field of the request body.",
      operationId: 'Detect Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      address_city: 'Perth',
                      address_country: 'AU',
                      address_line_1: '123 Main Street',
                      address_line_2: '',
                      address_name: 'John Doe',
                      address_postal_code: '6000',
                      address_state: 'WA',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your result.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Detect Address',
      tags: ['Post Address Detection'],
    }),
    validator(
      'json',
      z.union([
        z
          .object({
            content: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          })
          .meta({ examples: [{ content: 'Q29udGVudHMgb2YgZmlsZQ==' }] }),
        z
          .object({
            address: z.string().meta({ description: 'Your file contents encoded in `base64`.' }),
          })
          .meta({ examples: [{ address: 'John Doe, 123 Main Street, Perth WA 6000' }] }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/letters/history',
    describeRoute({
      description: '',
      operationId: 'Get Post Letter History',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '130 Scheuvront Drive',
                          address_line_2: null,
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          colour: 0,
                          custom_string: null,
                          date_added: 1447642486,
                          duplex: 0,
                          list_id: null,
                          message_id: '7C0CF79F-F6E0-471D-8CC8-D7AB34A4D423',
                          post_pages: 1,
                          post_price: '1.100000',
                          return_address_id: 4,
                          schedule: null,
                          source: null,
                          status: 'Queued:Stamped',
                          status_code: '',
                          status_text: '',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '130 Scheuvront Drive',
                          address_line_2: null,
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          colour: 0,
                          custom_string: null,
                          date_added: 1447645676,
                          duplex: 0,
                          list_id: null,
                          message_id: 'D7E64413-EE22-4E75-9D7D-1653AE5625CB',
                          post_pages: 1,
                          post_price: '1.100000',
                          return_address_id: 4,
                          schedule: null,
                          source: null,
                          status: 'Queued:Stamped',
                          status_code: '',
                          status_text: '',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '130 Scheuvront Drive',
                          address_line_2: null,
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          colour: 0,
                          custom_string: null,
                          date_added: 1447742914,
                          duplex: 0,
                          list_id: null,
                          message_id: '0AE161A5-8054-4E4C-B4CC-82E1CAE25D92',
                          post_pages: 1,
                          post_price: '1.100000',
                          return_address_id: 4,
                          schedule: null,
                          source: null,
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '130 Scheuvront Drive',
                          address_line_2: null,
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          colour: 0,
                          custom_string: null,
                          date_added: 1447745108,
                          duplex: 0,
                          list_id: null,
                          message_id: 'F18B4ECD-7508-4694-814C-BC87028A8AAE',
                          post_pages: 1,
                          post_price: '1.100000',
                          return_address_id: 4,
                          schedule: null,
                          source: null,
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '130 Scheuvront Drive',
                          address_line_2: null,
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          colour: 0,
                          custom_string: null,
                          date_added: 1447745144,
                          duplex: 0,
                          list_id: null,
                          message_id: '8849F629-F9DB-499E-B084-5088399A51E9',
                          post_pages: 1,
                          post_price: '1.100000',
                          return_address_id: 4,
                          schedule: null,
                          source: null,
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '130 Scheuvront Drive',
                          address_line_2: null,
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          colour: 0,
                          custom_string: null,
                          date_added: 1447745652,
                          duplex: 0,
                          list_id: null,
                          message_id: '3095F46F-8ED2-49A2-B4CC-DC20786A6209',
                          post_pages: 1,
                          post_price: '1.100000',
                          return_address_id: 4,
                          schedule: null,
                          source: null,
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 6,
                      total: 6,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your history.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Post Letter History',
      tags: ['Post Letter'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/letters/history/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export Post Letter History',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      url: 'https://rest.clicksend.com/files/22D55AF9-6CF0-476D-A8B3-82A998FD2738?filename=export.csv',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Download your file here.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Export Post Letter History',
      tags: ['Post Letter'],
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/price',
    describeRoute({
      description: '',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      recipients: [
                        {
                          address_city: 'DENVER',
                          address_country: 'AU',
                          address_line_1: '131',
                          address_line_2: 'Scheuvront Drive',
                          address_name: 'John Smith',
                          address_postal_code: '80202',
                          address_state: 'CO',
                          date_added: 1449662203,
                          message_id: '06FAD39C-78FD-4D2F-B606-9846D1979F35',
                          post_pages: 3,
                          post_price: '1.8700',
                          priority_post: 0,
                          return_address_id: 1,
                          schedule: 1449573604,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                      ],
                      total_cost: 1,
                      total_price: 1.87,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are some results.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Calculate Price',
      tags: ['Post Letter'],
    }),
    validator(
      'json',
      z
        .object({
          colour: z.number().meta({ description: 'Is it in colored?' }).exactOptional(),
          duplex: z.number().meta({ description: 'Is it in duplex?' }).exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          priority_post: z
            .number()
            .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
            .exactOptional(),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
          template_used: z
            .number()
            .meta({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              colour: 1,
              duplex: 0,
              file_url: 'http://yourdomain.com/file.pdf',
              priority_post: 0,
              recipients: [
                {
                  address_city: 'CITY',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: 'Address 2',
                  address_name: 'My Home Address',
                  address_postal_code: 123456,
                  address_state: 'State',
                  custom_string: 'Custom kn0ChLhwn6',
                  return_address_id: 1,
                  schedule: 1449573604,
                },
              ],
              template_used: 1,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/letters/send',
    describeRoute({
      description:
        "**Supported File Types**\nWe support `pdf`, `docx` and `doc` files. Contact us to add support for any other file type. If you're using `docx` or `doc` files, you'll need to convert the file first using our uploads endpoint with the querystring parameter `convert=post` e.g. `POST /uploads?convert=post`. This will return a URL to the converted pdf file that can be used in the `/post/letters/send` endpoint.\n\n**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a `pdf` document. For example, you might generate the `pdf` on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/letters/send` endpoint.",
      operationId: 'Send Post Letter',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      queued_count: 1,
                      recipients: [
                        {
                          _api_username: 'my_api_username',
                          _file_url: 'http://yourdomain.com/file.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          colour: 1,
                          custom_string: 'kn0ChLhwn6',
                          date_added: 1459131623,
                          duplex: 0,
                          message_id: 'A00A1066-BBAE-432B-9B2D-E88969B12C46',
                          post_pages: 7,
                          post_price: '13.4200',
                          priority_post: 0,
                          return_address_id: 1,
                          schedule: 1449573604,
                          source: '.rest.v3',
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                      ],
                      total_count: 1,
                      total_price: 13.42,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Letters queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send Post Letter',
      tags: ['Post Letter'],
    }),
    validator(
      'json',
      z
        .object({
          colour: z
            .number()
            .meta({ description: 'Is it in colour? 0 = Black and White, 1 = Colour.' })
            .exactOptional(),
          duplex: z
            .number()
            .meta({ description: 'Is it in duplex? 0 = Simplex, 1 = Duplex.' })
            .exactOptional(),
          file_url: z.string().meta({ description: 'Your URL to your PDF file.' }),
          priority_post: z
            .number()
            .meta({ description: 'Is it priority? 0 = Not Priority, 1 = Priority.' })
            .exactOptional(),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }).exactOptional(),
          template_used: z
            .number()
            .meta({
              description:
                'Whether you used our template or not ([More Info](http://help.clicksend.com/13996-Post/post-letter-template)).',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              colour: 1,
              duplex: 0,
              file_url: 'http://yourdomain.com/file.pdf',
              priority_post: 0,
              recipients: [
                {
                  address_city: 'CITY',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: 'Address 2',
                  address_name: 'My Home Address',
                  address_postal_code: 123456,
                  address_state: 'State',
                  custom_string: 'Custom kn0ChLhwn6',
                  return_address_id: 1,
                  schedule: 1449573604,
                },
              ],
              template_used: 1,
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/postcards/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export Postcard History',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      url: 'https://rest.clicksend.com/files/705F80D0-D044-4F85-8617-081988B398E5?filename=myexport.csv',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Download your file here.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Export Postcard History',
      tags: ['Postcards'],
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/postcards/history',
    describeRoute({
      description: '',
      operationId: 'Get Postcard History',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/65889986-E306-4309-B229-FD9215EE1013A.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482308357,
                          ip_address: '127.0.0.1',
                          letter_file_name: '65889986-E306-4309-B229-FD9215EE1013A.pdf',
                          list_id: null,
                          message_id: '909D6F4F-FC88-4BB8-AD96-D2F4B3139301',
                          message_id_supplier: '2RXWRVFFG3G8D6TB6V6P6VX7RHR7',
                          post_price: '1.710000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482308357',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/2B306DC3-FD44-488B-92B2-D895934289FCA.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482308357,
                          ip_address: '127.0.0.1',
                          letter_file_name: '2B306DC3-FD44-488B-92B2-D895934289FCA.pdf',
                          list_id: null,
                          message_id: 'E4FBBB5F-9E05-45D8-93AF-2C1A3BFD5284',
                          message_id_supplier: '3HKQX79D2CT6DXDRQVRHPW7GDTM6',
                          post_price: '1.710000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482308357',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/81D66A74-E41A-4C9B-AD51-CC932051F486A.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482308357,
                          ip_address: '127.0.0.1',
                          letter_file_name: '81D66A74-E41A-4C9B-AD51-CC932051F486A.pdf',
                          list_id: null,
                          message_id: '550CB11B-2D75-4851-8E2C-798F67A0BF9D',
                          message_id_supplier: 'B3YCJJRHQ2WD3CJFXKWB4BTFVYW8',
                          post_price: '1.710000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482308357',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/80686068-68A5-42C6-8CD3-DE2FF5914D81A.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 2,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482308357,
                          ip_address: '127.0.0.1',
                          letter_file_name: '80686068-68A5-42C6-8CD3-DE2FF5914D81A.pdf',
                          list_id: null,
                          message_id: '65C65D93-C327-45BD-BD6D-3C9682C88533',
                          message_id_supplier: 'R8CR92RVJH2Y8JC9JJCGT8RWH8B2',
                          post_price: '1.710000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 2,
                          schedule: '1482308357',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/DD750F79-A44F-4729-AC35-9267FE5AB2EFA.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 2,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482308357,
                          ip_address: '127.0.0.1',
                          letter_file_name: 'DD750F79-A44F-4729-AC35-9267FE5AB2EFA.pdf',
                          list_id: null,
                          message_id: 'B4E256A5-1D25-45D7-9DB5-EEC17761372A',
                          message_id_supplier: 'V88MF93C9TVG2VF83T6K2GQVD6DJ',
                          post_price: '1.710000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 2,
                          schedule: '1482308357',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/BB141DB5-57DF-4FA5-A9E4-A13E5AC716E7A.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482311889,
                          ip_address: '127.0.0.1',
                          letter_file_name: 'BB141DB5-57DF-4FA5-A9E4-A13E5AC716E7A.pdf',
                          list_id: null,
                          message_id: '4BF01D93-8BE5-42E4-AEAF-C9D1B27DCA23',
                          message_id_supplier: 'CQK8KTHP3J2B2WG2DW86C2DDH6WW',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482311889',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/BF430552-0581-42DD-BA00-B2228E7FE34BA.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482311889,
                          ip_address: '127.0.0.1',
                          letter_file_name: 'BF430552-0581-42DD-BA00-B2228E7FE34BA.pdf',
                          list_id: null,
                          message_id: 'BBA4C1F0-5C7C-4A58-9B93-C48FAB2DA649',
                          message_id_supplier: 'X9FBM27WHPJJW9JWT2XVJTYXVDY2',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482311889',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/13BB1876-E421-4B5A-8017-81E7F9598FE5AA.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482311889,
                          ip_address: '127.0.0.1',
                          letter_file_name: '13BB1876-E421-4B5A-8017-81E7F9598FE5A.pdf',
                          list_id: null,
                          message_id: '5BC692D1-EC43-4C4F-9E83-8543B52F8B7B',
                          message_id_supplier: '7VW44YDFPJB7WWDRTXPKK9F7Q4RJ',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482311889',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/77A18FEA-8935-430E-B14A-7EBF5E1E19C8AA.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 2,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482311889,
                          ip_address: '127.0.0.1',
                          letter_file_name: '77A18FEA-8935-430E-B14A-7EBF5E1E19C8AA.pdf',
                          list_id: null,
                          message_id: 'CD2C87AA-D352-4998-BE7F-5EBDF089AF61',
                          message_id_supplier: 'GQ8MJ4DBRGQFPQ9K9M239CBVKDP2',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 2,
                          schedule: '1482311889',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/21837EDA-1167-4104-A4D3-4A22FA0585E4A.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 2,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482311889,
                          ip_address: '127.0.0.1',
                          letter_file_name: '21837EDA-1167-4104-A4D3-4A22FA0585E4AA.pdf',
                          list_id: null,
                          message_id: '17CD0519-4E91-4EC0-B9AF-F1BE3BC7A485',
                          message_id_supplier: 'GFJKTT8CJBCYR3DFFMPPBDQJQP32',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 2,
                          schedule: '1482311889',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/C738FB89-750F-45E4-9E0A-EBD19A8B2884A.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482313126,
                          ip_address: '127.0.0.1',
                          letter_file_name: 'C738FB89-750F-45E4-9E0A-EBD19A8B2884A.pdf',
                          list_id: null,
                          message_id: '8A2DAFE7-130F-4F9A-820B-85D79F874E05',
                          message_id_supplier: '4F2JH87CP3PX22WRRYWVK8JJKXR2',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482313126',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/5089F9FC-0179-44E8-AC5E-225932FE9500A.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482313126,
                          ip_address: '127.0.0.1',
                          letter_file_name: '5089F9FC-0179-44E8-AC5E-225932FE9500A.pdf',
                          list_id: null,
                          message_id: '047CDB95-6C9D-4485-962F-EA28FFD7C0D9',
                          message_id_supplier: 'MHPDXPKFJFR9H677TQM8PH4YDMHP',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482313126',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/E17C7CE6-C2C9-476D-8886-E2B8CA6C30E3A.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482313126,
                          ip_address: '127.0.0.1',
                          letter_file_name: 'E17C7CE6-C2C9-476D-8886-E2B8CA6C30E3A.pdf',
                          list_id: null,
                          message_id: '653C5ED0-5AAD-4946-8E72-8152E23A6AA5',
                          message_id_supplier: 'JYPVGC83PH68XX64QYBHQXRD4V2G',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 1,
                          schedule: '1482313126',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/252678EE-C597-4D20-B1DE-F21629E77831A.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 2,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482313126,
                          ip_address: '127.0.0.1',
                          letter_file_name: '252678EE-C597-4D20-B1DE-F21629E77831A.pdf',
                          list_id: null,
                          message_id: 'EF4177A7-AE6D-4035-9052-10B2C9DF4564',
                          message_id_supplier: '68TC768BG42TK6Q83VBFVKY87D99',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 2,
                          schedule: '1482313126',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/8B2A85E1-D092-47DC-B70B-983B10AD83D6A.pdf',
                          _return_address: {
                            address_city: 'Flynn',
                            address_country: 'AU',
                            address_line_1: 'Maritime Avenue',
                            address_line_2: '',
                            address_name: 'John Smith',
                            address_postal_code: '6302',
                            address_state: 'WA',
                            return_address_id: 2,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          custom_string: null,
                          date_added: 1482313126,
                          ip_address: '127.0.0.1',
                          letter_file_name: '8B2A85E1-D092-47DC-B70B-983B10AD83D6A.pdf',
                          list_id: null,
                          message_id: 'E196E8B4-1233-4EF4-8689-C296D55B9DAE',
                          message_id_supplier: '8BF2H8CCDJMHCMCKR3THJ6XDDJ9K',
                          post_price: '1.370000',
                          post_price_supplier: '0.000000',
                          priority: 32,
                          return_address_id: 2,
                          schedule: '1482313126',
                          source: '.rest.v3',
                          status: 'Sent',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 3,
                      next_page_url: 'https://rest.clicksend.com/v3/post/postcards/history?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 32,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your history.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Postcard History',
      tags: ['Postcards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/postcards/price',
    describeRoute({
      description:
        'For `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs',
      operationId: 'Calculate Pricing',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      queued_count: 1,
                      recipients: [
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/6A559A74-486D-4012-84D7-F3FE11904CB1.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          date_added: 1482473172,
                          ip_address: '127.0.0.1',
                          letter_file_name: '6A559A74-486D-4012-84D7-F3FE11904CB1.pdf',
                          message_id: 'C8CAA97A-905A-4A31-99CB-A92C7BA05A97',
                          post_price: 11,
                          priority: 32,
                          return_address_id: 1,
                          schedule: 1482473172,
                          source: '.rest.v3',
                          status: 'SUCCESS',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                      ],
                      total_count: 1,
                      total_price: 11,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Postcard queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Calculate Pricing',
      tags: ['Postcards'],
    }),
    validator(
      'json',
      z
        .object({
          file_urls: z
            .array(z.any())
            .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
        })
        .meta({
          examples: [
            {
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              recipients: [
                {
                  address_city: 'City',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: '',
                  address_name: 'John Smith',
                  address_postal_code: '123456',
                  address_state: 'State',
                  custom_string: 'Custom abc123',
                  return_address_id: 1,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/postcards/send',
    describeRoute({
      description:
        "**Supported File Types**\nWe support PDF, docx and doc. Contact us to add support for any other file type. If you're using docx or doc files, you'll need to convert the file first using our uploads endpoint with the querystring parameter ?convert=post. e.g. POST /uploads?convert=post. This will return a URL to the converted pdf file that can be used in the /post/postcards/send endpoint.\n\n**Postcard File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\nFor `file_urls` field. You can attach at least 1 and max of 2 PDF file urls.\n\n- Supply a single pdf with 2 pages (front and back)\n\n- Supply 2 urls to seperate PDFs\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/post/postcards/send` endpoint.",
      operationId: 'Send Postcard',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      queued_count: 1,
                      recipients: [
                        {
                          _api_username: 'johndoe',
                          _file_url:
                            'https://rest.clicksend.com/files/6A559A74-486D-4012-84D7-F3FE11904CB1.pdf',
                          _return_address: {
                            address_city: 'Perth',
                            address_country: 'AU',
                            address_line_1: '123 Test St',
                            address_line_2: '',
                            address_name: 'John Doe',
                            address_postal_code: '6000',
                            address_state: 'WA',
                            return_address_id: 1,
                            user_id: 1,
                          },
                          address_city: 'CITY',
                          address_country: 'AU',
                          address_line_1: 'Address 1',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '123456',
                          address_state: 'State',
                          date_added: 1482473172,
                          ip_address: '127.0.0.1',
                          letter_file_name: '6A559A74-486D-4012-84D7-F3FE11904CB1.pdf',
                          message_id: 'C8CAA97A-905A-4A31-99CB-A92C7BA05A97',
                          post_price: 11,
                          priority: 32,
                          return_address_id: 1,
                          schedule: 1482473172,
                          source: '.rest.v3',
                          status: 'SUCCESS',
                          subaccount_id: 13,
                          user_id: 1,
                        },
                      ],
                      total_count: 1,
                      total_price: 11,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Postcard queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send Postcard',
      tags: ['Postcards'],
    }),
    validator(
      'json',
      z
        .object({
          file_urls: z
            .array(z.any())
            .meta({ description: 'Postcard file urls. You can submit max 2 file urls.' }),
          recipients: z.array(z.any()).meta({ description: 'Your recipients.' }),
        })
        .meta({
          examples: [
            {
              file_urls: [
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_front.pdf',
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/a5_back.pdf',
              ],
              recipients: [
                {
                  address_city: 'City',
                  address_country: 'AU',
                  address_line_1: 'Address 1',
                  address_line_2: '',
                  address_name: 'John Smith',
                  address_postal_code: '123456',
                  address_state: 'State',
                  custom_string: 'Custom abc123',
                  return_address_id: 1,
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/return-addresses',
    describeRoute({
      description: '',
      operationId: 'Get List of Post Return Addresses',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      current_page: 1,
                      data: [
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 4,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 5,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 6,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 7,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 8,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 9,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 10,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 11,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'My Address',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 12,
                          user_id: 1,
                        },
                        {
                          address_city: 'Flynn',
                          address_country: 'AU',
                          address_line_1: 'Maritime Avenue',
                          address_line_2: '',
                          address_name: 'John Smith',
                          address_postal_code: '6302',
                          address_state: 'WA',
                          return_address_id: 14,
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 10,
                      total: 10,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your records.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get List of Post Return Addresses',
      tags: ['Post Letter'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/post/return-addresses',
    describeRoute({
      description: '',
      operationId: 'Create a Post Return Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      address_city: 'Flynn',
                      address_country: 'AU',
                      address_line_1: 'Maritime Avenue',
                      address_line_2: '',
                      address_name: 'John Smith',
                      address_postal_code: '6302',
                      address_state: 'WA',
                      return_address_id: 14,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New return address has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create a Post Return Address',
      tags: ['Post Letter'],
    }),
    validator(
      'json',
      z
        .object({
          address_city: z.string().meta({ description: 'Your address city.' }),
          address_country: z
            .string()
            .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
          address_line_1: z.string().meta({ description: 'Your address line 1.' }),
          address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
          address_name: z.string().meta({ description: 'Your address name.' }),
          address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
          address_state: z.string().meta({ description: 'Your address state.' }),
        })
        .meta({
          examples: [
            {
              address_city: 'Flynn',
              address_country: 'AU',
              address_line_1: 'Maritime Avenue',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: 6302,
              address_state: 'WA',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/post/return-addresses/:return_address_id',
    describeRoute({
      description: '',
      operationId: 'Get Post Return Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      address_city: 'Flynn',
                      address_country: 'AU',
                      address_line_1: 'Maritime Avenue',
                      address_line_2: '',
                      address_name: 'John Smith',
                      address_postal_code: '6302',
                      address_state: 'WA',
                      return_address_id: 14,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Post Return Address',
      tags: ['Post Letter'],
    }),
    validator(
      'param',
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/post/return-addresses/:return_address_id',
    describeRoute({
      description: '',
      operationId: 'Update Post Return Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      address_city: 'Flynn',
                      address_country: 'AU',
                      address_line_1: 'Maritime Avenue',
                      address_line_2: '',
                      address_name: 'John Smith',
                      address_postal_code: 6302,
                      address_state: 'WA',
                      return_address_id: 14,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your return address has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Post Return Address',
      tags: ['Post Letter'],
    }),
    validator(
      'param',
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    validator(
      'json',
      z
        .object({
          address_city: z.string().meta({ description: 'Your address city.' }),
          address_country: z
            .string()
            .meta({ description: 'Two-letter country code defined in ISO 3166.' }),
          address_line_1: z.string().meta({ description: 'Your address line 1.' }),
          address_line_2: z.string().meta({ description: 'Your address line 2.' }).exactOptional(),
          address_name: z.string().meta({ description: 'Your address name.' }),
          address_postal_code: z.number().meta({ description: 'Your address postal code.' }),
          address_state: z.string().meta({ description: 'Your address state.' }),
        })
        .meta({
          examples: [
            {
              address_city: 'Flynn',
              address_country: 'AU',
              address_line_1: 'Maritime Avenue',
              address_line_2: '',
              address_name: 'John Smith',
              address_postal_code: 6302,
              address_state: 'WA',
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/post/return-addresses/:return_address_id',
    describeRoute({
      description: '',
      operationId: 'Delete Post Return Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your return address has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete Post Return Address',
      tags: ['Post Letter'],
    }),
    validator(
      'param',
      z.object({
        return_address_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
