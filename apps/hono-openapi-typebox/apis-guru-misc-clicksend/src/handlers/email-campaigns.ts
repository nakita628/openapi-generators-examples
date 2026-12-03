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

export const emailCampaignsHandler = new Hono()
  .get(
    '/email-campaigns',
    describeRoute({
      description: '',
      operationId: 'Get All Email Campaigns',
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
                          abuse_count: 0,
                          click_count: 0,
                          custom_string: '',
                          date_added: '1455586793',
                          email_campaign_id: 64,
                          from_email_address_id: 2,
                          from_name: 'Test name',
                          hard_bounce_count: 0,
                          list_id: 443,
                          name: 'test email',
                          open_count: 5,
                          schedule: '',
                          send_count: 0,
                          soft_bounce_count: 0,
                          status: 'Sent',
                          subaccount_id: 1038,
                          subject: 'My test subject',
                          template_id: 24,
                          unsubscribe_count: 0,
                          user_id: 1201,
                        },
                        {
                          abuse_count: 0,
                          click_count: 0,
                          custom_string: '',
                          date_added: '1455586848',
                          email_campaign_id: 65,
                          from_email_address_id: 2,
                          from_name: 'Test name',
                          hard_bounce_count: 0,
                          list_id: 443,
                          name: 'test email',
                          open_count: 0,
                          schedule: '',
                          send_count: 0,
                          soft_bounce_count: 0,
                          status: 'Queued',
                          subaccount_id: 1038,
                          subject: 'My test subject',
                          template_id: 24,
                          unsubscribe_count: 0,
                          user_id: 1201,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 5,
                      total: 5,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your email campaigns',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get All Email Campaigns',
      tags: ['Email Marketing'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/price',
    describeRoute({
      description: '',
      operationId: 'Calculate Price',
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
                      data: {
                        body: '<p>This is a test</p>',
                        from_email_address_id: 2,
                        from_name: 'From name',
                        list_id: 456,
                        name: 'John Doe',
                        subject: 'Lorem Ipsum',
                        template_id: 31,
                      },
                      queued_count: 2,
                      total_count: 6,
                      total_price: '0.0066',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Total price for email campaign.',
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
      tags: ['Email Marketing'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            from_email_address_id: Type.Number({ description: 'The allowed email address id.' }),
            from_name: Type.String({ description: 'The name that will appear on the email.' }),
            list_id: Type.Number({ description: 'The list id you want to access.' }),
            name: Type.String({ description: 'The name of the sender.' }),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            subject: Type.String({ description: 'The subject of the email campaign.' }),
            template_id: Type.Number({ description: 'The template id you want to use.' }),
          },
          {
            examples: [
              {
                body: '<p>This is a test</p>',
                from_email_address_id: 2,
                from_name: 'From name',
                list_id: 456,
                name: 'John Doe',
                subject: 'Lorem Ipsum',
                template_id: 31,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email-campaigns/send',
    describeRoute({
      description: '',
      operationId: 'Create Email Campaign',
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
                      data: {
                        abuse_count: 0,
                        body: '<p>This is a test</p>',
                        body_plain_text: 'This is a test',
                        click_count: 0,
                        custom_string: '',
                        date_added: '1458011424',
                        email_campaign_id: 69,
                        from_email_address_id: 2,
                        from_name: 'From name',
                        hard_bounce_count: 0,
                        list_id: 456,
                        name: 'John Doe',
                        open_count: 0,
                        schedule: '',
                        send_count: 0,
                        soft_bounce_count: 0,
                        status: 'Queued',
                        subaccount_id: 1038,
                        subject: 'Lorem Ipsum',
                        template_id: 31,
                        unsubscribe_count: 0,
                        user_id: 1201,
                      },
                      queued_count: 2,
                      total_count: 6,
                      total_price: '0.0066',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Email campaign has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create Email Campaign',
      tags: ['Email Marketing'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            from_email_address_id: Type.Number({ description: 'The allowed email address id.' }),
            from_name: Type.String({ description: 'The name that will appear on the email.' }),
            list_id: Type.Number({ description: 'The list id you want to access.' }),
            name: Type.String({ description: 'The name of the sender.' }),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            subject: Type.String({ description: 'The subject of the email campaign.' }),
            template_id: Type.Number({ description: 'The template id you want to use.' }),
          },
          {
            examples: [
              {
                body: '<p>This is a test</p>',
                from_email_address_id: 2,
                from_name: 'From name',
                list_id: 456,
                name: 'John Doe',
                subject: 'Lorem Ipsum',
                template_id: 31,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email-campaigns/:campaign_id/history',
    describeRoute({
      description: '',
      operationId: 'Get Specific Email Campaign History',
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
                          click_count: 0,
                          contact_id: 669105,
                          email_campaign_id: 77,
                          from_address: '4',
                          from_name: 'test name',
                          hard_bounce_count: 13,
                          message_id: '7CB3227C-7F8C-4A72-A0CB-36283236D99F',
                          open_count: 0,
                          processed_at: null,
                          soft_bounce_count: 1,
                          status: 'SpamReport',
                          subject: 'tet subject',
                          to_address: 'test2@test.com',
                          to_name: 'test2@test.com',
                        },
                        {
                          click_count: 0,
                          contact_id: 669104,
                          email_campaign_id: 77,
                          from_address: '4',
                          from_name: 'test name',
                          hard_bounce_count: 0,
                          message_id: '603C5349-5A24-40B4-89ED-F7619F7CC8A3',
                          open_count: 0,
                          processed_at: null,
                          soft_bounce_count: 0,
                          status: null,
                          subject: 'tet subject',
                          to_address: 'test@test.com',
                          to_name: 'test@test.com',
                        },
                        {
                          click_count: 0,
                          contact_id: 669105,
                          email_campaign_id: 77,
                          from_address: '4',
                          from_name: 'test name',
                          hard_bounce_count: 0,
                          message_id: '5C5C0918-B263-42AA-8B5D-9E8ACECC0C64',
                          open_count: 0,
                          processed_at: null,
                          soft_bounce_count: 0,
                          status: null,
                          subject: 'tet subject',
                          to_address: 'test2@test.com',
                          to_name: 'test2@test.com',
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
      summary: 'Get Specific Email Campaign History',
      tags: ['Email Marketing'],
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
    '/email-campaigns/:email_campaign_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Email Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      abuse_count: 0,
                      body: '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "http://www.w3.org/TR/REC-html40/loose.dtd">\n<html><body><p>This is a test</p></body></html>\n',
                      body_plain_text: 'This is a test',
                      click_count: 0,
                      custom_string: '',
                      date_added: '1455586793',
                      email_campaign_id: 64,
                      from_email_address_id: 2,
                      from_name: 'Test name',
                      hard_bounce_count: 0,
                      list_id: 443,
                      name: 'test email',
                      open_count: 5,
                      schedule: '',
                      send_count: 0,
                      soft_bounce_count: 0,
                      status: 'Sent',
                      subaccount_id: 1038,
                      subject: 'My test subject',
                      template_id: 24,
                      unsubscribe_count: 0,
                      user_id: 1201,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your email campaign.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Specific Email Campaign',
      tags: ['Email Marketing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_campaign_id: Codec(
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
    '/email-campaigns/:email_campaign_id',
    describeRoute({
      description: '',
      operationId: 'Update Email Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      abuse_count: 0,
                      body: '<p>This is a test</p>',
                      body_plain_text: 'This is a test',
                      click_count: 0,
                      custom_string: '',
                      date_added: '1458011424',
                      email_campaign_id: 69,
                      from_email_address_id: 2,
                      from_name: 'From name',
                      hard_bounce_count: 0,
                      list_id: 456,
                      name: 'John Doe',
                      open_count: 0,
                      schedule: '13213213212',
                      send_count: 0,
                      soft_bounce_count: 0,
                      status: 'Scheduled',
                      subaccount_id: 1038,
                      subject: 'Lorem Ipsum',
                      template_id: 31,
                      unsubscribe_count: 0,
                      user_id: 1201,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Email campaign has been updated.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Update Email Campaign',
      tags: ['Email Marketing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_campaign_id: Codec(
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
            from_email_address_id: Type.Optional(
              Type.Number({ description: 'The allowed email address id.' }),
            ),
            from_name: Type.Optional(
              Type.String({ description: 'The name that will appear on the email.' }),
            ),
            list_id: Type.Optional(Type.Number({ description: 'The list id you want to access.' })),
            name: Type.Optional(Type.String({ description: 'The name of the sender.' })),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Will replace existing schedule (even if left blank). Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            subject: Type.Optional(
              Type.String({ description: 'The subject of the email campaign.' }),
            ),
            template_id: Type.Optional(
              Type.Number({ description: 'The template id you want to use.' }),
            ),
          },
          {
            examples: [
              {
                body: '<p>This is a test</p>',
                from_email_address_id: 2,
                from_name: 'From name',
                list_id: 456,
                name: 'John Doe',
                subject: 'Lorem Ipsum',
                template_id: 31,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/email-campaigns/:email_campaign_id/cancel',
    describeRoute({
      description: '',
      operationId: 'Cancel Email Campaign',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      abuse_count: 0,
                      body: '<p>This is a test</p>',
                      body_plain_text: 'This is a test',
                      click_count: 0,
                      custom_string: '',
                      date_added: '1458011424',
                      email_campaign_id: 69,
                      from_email_address_id: 2,
                      from_name: 'From name',
                      hard_bounce_count: 0,
                      list_id: 456,
                      name: 'John Doe',
                      open_count: 0,
                      schedule: '13213213212',
                      send_count: 0,
                      soft_bounce_count: 0,
                      status: 'Cancelled',
                      subaccount_id: 1038,
                      subject: 'Lorem Ipsum',
                      template_id: 31,
                      unsubscribe_count: 0,
                      user_id: 1201,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Email campaign has been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel Email Campaign',
      tags: ['Email Marketing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          email_campaign_id: Codec(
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
