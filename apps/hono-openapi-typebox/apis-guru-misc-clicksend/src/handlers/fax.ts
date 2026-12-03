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

export const faxHandler = new Hono()
  .get(
    '/fax/history/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export Fax History',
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
      summary: 'Export Fax History',
      tags: ['Fax'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/history?date_from=:date_from&date_to=:date_to&q=:q&order_by=:order_by',
    describeRoute({
      description: 'Get a list of Fax History.',
      operationId: 'Get Fax History',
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
                          _api_username: 'username',
                          _file_url:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
                          carrier: '',
                          country: 'AU',
                          custom_string: 'custom_string',
                          date: null,
                          date_added: 1457572619,
                          from: '+61267132168',
                          from_email: null,
                          list_id: null,
                          message_id: '2FDA7622-FC6E-4D21-B335-32FF860D7E19',
                          message_pages: '6.00',
                          message_price: '13.2000',
                          schedule: '1436874701',
                          status: 'Sent',
                          status_code: '201',
                          status_text: 'Sent',
                          subaccount_id: 1,
                          to: '+61261111115',
                          user_id: 1,
                        },
                        {
                          _api_username: 'username',
                          _file_url:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
                          carrier: '',
                          country: 'AU',
                          custom_string: 'custom_string',
                          date: null,
                          date_added: 1457586514,
                          from: '+61267132168',
                          from_email: null,
                          list_id: null,
                          message_id: 'A6A20382-8211-46B9-8F09-E7337AE6626D',
                          message_pages: '6.00',
                          message_price: '13.2000',
                          schedule: '1436874701',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61261111115',
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 2,
                      total: 2,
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
      summary: 'Get Fax History',
      tags: ['Fax'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          date_from: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          date_to: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          q: Type.String(),
          order_by: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/price',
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
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      messages: [
                        {
                          carrier: '',
                          country: 'AU',
                          custom_string: 'custom_string',
                          date_added: 1457504350,
                          from: '+61298441484',
                          from_email: 'will@smith.com',
                          list_id: null,
                          message_id: '5106363A-AF38-4FB9-AF0E-B5FD38F62BDC',
                          message_pages: 0,
                          message_price: '0.0000',
                          schedule: '1436874701',
                          status: 'SUCCESS',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61261111111',
                          user_id: 1,
                        },
                        {
                          carrier: '',
                          country: 'AU',
                          custom_string: 'custom_string',
                          date_added: 1457504350,
                          from: '+61298441484',
                          from_email: 'john@doe.com',
                          list_id: null,
                          message_id: '6BBEB11E-CAA6-4B04-8537-63619F3D6B37',
                          message_pages: 6,
                          message_price: '13.2000',
                          schedule: '1436874701',
                          status: 'SUCCESS',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61261111122',
                          user_id: 1,
                        },
                      ],
                      queued_count: 2,
                      total_count: 2,
                      total_price: 13.2,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Fax queued for delivery.',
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
      tags: ['Fax'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            country: Type.Optional(Type.String({ description: 'Recipient country.' })),
            custom_string: Type.Optional(
              Type.String({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            file_url: Type.String({ description: 'Your URL to your PDF file.' }),
            from: Type.Optional(
              Type.String({ description: 'Your sender id. Must be a valid fax number.' }),
            ),
            from_email: Type.Optional(
              Type.String({
                description: 'An email address where the reply should be emailed to.',
              }),
            ),
            list_id: Type.Optional(
              Type.Number({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              }),
            ),
            messages: Type.Array(Type.Any(), { description: 'Your messages.' }),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            source: Type.Optional(
              Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
            ),
            to: Type.String({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
          },
          {
            examples: [
              {
                file_url:
                  'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
                messages: [
                  {
                    country: 'AF',
                    custom_string: 'custom_string',
                    from_email: 'will@smith.com',
                    schedule: '1436874701',
                    source: 'php',
                    to: '+61261111111',
                  },
                  {
                    country: 'AF',
                    custom_string: 'custom_string',
                    from_email: 'john@doe.com',
                    schedule: '1436874701',
                    source: 'php',
                    to: '+61261111122',
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/receipts',
    describeRoute({
      description: '',
      operationId: 'List of Fax Delivery Receipts',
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
                          custom_string: '',
                          error_code: '',
                          error_text: '',
                          message_id: '88AB118E-EB1B-478C-98CE-6C73ABA23F67',
                          message_type: 'fax',
                          status_code: 'Completed',
                          status_text: '',
                          subaccount_id: 1,
                          timestamp: '1451200622',
                          timestamp_send: '1450854013',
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
                    response_msg: 'Here are your delivery receipts.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List of Fax Delivery Receipts',
      tags: ['Fax'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/receipts',
    describeRoute({
      description: '',
      operationId: 'Add a Test Delivery Receipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      custom_string: null,
                      error_code: null,
                      error_text: null,
                      message_id: '493FFB41-9733-4641-985F-BD79A067B58F',
                      status_code: '201',
                      status_text: 'Success: Message received on handset.',
                      timestamp: '1441958441',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Receipt has been added',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Add a Test Delivery Receipt',
      tags: ['Fax'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            url: Type.String({
              description: "Your URL if using the push option or 'poll' if using the pull option.",
            }),
          },
          { examples: [{ url: 'http://yourdomain.com' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/fax/receipts-read',
    describeRoute({
      description: '',
      operationId: 'Mark Fax Delivery Receipts as read',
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
                    response_msg: 'Receipts has been marked as read.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Mark Fax Delivery Receipts as read',
      tags: ['Fax'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            date_before: Type.Optional(
              Type.Number({
                description:
                  'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
              }),
            ),
          },
          { examples: [{ date_before: 1441958441 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/fax/receipts/:message_id',
    describeRoute({
      description: '',
      operationId: 'Get a Specific Fax Delivery Receipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      carrier: '',
                      country: 'AU',
                      custom_string: 'custom_string',
                      date_added: 1454394659,
                      from: '+61267132168',
                      list_id: null,
                      message_id: '3FAC74F1-D2AF-479B-8955-6395D561DEF4',
                      message_pages: '1.00',
                      message_price: '1.000000',
                      schedule: '1436874701',
                      status: 'WaitApproval',
                      status_code: null,
                      status_text: null,
                      subaccount_id: 1,
                      to: '+61267132168',
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your fax receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Specific Fax Delivery Receipt',
      tags: ['Fax'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/fax/send',
    describeRoute({
      description:
        '**Letter File Options**\n\n**Use existing URL**\n\nWith this option, you can use an existing URL to a PDF document. For example, you might generate the pdf on your server.\n\n**Upload File to Our Server**\n\nWith this option, you can use the `/uploads` endpoint to upload the document. The `/uploads` endpoint returns a URL that can be used in the `/fax/send` endpoint.',
      operationId: 'Send Fax',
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
                      messages: [
                        {
                          carrier: '',
                          country: 'AU',
                          custom_string: 'custom_string',
                          date_added: 1457504350,
                          from: '+61298441484',
                          from_email: 'will@smith.com',
                          list_id: null,
                          message_id: '5106363A-AF38-4FB9-AF0E-B5FD38F62BDC',
                          message_pages: 0,
                          message_price: '0.0000',
                          schedule: '1436874701',
                          status: 'SUCCESS',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61261111111',
                          user_id: 1,
                        },
                        {
                          carrier: '',
                          country: 'AU',
                          custom_string: 'custom_string',
                          date_added: 1457504350,
                          from: '+61298441484',
                          from_email: 'john@doe.com',
                          list_id: null,
                          message_id: '6BBEB11E-CAA6-4B04-8537-63619F3D6B37',
                          message_pages: 6,
                          message_price: '13.2000',
                          schedule: '1436874701',
                          status: 'SUCCESS',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61261111122',
                          user_id: 1,
                        },
                      ],
                      queued_count: 2,
                      total_count: 2,
                      total_price: 13.2,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Fax queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send Fax',
      tags: ['Fax'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            country: Type.Optional(Type.String({ description: 'Recipient country.' })),
            custom_string: Type.Optional(
              Type.String({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            file_url: Type.String({ description: 'Your URL to your PDF file.' }),
            from: Type.Optional(
              Type.String({ description: 'Your sender id. Must be a valid fax number.' }),
            ),
            from_email: Type.Optional(
              Type.String({
                description: 'An email address where the reply should be emailed to.',
              }),
            ),
            list_id: Type.Optional(
              Type.Number({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              }),
            ),
            messages: Type.Array(Type.Any(), { description: 'Your messages.' }),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            source: Type.Optional(
              Type.String({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." }),
            ),
            to: Type.String({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
          },
          {
            examples: [
              {
                file_url:
                  'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
                messages: [
                  {
                    country: 'AF',
                    custom_string: 'custom_string',
                    from_email: 'will@smith.com',
                    schedule: '1436874701',
                    source: 'php',
                    to: '+61261111111',
                  },
                  {
                    country: 'AF',
                    custom_string: 'custom_string',
                    from_email: 'john@doe.com',
                    schedule: '1436874701',
                    source: 'php',
                    to: '+61261111122',
                  },
                ],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
