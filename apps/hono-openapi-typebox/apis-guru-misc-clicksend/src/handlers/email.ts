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

export const emailHandler = new Hono()
  .put(
    '/email/address-verify/:email_address_id/send',
    describeRoute({
      description: '',
      operationId: 'Send Verification Token',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: null,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Verification email has been sent.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Send Verification Token',
      tags: ['Email Marketing'],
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
    '/email/address-verify/:email_address_id/verify/:activation_token',
    describeRoute({
      description: '',
      operationId: 'Verify Allowed Email Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      date_added: '1458009394',
                      email_address: 'test222@user.com',
                      email_address_id: 5,
                      verified: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Email address verified.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Verify Allowed Email Address',
      tags: ['Email Marketing'],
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
          activation_token: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses',
    describeRoute({
      description: '',
      operationId: 'Get All Allowed Email Addresses',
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
                          date_added: '1447736880',
                          email_address: 'test@user.com',
                          email_address_id: 2,
                          verified: 1,
                        },
                        {
                          date_added: '1449042967',
                          email_address: 'test2@user.com',
                          email_address_id: 3,
                          verified: 0,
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
                    response_msg: 'Here are your email addresses',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get All Allowed Email Addresses',
      tags: ['Email Marketing'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/addresses',
    describeRoute({
      description: '',
      operationId: 'Create Allowed Email Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      date_added: '1458009394',
                      email_address: 'test222@user.com',
                      email_address_id: 5,
                      verified: 0,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Email address has been created.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create Allowed Email Address',
      tags: ['Email Marketing'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            Body: Type.Optional(
              Type.String({ description: '{\n    "email_address" : "test222@user.com"\n}' }),
            ),
            email_address: Type.String({ description: 'Your email.' }),
          },
          { examples: [{ Body: '', email_address: 'johndoe1@user.com' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/addresses/:email_address_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Allowed Email Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      date_added: '1449043066',
                      email_address: 'test3@user.com',
                      email_address_id: 4,
                      verified: 0,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your email address.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Specific Allowed Email Address',
      tags: ['Email Marketing'],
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
  .delete(
    '/email/addresses/:email_address_id',
    describeRoute({
      description: '',
      operationId: 'Delete Allowed Email Address',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: null,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Email address deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete Allowed Email Address',
      tags: ['Email Marketing'],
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
    '/email/history',
    describeRoute({
      description: '',
      operationId: 'Email History',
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
                          _attachments: [],
                          _currency: {
                            currency_name_long: 'Philippine Peso',
                            currency_name_short: 'PHP',
                            currency_prefix_c: 'c',
                            currency_prefix_d: '?',
                          },
                          bcc: null,
                          body: 'This is a test content <img src="cid:7c65ccc4a134a809db09a839df9b75f055afcb62@click-send.com" />',
                          body_plain_text:
                            'This is a test content <img src="cid:7c65ccc4a134a809db09a839df9b75f055afcb62@click-send.com" />',
                          cc: null,
                          custom_string: null,
                          date_added: '1469001354',
                          from_email_address_id: 2,
                          from_name: 'test',
                          hard_bounce_count: 0,
                          message_id: 'BCEBC89E-6993-4F13-B485-942440C62915',
                          price: '0.0000',
                          schedule: '1469001353',
                          soft_bounce_count: 0,
                          status: 'Sent',
                          status_text: 'Email added to outgoing mail queue for delivery',
                          subaccount_id: 1039,
                          subject: 'test email transaction',
                          to: [{ email: 'test1@user.com' }],
                          user_id: 1201,
                        },
                        {
                          _attachments: [
                            {
                              _attachment_file_url:
                                'https://rest.clicksend.com/files/B5664FA5-CEBD-40B0-BED1-5CFF0CA027BD.jpg',
                              content_disposition: 'attachment',
                              content_id: '<cid:PHP-CID-5b3eb73f50a7cf7f423dc97070bb3b5280312308>',
                              content_type: 'image/jpeg',
                              file_name: 'test.jpg',
                            },
                          ],
                          _currency: {
                            currency_name_long: 'Philippine Peso',
                            currency_name_short: 'PHP',
                            currency_prefix_c: 'c',
                            currency_prefix_d: '?',
                          },
                          bcc: null,
                          body: 'This is a test content',
                          body_plain_text: 'This is a test content',
                          cc: null,
                          custom_string: null,
                          date_added: '1469002942',
                          from_email_address_id: 2,
                          from_name: 'test',
                          hard_bounce_count: 0,
                          message_id: '988067DE-9318-448F-B225-7A5A695B23D1',
                          price: '0.0822',
                          schedule: '1469002942',
                          soft_bounce_count: 0,
                          status: 'Queued:WaitSend',
                          status_text: null,
                          subaccount_id: 1039,
                          subject: 'test email transaction',
                          to: [{ email: 'test1@user.com' }],
                          user_id: 1201,
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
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
      summary: 'Email History',
      tags: ['Transactional Email'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/history/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export History',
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
      summary: 'Export History',
      tags: ['Transactional Email'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates',
    describeRoute({
      description: '',
      operationId: 'Get All Master Email Templates',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        date_added: '1458182912',
                        template_id_master: 57,
                        template_name: 'Basic 2',
                        thumbnail: {
                          large:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/basic2/thumb-large.jpg',
                          small:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/basic2/thumb-small.jpg',
                        },
                      },
                      {
                        date_added: '1445848821',
                        template_id_master: 1,
                        template_name: 'Minty',
                        thumbnail: {
                          large:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/minty/thumb-large.jpg',
                          small:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/minty/thumb-small.jpg',
                        },
                      },
                    ],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List of Email Master Templates',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get All Master Email Templates',
      tags: ['Email Marketing'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories',
    describeRoute({
      description: '',
      operationId: 'Get All Master Template Categories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      { category_id: 2, name: 'Alerts/Notificartions' },
                      { category_id: 3, name: 'Art' },
                      { category_id: 4, name: 'Birthday' },
                      { category_id: 23, name: 'Blank Template' },
                      { category_id: 5, name: 'Coupons' },
                      { category_id: 6, name: 'eCommerce' },
                      { category_id: 7, name: 'Education' },
                      { category_id: 8, name: 'Events/Reminders' },
                      { category_id: 1, name: 'Featured' },
                      { category_id: 9, name: 'Fitness' },
                      { category_id: 11, name: 'Holiday/Travel' },
                      { category_id: 12, name: 'Inspirational' },
                      { category_id: 13, name: 'Kids' },
                      { category_id: 14, name: 'Music' },
                      { category_id: 15, name: 'Newsletters' },
                      { category_id: 16, name: 'Non-profit' },
                      { category_id: 17, name: 'Photography' },
                      { category_id: 18, name: 'Real Estate' },
                      { category_id: 10, name: 'Restaurant/Food' },
                      { category_id: 21, name: 'Sports' },
                      { category_id: 22, name: 'Stationery' },
                    ],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List of Email Categories',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get All Master Template Categories',
      tags: ['Email Marketing'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Email Template Category',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { category_id: 4, name: 'Birthday' },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List of Email Categories',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Specific Email Template Category',
      tags: ['Email Marketing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates-categories/:category_id/master-templates',
    describeRoute({
      description: '',
      operationId: 'Get All Templates For Category',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        body: '<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" ...\n                     </tr>\n                  </tbody>\n               </table>\n            </td>\n         </tr>\n      </tbody>\n   </table>\n</body>\n</html>',
                        category_id: 1,
                        date_added: '1445848821',
                        template_id_master: 1,
                        template_name: 'Minty',
                        thumbnail: {
                          large:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/minty/thumb-large.jpg',
                          small:
                            'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/minty/thumb-small.jpg',
                        },
                      },
                    ],
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'List of Email Templates By Category',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get All Templates For Category',
      tags: ['Email Marketing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ category_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/master-templates/:template_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Master Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      date_added: '1458182912',
                      template_id_master: 57,
                      template_name: 'Basic 2',
                      thumbnail: {
                        large:
                          'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/basic2/thumb-large.jpg',
                        small:
                          'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-master/basic2/thumb-small.jpg',
                      },
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your email template',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Specific Master Template',
      tags: ['Email Marketing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/price',
    describeRoute({
      description: '',
      operationId: 'Email Price',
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
                      bcc_array: null,
                      body: "This is a test <img src='cid:test'/>",
                      cc_array: [{ email: 'user1@test.com', name: 'cc1' }],
                      price: 0.002,
                      subject: 'test subject',
                      to_array: [{ email: 'test@user', name: 'user1' }],
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: "Here's the email price.",
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Email Price',
      tags: ['Transactional Email'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            attachments: Type.Array(Type.Any(), {
              description: 'The attachments of the email. See sample request for more details.',
            }),
            bcc: Type.Optional(
              Type.Array(Type.Any(), {
                description: 'The bcc of the email. See sample request for more details.',
              }),
            ),
            body: Type.String({ description: 'The content of the email.' }),
            cc: Type.Optional(
              Type.Array(Type.Any(), {
                description: 'The cc of the email. See sample request for more details.',
              }),
            ),
            'from.email_address_id': Type.Number({ description: "The sender's email address id." }),
            'from.name': Type.Optional(Type.String({ description: "The sender's name." })),
            subject: Type.String({ description: 'The subject of the email.' }),
            to: Type.Array(Type.Any(), {
              description: 'The recipients of the email. See sample request for more details.',
            }),
          },
          {
            examples: [
              {
                attachments: [
                  {
                    content: '<string>',
                    content_id: '<string>',
                    disposition: '<string>',
                    filename: '<string>',
                    type: '<string>',
                  },
                ],
                bcc: [{ email: '<string>', name: '<string>' }],
                body: '<string>|required',
                cc: [{ email: '<string>', name: '<string>' }],
                from: { email_address_id: '<integer>|required', name: '<string>' },
                schedule: '<integer>',
                subject: '<string>|required',
                to: [{ email: '<string>|required', name: '<string>' }],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/receipts',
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
                      email: 'john_doe@user.com',
                      message_id: '73A80623-CFC3-4E7F-856A-880B289242D7@clicksend.com',
                      status: 'Delivered',
                      timestamp: 1476870832,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Receipt has been added.',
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
      tags: ['Transactional Email'],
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
  .post(
    '/email/send',
    describeRoute({
      description: '',
      operationId: 'Email Send',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _attachments: [
                        {
                          _attachment_file_url:
                            'https://rest.clicksend.com/files/3C2284DC-7C37-47BA-8C95-3F12A4B987B7.txt',
                          content_disposition: 'attachment',
                          content_id: 'text',
                          content_type: 'text/plain',
                          file_name: 'text.txt',
                        },
                      ],
                      _currency: {
                        currency_name_long: 'British Pounds',
                        currency_name_short: 'GBP',
                        currency_prefix_c: 'p',
                        currency_prefix_d: '£',
                      },
                      bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
                      body: 'Lorem ipsum',
                      body_plain_text: 'Lorem ipsum',
                      cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
                      custom_string: null,
                      date_added: 1507018182,
                      from_email_address_id: 1,
                      from_name: 'Joanne Doe',
                      hard_bounce_count: 0,
                      message_id: '21C632C1-3FCC-4EFF-8191-6079244F0142',
                      price: '0.0050',
                      schedule: 1507018182,
                      soft_bounce_count: 0,
                      status: 'WaitApproval',
                      status_text: 'Accepted for delivery',
                      subaccount_id: 1,
                      subject: 'Test subject',
                      to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Transactional email queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Email Send',
      tags: ['Transactional Email'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            attachments: Type.Optional(
              Type.Array(Type.Any(), { description: 'The attachments of the email.' }),
            ),
            bcc: Type.Optional(
              Type.Array(Type.Any(), {
                description: 'The bcc of the email. Follows the same structure as `to`.',
              }),
            ),
            body: Type.String({ description: 'The content of the email.' }),
            cc: Type.Optional(
              Type.Array(Type.Any(), {
                description: 'The cc of the email. Follows the same structure as `to`.',
              }),
            ),
            'from.email_address_id': Type.Number({ description: "The sender's email address ID." }),
            'from.name': Type.Optional(Type.String({ description: "The sender's name." })),
            schedule: Type.Optional(
              Type.Number({
                description:
                  'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
              }),
            ),
            to: Type.Array(Type.Any(), { description: 'The recipients of the email.' }),
          },
          {
            examples: [
              {
                attachments: [
                  {
                    content: 'ZmlsZSBjb250ZW50cw==',
                    content_id: 'text',
                    disposition: 'attachment',
                    filename: 'text.txt',
                    type: 'text/plain',
                  },
                ],
                bcc: [{ email: 'test3@clicksend.com', name: 'Joseph Doe' }],
                body: 'Lorem ipsum',
                cc: [{ email: 'test2@clicksend.com', name: 'Jane Doe' }],
                from: { email_address_id: 1, name: 'Joanne Doe' },
                subject: 'Test subject',
                to: [{ email: 'test@clicksend.com', name: 'John Doe' }],
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates',
    describeRoute({
      description: '',
      operationId: 'Get All Email Templates',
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
                        { template_id: 281, template_name: 'Test' },
                        { template_id: 290, template_name: 'Minions' },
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
                    response_msg: 'Here are your email templates.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get All Email Templates',
      tags: ['Email Marketing'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates',
    describeRoute({
      description: '',
      operationId: 'Create New Email Template from Master Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: '<div id="nb_wrapper"><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN"...',
                      template_id: 292,
                      template_id_master: 57,
                      template_name: 'new minion template!',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'New email template has been saved.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Create New Email Template from Master Template',
      tags: ['Email Marketing'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            template_id_master: Type.Number({
              description: 'The ID of the master template you want to base on.',
            }),
            template_name: Type.String({ description: 'The intended name for the new template.' }),
          },
          { examples: [{ template_id_master: 57, template_name: 'Minions' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/email/templates-images/:template_id',
    describeRoute({
      description: '',
      operationId: 'Upload Image to Specific Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: 'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_email-marketing/_templates-user/BEC51696-E923-4998-9249-C9B49DB7571A/2056F933-9C64-4E57-AB19-01F65EBB7C0A.png',
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your uploaded image.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Upload Image to Specific Template',
      tags: ['Email Marketing'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ template_id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            image: Type.Optional(Type.String({ description: 'Uploads your selected image file.' })),
            url: Type.Optional(
              Type.String({ description: 'Uploads the image from the supplied URL.' }),
            ),
          },
          { examples: [{ image: 'image.png', url: 'http://yourdomain.com/image.png' }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/email/templates/:template_id',
    describeRoute({
      description: '',
      operationId: 'Get Specific Email Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: '<div id="nb_wrapper"><!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd"> \n<html xmlns:v="urn:schemas-microsoft-com:vml">\n<head>\n\n   <!-- Define Charset -->\n   ...',
                      template_id: 281,
                      template_id_master: 11,
                      template_name: 'Test',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your email template.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Specific Email Template',
      tags: ['Email Marketing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          template_id: Codec(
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
    '/email/templates/:template_id',
    describeRoute({
      description: '',
      operationId: 'Update an Email Template',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      body: 'This is the new body of your template',
                      template_id: 281,
                      template_id_master: 11,
                      template_name: 'NewTemplate',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Your email template has been updated.',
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
      summary: 'Update an Email Template',
      tags: ['Email Marketing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          template_id: Codec(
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
        Type.Object({
          body: Type.String({ description: 'Your template body.' }),
          template_name: Type.String({ description: 'The intended name for the new template.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/email/templates/:template_id',
    describeRoute({
      description: '',
      operationId: 'Delete Email Template',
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
                    response_msg: 'Your email template has been deleted.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Delete Email Template',
      tags: ['Email Marketing'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          template_id: Codec(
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
