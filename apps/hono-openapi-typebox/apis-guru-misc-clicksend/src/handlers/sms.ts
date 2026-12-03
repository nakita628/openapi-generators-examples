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

export const smsHandler = new Hono()
  .put(
    '/sms/cancel-all',
    describeRoute({
      description: '',
      operationId: 'Cancel all Scheduled Messages',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { count: 5 },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: '5 messages has been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel all Scheduled Messages',
      tags: ['SMS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms',
    describeRoute({
      description: 'Get list of allowed email addresses.',
      operationId: 'List of Email-to-SMS Allowed Address',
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
                          email_address: 'my@email.com',
                          email_address_id: 84,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 85,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 86,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 87,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 88,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 89,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 90,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 91,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 92,
                          from: '+13523944199',
                        },
                        {
                          email_address: '*@clickssend.com',
                          email_address_id: 93,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com.com',
                          email_address_id: 94,
                          from: '+13523944199',
                        },
                        {
                          email_address: 'my@email.com',
                          email_address_id: 95,
                          from: '+17128848693',
                        },
                        {
                          email_address: 'lOWAW@gmail.com',
                          email_address_id: 96,
                          from: '+17128848252',
                        },
                        {
                          email_address: 'munPM@gmail.com',
                          email_address_id: 97,
                          from: '+17128848867',
                        },
                        {
                          email_address: 'XZKK9@gmail.com',
                          email_address_id: 98,
                          from: '+17128847113',
                        },
                      ],
                      from: 1,
                      last_page: 2,
                      next_page_url: 'https://rest.clicksend.com/v3/sms/email-sms/?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 25,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are some data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'List of Email-to-SMS Allowed Address',
      tags: ['Email-to-SMS Allowed Address'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/email-sms',
    describeRoute({
      description: 'Create an allowed email address.',
      operationId: 'Create Email to SMS Allowed Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      email_address: 'Cv3p0@gmail.com',
                      email_address_id: 107,
                      from: '+17128845887',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New data has been saved.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Create Email to SMS Allowed Address',
      tags: ['Email-to-SMS Allowed Address'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            email_address: Type.String({ description: 'Your email address.' }),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
          },
          { examples: [{ email_address: 'Cv3p0@gmail.com', from: '+17128845887' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings',
    describeRoute({
      description: '',
      operationId: 'List Stripped Strings',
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
                        { rule_id: 18, strip_string: 'This is a test1.' },
                        { rule_id: 19, strip_string: 'This is a test2.' },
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
      summary: 'List Stripped Strings',
      tags: ['Email-to-SMS Stripped Strings'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/email-sms-stripped-strings',
    describeRoute({
      description: '',
      operationId: 'Create Stripped String',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { rule_id: 20, strip_string: '~~~~test~~~~' },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Strip string has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create Stripped String',
      tags: ['Email-to-SMS Stripped Strings'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            strip_string: Type.String({
              description: 'The string that you want to strip from the body of email.',
            }),
          },
          { examples: [{ strip_string: '~~~test~~~' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/email-sms-stripped-strings/:rule_id',
    describeRoute({
      description: '',
      operationId: 'Find Specific Stripped String',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { rule_id: 18, strip_string: "You've received a reply from." },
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
      summary: 'Find Specific Stripped String',
      tags: ['Email-to-SMS Stripped Strings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rule_id: Codec(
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
    '/sms/email-sms-stripped-strings/:rule_id',
    describeRoute({
      description: '',
      operationId: 'Update Stripped String',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { rule_id: 20, strip_string: '~~~~test1~~~~' },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Strip string has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Stripped String',
      tags: ['Email-to-SMS Stripped Strings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rule_id: Codec(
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
            strip_string: Type.Optional(
              Type.String({
                description: 'The string that you want to strip from the body of email.',
              }),
            ),
          },
          { examples: [{ strip_string: '~~~test1~~~' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms-stripped-strings/:rule_id',
    describeRoute({
      description: '',
      operationId: 'Delete Stripped String',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: true,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Strip string has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete Stripped String',
      tags: ['Email-to-SMS Stripped Strings'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          rule_id: Codec(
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
    '/sms/email-sms/:email_address_id',
    describeRoute({
      description: 'Get a specific allowed email address.',
      operationId: 'Get specific Email-to-SMS Allowed Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      email_address: 'RXcMn@gmail.com',
                      email_address_id: 113,
                      from: '+17128843729',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are some data.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get specific Email-to-SMS Allowed Address',
      tags: ['Email-to-SMS Allowed Address'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_address_id: Codec(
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
    '/sms/email-sms/:email_address_id',
    describeRoute({
      description: 'Update a specific allowed email address.',
      operationId: 'Update Email-to-SMS Allowed Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      email_address: 'pfvRZ@gmail.com',
                      email_address_id: 107,
                      from: '+17128842283',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your data has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Update Email-to-SMS Allowed Address',
      tags: ['Email-to-SMS Allowed Address'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_address_id: Codec(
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
            email_address: Type.String({ description: 'Your email address.' }),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
          },
          { examples: [{ email_address: 'pfvRZ@gmail.com', from: '+17128842283' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/email-sms/:email_address_id',
    describeRoute({
      description: 'Delete a specific allowed email address.',
      operationId: 'Delete Email-to-SMS Allowed Address',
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
                    response_msg: 'Allowed email address was deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete Email-to-SMS Allowed Address',
      tags: ['Email-to-SMS Allowed Address'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_address_id: Codec(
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
    '/sms/history/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export SMS History',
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
      summary: 'Export SMS History',
      tags: ['SMS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/history?date_from=:date_from&date_to=:date_to',
    describeRoute({
      description:
        "**SMS Delivery Status**\n\n**Status (status field)**\n\n| Status | Description |\n|---|---|---|\n| `Completed` | Added to delivery queue. Waiting to be sent to the network.|\n| `Sent` | Message sent to the network.|\n| `Cancelled` | Message cancelled.|\n| `Scheduled` | Message scheduled.|\n| `WaitApproval` | Waiting approval by our team. This is temporary and will change to 'Sent' once approved. This only happens for a few messages that are flagged for approval by our automated spam-detection system.|\n\n**Status Codes (status_code field)**\n\n| Code | Text | Description |\n|---|---|---|\n| `200` | Sent by network| Temporary success|\n| `201` | Received on handset| Permanent success|\n| `300` | Delivery failure| Permanent failure|\n| `301` | Delivery failure| Permanent failure|\n| `302` | Delivery failure| Temporary failure - supplier routing issue|",
      operationId: 'Get all History',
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
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton 1iQByXxdLN.',
                          carrier: '',
                          contact_id: 0,
                          country: 'US',
                          custom_string: 'this is a test',
                          date: '1436932432',
                          direction: 'out',
                          error_code: null,
                          error_text: null,
                          first_name: 'John',
                          from: 'sendlist',
                          from_email: null,
                          last_name: 'Doe',
                          list_id: null,
                          message_id: '4E90F4C3-43A3-489D-9AB8-DA1F4332A0C3',
                          message_parts: '1.00',
                          message_price: '0.070000',
                          schedule: '1436879372',
                          status: 'Completed',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+16783270696',
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton 1iQByXxdLN.',
                          carrier: '',
                          contact_id: 0,
                          country: 'US',
                          custom_string: 'this is a test',
                          date: '1436932432',
                          direction: 'out',
                          error_code: null,
                          error_text: null,
                          first_name: 'John',
                          from: 'sendlist',
                          from_email: null,
                          last_name: 'Doe',
                          list_id: null,
                          message_id: '7DA5EB64-29FF-4E8A-AB6B-FE945EC9B45E',
                          message_parts: '1.00',
                          message_price: '0.070000',
                          schedule: '1436879372',
                          status: 'Completed',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+16783275492',
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          body: 'Jelly liquorice marshmallow candy carrot cake fgzOlMXuOI.',
                          carrier: 'Telstra',
                          contact_id: 0,
                          country: 'AU',
                          custom_string: 'this is a test',
                          date: '1436932503',
                          direction: 'out',
                          error_code: null,
                          error_text: null,
                          from: 'sendmobile',
                          from_email: null,
                          list_id: null,
                          message_id: '064AF521-2A27-4B2A-9AB5-C45F555024EA',
                          message_parts: '1.00',
                          message_price: '0.070000',
                          schedule: '1436871976',
                          status: 'Completed',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61411111111',
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton 1iQByXxdLN.',
                          carrier: 'Telstra',
                          contact_id: 0,
                          country: 'AU',
                          custom_string: 'this is a test',
                          date: '1436932503',
                          direction: 'out',
                          error_code: null,
                          error_text: null,
                          from: 'sendlist',
                          from_email: null,
                          list_id: null,
                          message_id: '25DD465D-2286-45AF-AE25-D7AB36587B57',
                          message_parts: '1.00',
                          message_price: '0.070000',
                          schedule: '1436879372',
                          status: 'Completed',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+61411111111',
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton 1iQByXxdLN.',
                          carrier: '',
                          contact_id: 0,
                          country: 'US',
                          custom_string: 'this is a test',
                          date: '1436932503',
                          direction: 'out',
                          error_code: null,
                          error_text: null,
                          first_name: 'John',
                          from: 'sendlist',
                          from_email: null,
                          last_name: 'Doe',
                          list_id: null,
                          message_id: 'CBC8FCF2-78B2-4C7B-ABFB-76B7AC5CB558',
                          message_parts: '1.00',
                          message_price: '0.070000',
                          schedule: '1436879372',
                          status: 'Completed',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+16783270696',
                          user_id: 1,
                        },
                        {
                          _api_username: 'johndoe',
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton 1iQByXxdLN.',
                          carrier: '',
                          contact_id: 0,
                          country: 'US',
                          custom_string: 'this is a test',
                          date: '1436932503',
                          direction: 'out',
                          error_code: null,
                          error_text: null,
                          first_name: 'John',
                          from: 'sendlist',
                          from_email: null,
                          last_name: 'Doe',
                          list_id: null,
                          message_id: '39266530-5430-44AA-B620-FDFC7D4A9184',
                          message_parts: '1.00',
                          message_price: '0.070000',
                          schedule: '1436879372',
                          status: 'Completed',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          to: '+16783275492',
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
      summary: 'Get all History',
      tags: ['SMS'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ date_from: Type.String(), date_to: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound',
    describeRoute({
      description: '',
      operationId: 'Get all Inbound SMS - Pull',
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
                          _keyword: 'liquorice',
                          body: 'Liquorice sweet roll fruitcake gummies. ',
                          custom_string: '22PKU978RF',
                          from: '+61411111111',
                          message_id: 'C557B56E-83C0-4070-A74C-9BF05474B418',
                          original_body: 'Liquorice sweet roll fruitcake gummies. ',
                          original_message_id: 'C557B56E-83C0-4070-A74C-9BF05474B418',
                          timestamp: '1436174407',
                          to: 'SC557B56E-83C0-4070-A74C-9BF05474B418',
                        },
                        {
                          _keyword: 'lemon',
                          body: 'Lemon drops brownie pie chocolate bar pie sweet jelly-o chocolate.',
                          custom_string: '2ATQKLETYX',
                          from: 'Lemon drops brownie pie chocolate bar pie swe',
                          message_id: 'C557B56E-83C0-4070-A74C-9BF05474B418',
                          original_body:
                            'Lemon drops brownie pie chocolate bar pie sweet jelly-o chocolate.',
                          original_message_id: '373F7121-8089-42FA-8F5C-8F8F7C18DFAA',
                          timestamp: '1436174406',
                          to: 'S373F7121-8089-42FA-8F5C-8F8F7C18DFAA',
                        },
                        {
                          _keyword: 'jelly',
                          body: 'Jelly beans jelly cupcake bear claw gummies.',
                          custom_string: '0PZCOGJP0A',
                          from: 'Jelly beans jelly cupcake bear claw gummies.',
                          message_id: 'C557B56E-83C0-4070-A74C-9BF05474B418',
                          original_body: 'Jelly beans jelly cupcake bear claw gummies.',
                          original_message_id: 'A9F3863C-D88E-4A54-BEF1-BD73A6E42E2E',
                          timestamp: '1436174405',
                          to: 'SA9F3863C-D88E-4A54-BEF1-BD73A6E42E2E',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 3,
                      total: 3,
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
      summary: 'Get all Inbound SMS - Pull',
      tags: ['SMS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/inbound',
    describeRoute({
      description: '',
      operationId: 'Add a Test Inbound SMS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _keyword: 'this',
                      body: 'This is a test incoming SMS. 5IHHOWWZTB.',
                      custom_string: null,
                      from: '+61468460249',
                      message_id: 'C557B56E-83C0-4070-A74C-9BF05474B418',
                      original_body: 'This is the original message. AA4NN45X7J.',
                      original_message_id: 'F35B6DF1-0C9E-488F-954E-2F603B6192F5',
                      timestamp: '1442398236',
                      to: '+61411111111',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your incoming messages.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Add a Test Inbound SMS',
      tags: ['SMS'],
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
    '/sms/inbound-read',
    describeRoute({
      description: '',
      operationId: 'Mark all Inbound SMS as read',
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
                    response_msg: 'Inbound messages have been marked as read.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Mark all Inbound SMS as read',
      tags: ['SMS'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            date_before: Type.Number({
              description:
                'An optional timestamp - mark all as read before this timestamp. If not given, all messages will be marked as read.',
            }),
          },
          { examples: [{ date_before: 1442398100 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/inbound-read/:message_id',
    describeRoute({
      description: '',
      operationId: 'Mark a specific Inbound SMS as read',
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
                    response_msg: 'Inbound messages have been marked as read.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Mark a specific Inbound SMS as read',
      tags: ['SMS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sms/inbound/:outbound_message_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Inbound - Pull',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _keyword: 'this',
                      body: 'This is a test incoming SMS. IWXTUW9DCH.',
                      custom_string: 'custom_string',
                      from: '+61410926433',
                      message_id: 'C557B56E-83C0-4070-A74C-9BF05474B418',
                      original_body: 'This is the original message. 0CSO0ITKJM.',
                      original_message_id: '5D420421-8715-4461-A9A2-C8F569E41835',
                      timestamp: '1457947468',
                      to: '+61411111111',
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
      summary: 'Get Specific Inbound - Pull',
      tags: ['SMS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ outbound_message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/price',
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
                      messages: [
                        {
                          body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                          country: 'AU',
                          custom_string: 'this is a test',
                          from: 'sendmobile',
                          message_parts: 1,
                          message_price: '0.0566',
                          schedule: 1436874701,
                          status: 'SUCCESS',
                          to: '+61411111111',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          country: 'AU',
                          custom_string: 'this is a test',
                          from: 'sendlist',
                          message_parts: 1,
                          message_price: '0.0566',
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          to: '+61411111111',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          country: 'US',
                          custom_string: 'this is a test',
                          from: 'sendlist',
                          message_parts: 1,
                          message_price: '0.0566',
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          to: '+16783270696',
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          country: 'US',
                          custom_string: 'this is a test',
                          from: 'sendlist',
                          message_parts: 1,
                          message_price: '0.0566',
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          to: '+16783275492',
                        },
                      ],
                      queued_count: 4,
                      total_count: 4,
                      total_price: 0.2264,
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
      security: [{ basic: [] }],
      summary: 'Calculate Price',
      tags: ['SMS'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your message.' }),
            country: Type.Optional(Type.String({ description: 'Recipient country.' })),
            custom_string: Type.Optional(
              Type.String({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
            list_id: Type.Optional(
              Type.Number({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              }),
            ),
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
                messages: [
                  {
                    body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                    custom_string: 'this is a test',
                    from: 'sendmobile',
                    schedule: 1436874701,
                    source: 'php',
                    to: '+61411111111',
                  },
                  {
                    body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                    custom_string: 'this is a test',
                    from: 'sendlist',
                    list_id: 428,
                    schedule: 1436876011,
                    source: 'php',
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
    '/sms/receipts',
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
                      current_page: 1,
                      data: [
                        {
                          _message_type: 'sms',
                          custom_string: null,
                          error_code: null,
                          error_text: null,
                          message_id: '31BC271B-1E0C-45F6-9E7E-97186C46BB82',
                          status_code: '201',
                          status_text: 'Success: Message received on handset.',
                          timestamp: '1442381791',
                          timestamp_send: '1442381791',
                        },
                        {
                          _message_type: 'sms',
                          custom_string: null,
                          error_code: null,
                          error_text: null,
                          message_id: '23C8ADA3-FD8B-420B-801A-F829BB87AC6F',
                          status_code: '201',
                          status_text: 'Success: Message received on handset.',
                          timestamp: '1442381829',
                          timestamp_send: '1442381829',
                        },
                        {
                          _message_type: 'sms',
                          custom_string: null,
                          error_code: null,
                          error_text: null,
                          message_id: '3BD22FAD-A5D3-4D99-B4C0-16BF65BE052C',
                          status_code: '201',
                          status_text: 'Success: Message received on handset.',
                          timestamp: '1442381861',
                          timestamp_send: '1442381861',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 3,
                      total: 3,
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
      summary: 'Get all Delivery Receipts',
      tags: ['SMS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/receipts',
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
      tags: ['SMS'],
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
    '/sms/receipts-read',
    describeRoute({
      description: '',
      operationId: 'Mark Delivery Receipts as read',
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
      summary: 'Mark Delivery Receipts as read',
      tags: ['SMS'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            date_before: Type.Optional(
              Type.Number({
                description:
                  'An optional timestamp - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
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
    '/sms/receipts/:message_id',
    describeRoute({
      description: '',
      operationId: 'Get a Specific Delivery Receipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      custom_string: '',
                      error_code: 'errorcode',
                      error_text: 'errortext',
                      message_id: '88AB118E-EB1B-478C-98CE-6C73ABA23F67',
                      message_type: 'sms',
                      status_code: 'Completed',
                      status_text: 'statustext',
                      timestamp: '1451200622',
                      timestamp_send: '1450854013',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get a Specific Delivery Receipt',
      tags: ['SMS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/send',
    describeRoute({
      description: 'You can post **up to 1000 messages** with each API call.',
      operationId: 'Send an SMS',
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
                      messages: [
                        {
                          body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                          carrier: 'Telstra',
                          country: 'AU',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          direction: 'out',
                          from: 'sendmobile',
                          message_id: 'BF7AD270-0DE2-418B-B606-71D527D9C1AE',
                          message_parts: 1,
                          message_price: 0.07,
                          schedule: 1436874701,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+61411111111',
                          user_id: 1,
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          carrier: 'Telstra',
                          country: 'AU',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          direction: 'out',
                          from: 'sendlist',
                          message_id: 'D0C273EE-816D-4DF2-8E9D-9D9C65F168F3',
                          message_parts: 1,
                          message_price: 0.07,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+61411111111',
                          user_id: 1,
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          direction: 'out',
                          from: 'sendlist',
                          message_id: 'A1845B61-C404-4793-8661-97890C19C8A2',
                          message_parts: 1,
                          message_price: 0.07,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+16783270696',
                          user_id: 1,
                        },
                        {
                          body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                          carrier: '',
                          country: 'US',
                          custom_string: 'this is a test',
                          date: 1436871253,
                          direction: 'out',
                          from: 'sendlist',
                          message_id: 'DB545FAA-7325-465F-A696-8BDBFA8C1E49',
                          message_parts: 1,
                          message_price: 0.07,
                          schedule: 1436876011,
                          status: 'SUCCESS',
                          subaccount_id: 1,
                          to: '+16783275492',
                          user_id: 1,
                        },
                      ],
                      queued_count: 4,
                      total_count: 4,
                      total_price: 0.28,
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
      security: [{ basic: [] }],
      summary: 'Send an SMS',
      tags: ['SMS'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your message.' }),
            country: Type.Optional(Type.String({ description: 'Recipient country.' })),
            custom_string: Type.Optional(
              Type.String({
                description:
                  'Your reference. Will be passed back with all replies and delivery reports.',
              }),
            ),
            from: Type.Optional(
              Type.String({
                description:
                  'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
              }),
            ),
            from_email: Type.Optional(
              Type.String({
                description:
                  'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
              }),
            ),
            list_id: Type.Optional(
              Type.Number({
                description:
                  "Your list ID if sending to a whole list. Can be used instead of 'to'.",
              }),
            ),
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
                messages: [
                  {
                    body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                    custom_string: 'this is a test',
                    from: 'sendmobile',
                    schedule: 1436874701,
                    source: 'php',
                    to: '+61411111111',
                  },
                  {
                    body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                    custom_string: 'this is a test',
                    from: 'sendlist',
                    list_id: 428,
                    schedule: 1436876011,
                    source: 'php',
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
    '/sms/templates',
    describeRoute({
      description: 'Get list of templates.',
      operationId: 'List of Templates',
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
                          body: 'This is a sample template.',
                          template_id: 1,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 2,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 3,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 4,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 5,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 6,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 7,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 8,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 9,
                          template_name: 'My Awesome Template',
                        },
                        {
                          body: 'This is a sample template.',
                          template_id: 10,
                          template_name: 'My Awesome Template',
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
      summary: 'List of Templates',
      tags: ['SMS Templates'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sms/templates',
    describeRoute({
      description: 'Create new template.',
      operationId: 'Create a Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: 'This is a sample content: H7YI68B3yk for this template.',
                      template_id: 25,
                      template_name: 'Template 501916',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New template has been saved.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Create a Template',
      tags: ['SMS Templates'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your template body.' }),
            template_name: Type.String({ description: 'Your template name.' }),
          },
          {
            examples: [
              {
                body: 'This is a sample content: H7YI68B3yk for this template.',
                template_name: 'Template 501916',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/templates/:template_id',
    describeRoute({
      description: '',
      operationId: 'Update a Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: 'This is a sample content: Sc0KNWgSMG for this template.',
                      template_id: 25,
                      template_name: 'I am updated',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your template has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Update a Template',
      tags: ['SMS Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            body: Type.String({ description: 'Your template body.' }),
            template_name: Type.String({ description: 'Your template name.' }),
          },
          {
            examples: [
              {
                body: 'This is a sample content: Sc0KNWgSMG for this template.',
                template_name: 'I am updated',
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sms/templates/:template_id',
    describeRoute({
      description: '',
      operationId: 'Delete a Template',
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
                    response_msg: 'Your template has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete a Template',
      tags: ['SMS Templates'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sms/:message_id/cancel',
    describeRoute({
      description: '',
      operationId: 'Cancel a Scheduled Message',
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
                    response_msg:
                      'Message 307EF035-B7CE-4321-93CD-0753597B7293 has been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel a Scheduled Message',
      tags: ['SMS'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ message_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
