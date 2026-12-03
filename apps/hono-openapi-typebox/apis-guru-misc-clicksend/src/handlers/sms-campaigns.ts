import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const smsCampaignsHandler = new Hono()
  .get(
    '/sms-campaigns',
    describeRoute({
      description: '',
      operationId: 'Get list of SMS Campaigns',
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
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444962803',
                          from: '+61353787447',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'This is my awesome campaign.',
                          schedule: '1444821615',
                          sms_campaign_id: 1,
                          source: null,
                          status: 'Cancelled',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444962630',
                          from: '+61353787448',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'My Campaign 1',
                          schedule: '1444821615',
                          sms_campaign_id: 7,
                          source: null,
                          status: 'Queued',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444893067',
                          from: '+61353787448',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'My Campaign 1',
                          schedule: '1444821615',
                          sms_campaign_id: 6,
                          source: null,
                          status: 'Queued',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444891837',
                          from: '+61353787448',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'My Campaign 1',
                          schedule: '1444821615',
                          sms_campaign_id: 5,
                          source: null,
                          status: 'Sent',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444888498',
                          from: '+61353787448',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'My Campaign 1',
                          schedule: '1444821615',
                          sms_campaign_id: 4,
                          source: null,
                          status: 'Sent',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444882130',
                          from: '+61353787448',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'My Campaign 1',
                          schedule: '1444821615',
                          sms_campaign_id: 3,
                          source: null,
                          status: 'Sent',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                        {
                          _total_count: 10,
                          body: 'This is my new campaign message.',
                          custom_string: null,
                          date_added: '1444882068',
                          from: '+61353787448',
                          ip_address: '192.168.10.1',
                          list_id: 428,
                          name: 'My Campaign 1',
                          schedule: '1444821615',
                          sms_campaign_id: 2,
                          source: null,
                          status: 'Sent',
                          subaccount_id: 1,
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 20,
                      prev_page_url: null,
                      to: 7,
                      total: 7,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your SMS campaigns.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get list of SMS Campaigns',
      tags: ['SMS Campaigns'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms-campaigns/price',
    describeRoute({
      description: '',
      operationId: 'Calculate Price for SMS Campaign',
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
                        currency_prefix_d: '£',
                      },
                      data: {
                        body: 'John, this is your new campaign message.',
                        from: '+61353787448',
                        schedule: 1444381346,
                      },
                      total_count: 1,
                      total_price: '0.035',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your price for your SMS Campaign.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Calculate Price for SMS Campaign',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your campaign message.' }),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
            list_id: Type.Number({ description: 'Your list id.' }),
            name: Type.String({ description: 'Your campaign name.' }),
          },
          {
            examples: [
              {
                body: '(First Name), this is your new campaign message.',
                from: '+61353787448',
                list_id: 428,
                name: 'My Campaign 1',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms-campaigns/send',
    describeRoute({
      description:
        'This is functionally identical to the **POST /sms-campaigns/send** endpoint, other than adding the `smsg.us/xxxxx` string to the message body additional `url_to_shorten` parameter.',
      operationId: 'Use Short URL',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
                      custom_string: null,
                      date_added: '1444962630',
                      from: '+61353787448',
                      list_id: 428,
                      name: 'My Campaign 1',
                      schedule: '1444821615',
                      sms_campaign_id: 7,
                      source: null,
                      status: 'Queued',
                      subaccount_id: 1,
                      url_to_shorten: 'http://yourdomain.com/',
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your new campaign has been added.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Use Short URL',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your campaign message.' }),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
            list_id: Type.Number({ description: 'Your list id.' }),
            name: Type.String({ description: 'Your campaign name.' }),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            url_to_shorten: Type.String({
              description:
                'The URL you want to shorten (only required when using this feature). This must be only `http` or `https`.',
            }),
          },
          {
            examples: [
              {
                body: 'This is my new campaign message. Visit this url: smsg.us/xxxxx',
                from: '+61353787448',
                list_id: 428,
                name: 'My Campaign 1',
                schedule: 1444821615,
                url_to_shorten: 'http://yourdomain.com/',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-export?filename=:filename',
    describeRoute({
      description: 'Compile all link tracking for the specified campaign into a CSV for download.',
      operationId: 'Link Tracking Export',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      url: 'https://rest.clicksend.com/files/24C16065-FB6F-400A-B922-C814C6A32727?filename=export.csv',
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
      summary: 'Link Tracking Export',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          filename: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-statistics',
    describeRoute({
      description:
        "Get the breakdown of statistics for your campaign. Note that the returned values vary depending on your specific customers' interaction, so it's not safe to assume a value will always be specified.",
      operationId: 'Link Statistics',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      browser: [
                        { count: 95, label: 'Chrome' },
                        { count: 3, label: 'Opera' },
                        { count: 10, label: 'Safari' },
                      ],
                      country: [
                        { count: 15, label: 'Other' },
                        { count: 1, label: 'AF' },
                        { count: 2, label: 'AR' },
                        { count: 1, label: 'AU' },
                        { count: 2, label: 'BE' },
                        { count: 4, label: 'BR' },
                        { count: 3, label: 'CA' },
                        { count: 1, label: 'CH' },
                        { count: 11, label: 'CN' },
                        { count: 1, label: 'CZ' },
                        { count: 4, label: 'DE' },
                        { count: 1, label: 'DK' },
                        { count: 1, label: 'ES' },
                        { count: 2, label: 'FR' },
                        { count: 1, label: 'GB' },
                        { count: 3, label: 'IN' },
                        { count: 1, label: 'IR' },
                        { count: 5, label: 'JP' },
                        { count: 3, label: 'KR' },
                        { count: 1, label: 'MY' },
                        { count: 2, label: 'PK' },
                        { count: 1, label: 'PL' },
                        { count: 3, label: 'RU' },
                        { count: 1, label: 'SK' },
                        { count: 2, label: 'TW' },
                        { count: 1, label: 'UA' },
                        { count: 34, label: 'US' },
                        { count: 1, label: 'ZA' },
                      ],
                      device: [
                        { count: 98, label: 'Desktop' },
                        { count: 10, label: 'Mobile' },
                      ],
                      links: { opened: 108, unopened: 1 },
                      os: [
                        { count: 10, label: 'IOS' },
                        { count: 98, label: 'OS X' },
                      ],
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
      summary: 'Link Statistics',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:campaign_id/link-tracking',
    describeRoute({
      description:
        "This endpoint gives you a paginated overview of all the links in a particular campaign, and who has and hasn't visited them.",
      operationId: 'Link Tracking',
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
                          contact: {
                            contact_id: 1,
                            first_name: 'John',
                            last_name: 'Smith',
                            phone_number: '+61411111111',
                          },
                          date_opened: null,
                          open_count: 0,
                          user_browser: null,
                          user_device: null,
                          user_geo_country: null,
                          user_geo_region: null,
                          user_os: null,
                        },
                        {
                          contact: {
                            contact_id: 2,
                            first_name: 'Jane',
                            last_name: 'Doe',
                            phone_number: '+61422222222',
                          },
                          date_opened: 1508130356,
                          open_count: 2,
                          user_browser: 'Chrome',
                          user_device: 'desktop',
                          user_geo_country: 'US',
                          user_geo_region: 'Illinois',
                          user_os: 'OS X',
                        },
                        {
                          contact: {
                            contact_id: 3,
                            first_name: 'Jill',
                            last_name: 'Smith',
                            phone_number: '+61433333333',
                          },
                          date_opened: 1508130333,
                          open_count: 1,
                          user_browser: 'Safari',
                          user_device: 'phone',
                          user_geo_country: 'CA',
                          user_geo_region: 'Newfoundland and Labrador',
                          user_os: 'iOS',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url:
                        'https://rest.clicksend.com/v3/sms-campaigns/1/link-tracking?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 3,
                      total: 3,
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
      summary: 'Link Tracking',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms-campaigns/:sms_campaign_id',
    describeRoute({
      description: '',
      operationId: 'Get SMS Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _total_count: 10,
                      body: 'This is my new campaign message.',
                      custom_string: null,
                      date_added: '1444882068',
                      from: '+61353787448',
                      ip_address: '192.168.10.1',
                      list_id: 428,
                      name: 'My Campaign 1',
                      schedule: '1444821615',
                      sms_campaign_id: 2,
                      source: null,
                      status: 'Sent',
                      subaccount_id: 1,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your SMS Campaign.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get SMS Campaign',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sms_campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id',
    describeRoute({
      description: '',
      operationId: 'Update an SMS Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: 'This is an awesome message.',
                      custom_string: null,
                      date_added: '1444962803',
                      from: '+61353787447',
                      ip_address: '192.168.10.1',
                      list_id: 428,
                      name: 'Awesome campaign.',
                      schedule: '1444821615',
                      sms_campaign_id: 1,
                      source: null,
                      status: 'Queued',
                      subaccount_id: 1,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your SMS Campaign has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update an SMS Campaign',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sms_campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your campaign message.' }),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
            list_id: Type.Number({ description: 'Your list id.' }),
            name: Type.String({ description: 'Your campaign name.' }),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
          },
          {
            examples: [
              {
                body: 'his is an awesome message.',
                from: '+61353787447',
                list_id: 428,
                name: 'Awesome campaign.',
                schedule: 1444821615,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms-campaigns/:sms_campaign_id/cancel',
    describeRoute({
      description: '',
      operationId: 'Cancel an SMS Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: 'This is an awesome message.',
                      custom_string: null,
                      date_added: '1444959876',
                      from: '+61353787447',
                      ip_address: '192.168.10.1',
                      list_id: 428,
                      name: 'Awesome campaign.',
                      schedule: '1444821615',
                      sms_campaign_id: 1,
                      source: null,
                      status: 'Cancelled',
                      subaccount_id: 1,
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your SMS Campaign has been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel an SMS Campaign',
      tags: ['SMS Campaigns'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          sms_campaign_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
